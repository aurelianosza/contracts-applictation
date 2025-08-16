import { createConnection, Connection, ConnectionConfig } from 'mysql';
import { Config } from '../config';

export class MysqlDatabase {
    private static instance: Connection;

    private constructor() {}

    public static async getInstance(): Promise<Connection>
    {
        if (!MysqlDatabase.instance) {
            MysqlDatabase.instance = await MysqlDatabase.connect();
        }

        return Promise.resolve(MysqlDatabase.instance);
    }

    private static async connect(): Promise<Connection>
    {
        const config = Config.getValue('database') as ConnectionConfig;
        if (!config) {
            throw new Error('Database configuration not found');
        }

        const connection = createConnection(config);

        return new Promise((resolve, reject) => {  

            connection.connect((err) => {
                if (err) {
                    console.error('Error connecting to the database:', err);
                    return reject(err);
                }
            });

            connection.on('connect', () => {
                console.log('Database connection established');
                resolve(connection);
            });
        });
    }
}
