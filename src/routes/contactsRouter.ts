import express, { RequestHandler } from "express";
import { routeHandler } from "../helpers/helpers";
import { Provider } from "../provider/provider";
import { ContactController } from "../controllers/contactController";
import { postContactValidation, updateContactValidation } from "../validators/contacts";
import { validate } from "express-validation";
import { VerifyUserEmailExists } from "../middleware/verifyUserEmailExists";

export async function contractRouter() {

    const router = express.Router();
    const providerInstance = Provider.getInstance();
    const contactController = await providerInstance.resolve(ContactController);
    const middlewareVerifyUserEmail = await providerInstance.resolve(VerifyUserEmailExists);

    router.get("/", routeHandler(contactController, "index"));
    router.post("/",
        validate(postContactValidation) as unknown as RequestHandler,
        routeHandler(middlewareVerifyUserEmail, "handle"),
        routeHandler(contactController, "store")
    );
    router.get("/:contact_id", routeHandler(contactController, "show"));
    router.put("/:contact_id",
        validate(updateContactValidation) as unknown as RequestHandler,
        routeHandler(contactController, "update")
    );
    router.delete("/:contact_id", routeHandler(contactController, "destroy"))

    return Promise.resolve(router);
}
