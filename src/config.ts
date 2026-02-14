import 'dotenv/config';

export const config = {
    port: process.env.PORT ? parseInt(process.env.PORT) : 4000,
};