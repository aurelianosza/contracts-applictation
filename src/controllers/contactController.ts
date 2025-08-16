import { Request, Response } from "express";
import { Injectable } from "../provider/decorators";
import { ContactRepository } from "../repository/contactRepository";
import { Contact } from "../models/contact";
import { AvatarRepository } from "../repository/avatarRepository";

@Injectable()
export class ContactController {
    
    constructor(private contactRepository: ContactRepository, private avatarRepository: AvatarRepository) {}

    async index(_request: Request, response: Response): Promise<Response>
    {
        const contacts = (await this.contactRepository.index())
            .map((contactItem) => {
                const contactModel = Contact.fromJson(contactItem);
                return {
                    ...contactModel,
                    picture_url: this.avatarRepository.getFullRoute(contactModel.picture_url)
                };

            });
        return response
            .status(200)
            .json({
                contacts
            });
    }

    async show(request: Request, response: Response): Promise<Response>
    {
        const contactId = request.params.contact_id;

        if (!contactId) {
            return response
                .status(400)
                .json({
                    error: true,
                    detail: "request.params.invalid_param",
                    message: "contact_id param is required."
                });
        }

        let contact = await this.contactRepository.findById(Number(contactId));

        if (!contact) {
            return response
                .status(404)
                .json({
                    error: true,
                    detail: "response.model.not_found",
                    message: "contact not found."
                });
        }

        contact = Contact.fromJson(contact);

        return response
            .status(200)
            .json({
                contact: {
                    ...Contact.fromJson(contact),
                    picture_url: this.avatarRepository.getFullRoute(contact.picture_url)
                }
            });
    }

    async store(request: Request, response: Response): Promise<Response>
    {
        const avatarFileName = await this.avatarRepository.save(request.body.picture);

        const contactData = {
            name: request.body.name,
            contact: request.body.contact,
            email_address: request.body.email_address,
            picture_url: avatarFileName
        };

        const contactInserted = await this.contactRepository
            .create(contactData);

        return response
            .status(201)
            .json({
                contact: Contact.fromJson(contactInserted)
            });
    }

    async update(request: Request, response: Response): Promise<Response>
    {
        const contactId = request.params.contact_id;

        if (!contactId) {
            return response
                .status(400)
                .json({
                    error: true,
                    detail: "request.params.invalid_param",
                    message: "contact_id param is required."
                });
        }

        const contact = await this.contactRepository.findById(Number(contactId));

        if (!contact) {
            return response
                .status(404)
                .json({
                    error: true,
                    detail: "response.model.not_found",
                    message: "contact not found."
                });
        }

        const contactData = {
            name: request.body.name,
            contact: request.body.contact,
            email_address: request.body.email_address,
            picture_url: "https://lorem-picsun/foo"
        }

        await this.contactRepository
            .update(Number(contactId), contactData);

        return response.json({
            contact: Contact.fromJson({
                id: Number(contactId),
                ...contactData
            })
        });
    }

    async destroy(request: Request, response: Response): Promise<Response>
    {
        const contactId = request.params.contact_id;

        if (!contactId) {
            return response
                .status(400)
                .json({
                    error: true,
                    detail: "request.params.invalid_param",
                    message: "contact_id param is required."
                });
        }

        const contact = await this.contactRepository.findById(Number(contactId));

        if (!contact) {
            return response
                .status(404)
                .json({
                    error: true,
                    detail: "response.model.not_found",
                    message: "contact not found."
                });
        }

        await this.contactRepository.deleteFromId(Number(contactId));

        return response
            .status(200)
            .json({
                contact : Contact.fromJson(contact)
            });
    }
}
