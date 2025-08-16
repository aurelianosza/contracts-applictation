import { Model } from "./baseModel";

export interface ContactInterface {
    id?: number;
    name: string;
    contact: string;
    email_address: string;
    picture_url: string;
}

export class Contact extends Model<Contact> implements Contact {
    id: number;
    name: string;
    contact: string;
    email_address: string;
    picture_url: string;
}
