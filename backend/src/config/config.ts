export interface Config {
    database: {
        connectionString: string;
    };
    jwt: {
        secret: string;
    };
}

const configFactory = () => ({
    database: {
        connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/infoCenter?schema=public'
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'your_jwt_secret_key'
    }
} satisfies Config);

export default configFactory;