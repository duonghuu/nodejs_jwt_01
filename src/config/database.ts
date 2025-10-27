import "reflect-metadata";
import { DataSource } from "typeorm";
import { Product } from "@models/Product"
import { Responsys } from "@models/Responsys";
import { CallResponsys } from "@models/CallResponsys";


let dataSource: DataSource | null = null;

export const connectDB = async (): Promise<DataSource> => {
    if (dataSource && dataSource.isInitialized) return dataSource;

    dataSource = new DataSource({
        type: 'better-sqlite3',
        // host: 'localhost',
        // port: 27017,
        // username: 'root',
        // password: 'example',
        // database: 'testdb',
        // authSource: 'admin',
        synchronize: true, // auto sync entity → collection
        database: "database.sqlite", // or "./src/database.sqlite"
        logging: false,
        entities: [Product]
        // migrations: ["src/database/migrations/*.ts"],
    });

    await dataSource.initialize();
    console.log("✅ Database connected");
    return dataSource;
};
