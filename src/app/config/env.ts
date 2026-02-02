import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
    PORT: string;
    DATABASE_URL: string;
}

const loadEnvConfig = (): EnvConfig => {
    const requiredVars = ["PORT", "DATABASE_URL"];

    for (const varName of requiredVars) {
        if (!process.env[varName]) {
            throw new Error(
                `Missing required environment variable: ${varName}`,
            );
        }
    }
    return {
        PORT: process.env.PORT as string,
        DATABASE_URL: process.env.DATABASE_URL!,
    };
};

export const envVars = loadEnvConfig();
