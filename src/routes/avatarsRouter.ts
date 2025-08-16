import express from "express";
import path from "path";

export function avatarsRouter() {

    const router = express.Router();

    router.use(
        "/",
        express.static(path.join(__dirname, "../public/images/"))
    );

    return router;
}
