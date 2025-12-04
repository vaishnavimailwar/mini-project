import { Express } from 'express';
import { createProxyMiddleware } from "http-proxy-middleware";
import { config } from "../config/config";


export const setupRoutes = (app: Express) => {
    Object.keys(config).forEach(serviceKey => {
        const service = config[serviceKey];
        app.use(`/${serviceKey}`, createProxyMiddleware({
            target: service.url,
            changeOrigin: true,
            pathRewrite: {
                [`^/${serviceKey}`]: '',
            },
        }));
    });
}