# MongoDB Setup Guide (Windows + Cross‑platform)

This guide walks you through three reliable ways to set up MongoDB for this project, then shows how to create a database/user, store the connection string, and verify the connection.

Pick ONE of the setup options:
- Option A: MongoDB Atlas (cloud; easiest to share and use in prod)
- Option B: Docker (local; quick, disposable)
- Option C: Native Windows install (local Windows service)

At the end, you’ll have a working `MONGODB_URI` you can place in a `.env` file at the project root.

---

## Prerequisites
- Windows PowerShell (Run as Administrator when installing system software)
- If using Docker: Docker Desktop installed and running
- If using native install: Administrator rights

---

## Option A — MongoDB Atlas (Cloud, Recommended)
1. Create an account and cluster (free tier is fine):
   - https://www.mongodb.com/cloud/atlas/register
   - Create a “Serverless” or “Shared” cluster in the closest region.

2. Create a database user in Atlas:
   - Go to Database > Database Access > “Add New Database User”.
   - Select “Password” auth.
   - Username: `myapp_user`
   - Password: choose a strong password and store it securely.
   - Database user privileges: “Read and write to any database” (or restrict to your app DB later).

3. Allow your IP to connect:
   - Go to Security > Network Access > “Add IP Address”.
   - Add `0.0.0.0/0` temporarily (not recommended for production) or your current IP.

4. Get your connection string:
   - Database > Connect > “Connect your application” > Driver: your language, Version: latest.
   - Copy the URI. It looks like:
     ```
     mongodb+srv://myapp_user:<PASSWORD>@<CLUSTER_NAME>.<HASH>.mongodb.net/myapp
     ```

5. Save as an environment variable in `.env` at the project root:
   - Create a file named `.env` (don’t commit real secrets) and add:
     ```
     MONGODB_URI=mongodb+srv://myapp_user:<PASSWORD>@<CLUSTER_NAME>.<HASH>.mongodb.net/myapp
     MONGODB_DB_NAME=myapp
     ```

6. Verify from your machine using `mongosh` (MongoDB Shell):
   - Install mongosh if needed: `winget install MongoDB.mongosh`
   - Connect:
     ```
     mongosh "mongodb+srv://myapp_user:<PASSWORD>@<CLUSTER_NAME>.<HASH>.mongodb.net/myapp"
     db.stats()
     ```

---

## Option B — Docker (Local)
1. Ensure Docker Desktop is installed and running.

2. Choose a root password (do NOT paste real secrets into the terminal history if avoidable). Set it in your PowerShell session:
   ```powershell
   $env:MONGO_ROOT_PASSWORD = "<choose-strong-password>"
   ```

