
API for patient signup
```bash
curl -X POST http://localhost:3002/auth/patient/signup \
-H "Content-Type: application/json" \
-d '{
  "fullName": "Patient Name",
  "email": "patient@example.com",
  "phone": "9876543210",
  "abhaId": "12-3456-7890-1234",
  "dob": "1995-08-22",
  "gender": "Female",
  "password": "SecurePassword123!"
}'
```

API for patient login
```bash
curl -v -X POST http://localhost:3002/auth/patient/login \
-H "Content-Type: application/json" \
-d '{
  "email": "patient@example.com",
  "password": "SecurePassword123!"
}'
```

API for doctor signup
```bash
curl -X POST http://localhost:3002/auth/doctor/signup \
-H "Content-Type: application/json" \
-d '{
  "fullName": "Dr. Doctor Name",
  "email": "doctor@example.com",
  "phone": "9123456789",
  "hprId": "DOC-5544-3322-1100",
  "qualifications": ["MBBS", "MD - General Medicine"],
  "specialization": "Cardiology",
  "experience": 10,
  "consultationFees": 1500,
  "clinicAddress": "123 Health St, City, State",
  "password": "SecurePassword456!"
}'
```

API for doctor login
```bash
curl -v -X POST http://localhost:3002/auth/doctor/login \
-H "Content-Type: application/json" \
-d '{
  "email": "doctor@example.com",
  "password": "SecurePassword456!"
}'
```
# Admin Login API

Login as an admin using email and password.

**Endpoint:** `POST /auth/admin/login`  
**Content-Type:** `application/json`

**Request Example:**
curl -v -X POST http://localhost:3002/auth/admin/login \
-H "Content-Type: application/json" \
-d '{
  "email": "admin@example.com",
  "password": "SecureAdminPassword!"
}'

**Response Example (Success - 200):**
{
  "status": "success",
  "token": "<JWT_TOKEN>"
}

**Response Example (Failure - 401):**
{
  "status": "fail",
  "message": "Invalid email or password"
}