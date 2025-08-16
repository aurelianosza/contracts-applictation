import { Config } from "./config";
import { MysqlDatabase } from "./db/database";
import { Provider } from "./provider/provider";
import { ContactRepository } from "./repository/contactRepository";
import express from "express";
import { ValidationError } from "express-validation";
import { Request, Response, NextFunction } from "express";
import { contractRouter } from "./routes/contactsRouter";
import { AvatarRepository } from "./repository/avatarRepository";
import { avatarsRouter } from "./routes/avatarsRouter";

const providerInstance = Provider.getInstance();

async function bindings() {
    console.log('Binding dependencies...');

    const dbInstance = await MysqlDatabase.getInstance();

    providerInstance.register("databaseConnection", async () => await MysqlDatabase.getInstance());
    providerInstance.register("contactRepository", () => new ContactRepository(dbInstance));
    providerInstance.register("avatarRepository", () => new AvatarRepository());
}

async function main() {
    const PORT = Config.getValue("application.port");

    await bindings();

    const application = express();
    application.use(express.json());

    application.use('/contacts', await contractRouter());
    application.use("/images", avatarsRouter());

    application.use((
        err: any,
        _request: Request,
        response: Response,
        _next: NextFunction) => {
        if (err instanceof ValidationError) {
            return response
                .status(err.statusCode)
                .json(err)
        }

        return response
            .status(500)
            .json(err);
    });

    application.listen(PORT, () => {
        console.log("application listen on port: " + PORT);
    });
}

main();