3. Start MongoDB 7 in Docker and expose port 27017:
   ```powershell
   docker run --name mongodb `
     -p 27017:27017 `
     -e MONGO_INITDB_ROOT_USERNAME=root `
     -e MONGO_INITDB_ROOT_PASSWORD=$env:MONGO_ROOT_PASSWORD `
     -v ${PWD}/.data/mongo:/data/db `
     -d mongo:7
   ```
   - Data persists in `.data/mongo` under the project directory.

4. Install mongosh if needed: `winget install MongoDB.mongosh`

5. Create an application database and user (non-root):
   ```powershell
   # Open a shell into the container authenticated as root
   docker exec -it mongodb mongosh -u root -p $env:MONGO_ROOT_PASSWORD --authenticationDatabase admin

   # Inside mongosh:
   use myapp
   db.createUser({
     user: "myapp_user",
     pwd: passwordPrompt(),
     roles: [ { role: "readWrite", db: "myapp" } ]
   })
   exit
   ```

6. Build your local connection string and save to `.env`:
   ```
   MONGODB_URI=mongodb://myapp_user:<APP_USER_PASSWORD>@localhost:27017/myapp?authSource=myapp
   MONGODB_DB_NAME=myapp
   ```

7. Verify connection:
   ```powershell
   mongosh "mongodb://myapp_user:<APP_USER_PASSWORD>@localhost:27017/myapp?authSource=myapp" --eval "db.stats()"
   ```

8. Common Docker operations:
   ```powershell
   # Check logs
   docker logs -f mongodb

   # Stop / start / remove
   docker stop mongodb
   docker start mongodb
   docker rm -f mongodb
   ```

---

## Option C — Native Windows Install (Service)
1. Install MongoDB Community Server:
   - With winget (recommended):
     ```powershell
     winget install MongoDB.MongoDBServer
     ```
   - Or download MSI from: https://www.mongodb.com/try/download/community
   - Accept default options to install as a Windows service.

2. Install mongosh:
   ```powershell
   winget install MongoDB.mongosh
   ```

3. Start/stop and check service:
   ```powershell
   Get-Service -Name "MongoDB*"
   Start-Service -Name "MongoDB"
   # Stop-Service -Name "MongoDB"
   ```

4. Create app database and user:
   - If you installed without auth, enable access control first or create a root/admin user and restart with auth.
   - For a quick local dev setup (no admin user yet):
     ```powershell
     mongosh
     use myapp
     db.createUser({
       user: "myapp_user",
       pwd: passwordPrompt(),
       roles: [ { role: "readWrite", db: "myapp" } ]
     })
     exit
     ```

5. Save your connection string to `.env`:
   ```
   MONGODB_URI=mongodb://myapp_user:<APP_USER_PASSWORD>@localhost:27017/myapp?authSource=myapp
   MONGODB_DB_NAME=myapp
   ```

6. Verify:
   ```powershell
   mongosh "mongodb://myapp_user:<APP_USER_PASSWORD>@localhost:27017/myapp?authSource=myapp" --eval "db.stats()"
   ```

---

## Using the Connection in Your App
Below are minimal examples; adapt to your stack and place `MONGODB_URI` in `.env`.

- Node.js (Mongoose):
  ```js
  // .env -> MONGODB_URI=...
  import mongoose from 'mongoose'
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Mongo connected')
  ```

- Python (pymongo):
  ```python
  # .env -> MONGODB_URI=...
  from pymongo import MongoClient
  import os
  client = MongoClient(os.environ['MONGODB_URI'])
  db = client.get_default_database()  # or client['myapp']
  print('Mongo connected:', db.name)
  ```

- Go (mongo-driver):
  ```go
  // .env -> MONGODB_URI=...
  import (
    "context"
    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
  )
  client, _ := mongo.Connect(context.Background(), options.Client().ApplyURI(os.Getenv("MONGODB_URI")))
  ```

---

## Project .env Practices
- Create `.env` at the project root (never commit real credentials):
  ```
  MONGODB_URI=...
  MONGODB_DB_NAME=myapp
  ```
- Optionally add `.env.example` with placeholders for onboarding:
  ```
  MONGODB_URI=mongodb://myapp_user:<APP_USER_PASSWORD>@localhost:27017/myapp?authSource=myapp
  MONGODB_DB_NAME=myapp
  ```

---

## Troubleshooting
- Port already in use: another service may be using 27017. Stop it or change the host port (Docker: `-p 27018:27017`).
- Cannot connect from Atlas: ensure your IP is whitelisted under Network Access, and you’re using the correct SRV URI.
- Auth errors: confirm `authSource` matches the DB where the user is defined (often the same as your app DB, or `admin` for root).
- Service not starting (native): check Windows Event Viewer or MongoDB log (default under the MongoDB installation `log` directory).
- Docker data persistence: if you want a clean slate, stop and remove the container and delete the `.data/mongo` folder.

---

## Next Steps
- Tell the team which option you used and share any necessary non-secret config (e.g., DB name).
- Ask for stack-specific wiring if you want this guide tailored to your exact framework (Express, NestJS, FastAPI, Spring, etc.).
