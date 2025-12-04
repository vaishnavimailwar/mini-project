import dotenv from 'dotenv';
dotenv.config();

interface ServiceConfig {
    url: string;
    description: string;
}

interface Config {
    [key: string]: ServiceConfig 
}

export const config : Config  = {
    'auth' : {
        url: process.env.AUTH_SERVICE_URL || 'http://localhost:3002',
        description: "Authentication Service"
    },
    'analytics' : {
        url : process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3003',
        description: "Analytics Service"
    }
}