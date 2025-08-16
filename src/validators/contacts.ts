import { Joi } from "express-validation";

export const postContactValidation = {
    body: Joi.object({
        name: Joi.string()
            .required()
            .min(5)
            .max(256),
        contact: Joi.string()
            .required()
            .length(9),
        email_address: Joi.string()
            .required()
            .email(),
        picture: Joi.string()
            .required()
    })
}

export const updateContactValidation = {
    body: Joi.object({
        name: Joi.string()
            .required()
            .min(5)
            .max(256),
        contact: Joi.string()
            .required()
            .length(9),
        email_address: Joi.string()
            .required()
            .email()
    })
}
