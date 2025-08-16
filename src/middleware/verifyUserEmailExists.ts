import { Request, Response, NextFunction } from "express";
import { ContactRepository } from "../repository/contactRepository";
import { Injectable } from "../provider/decorators";

@Injectable()
export class VerifyUserEmailExists {

    constructor(private contactRepository: ContactRepository){}
    
    async handle(
        request: Request,
        response: Response,
        next: NextFunction
    ) {
        const contactEmail = request.body.email_address;

        const user = await this.contactRepository.findByEmail(contactEmail);

        if (user) {
            return response
                .status(422)
                .json({
                    error: true,
                    detail: "request.contacts.email_already_exists",
                    message: `Email ${contactEmail} already exists.`
                });
        }

        return next();
    }
} 
