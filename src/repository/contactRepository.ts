import { Connection } from "mysql";
import { Injectable } from "../provider/decorators";
import { Contact, ContactInterface } from "../models/contact";
import { get, result } from "lodash";

@Injectable()
export class ContactRepository {

    constructor(private databaseConnection: Connection)  {}

    async index()
    {
        const databaseQuery = "SELECT * FROM contacts";

        const results = await new Promise<any[]>((resolve, reject) => { 
            this.databaseConnection.query(databaseQuery, (error, results) => {
                if (error) {
                    console.error("Error executing query:", error)
                    reject(error);
                }
                return resolve(results); 
            });
        });

        return Promise.resolve(results);
    }

    async findById(contactId: number): Promise<ContactInterface>
    {
        const databaseQuery = "SELECT * FROM contacts WHERE contacts.id = ? LIMIT 1";

        const result = await new Promise<any>((resolve, reject) => {

            this.databaseConnection.query(
                databaseQuery,
                [contactId],
                (error, result) => {
                if (error) {
                    console.error("Error executing query:", error)
                    reject(error);
                }

                    return resolve(get(result, "0", null));
                });
        });

        return Promise.resolve(result);
    }

    async findByEmail(contactEmail: string): Promise<ContactInterface>
    {
        const databaseQuery = "SELECT * FROM contacts WHERE contacts.email_address = ? LIMIT 1";

        const result = await new Promise<any>((resolve, reject) => {

            this.databaseConnection.query(
                databaseQuery,
                [contactEmail],
                (error, result) => {
                if (error) {
                    console.error("Error executing query:", error)
                    reject(error);
                }
                    return resolve(get(result, "0", null));
                });
        });

        return Promise.resolve(result);
    }

    async create(contactData: ContactInterface): Promise<ContactInterface>
    {
        const databaseQuery = "INSERT INTO contacts SET ?";

        return new Promise((resolve, reject) => {

            this.databaseConnection.query(
                databaseQuery,
                contactData,
                (error, result) => {
                    if (error) {
                        console.error("Error executing query:", error)
                        reject(error);
                    }

                    resolve({
                        id: result.insertId,
                        ...contactData,
                    });
                });
        });
    }

    async update(contactId: number, contactData: Partial<ContactInterface>): Promise<any>
    {
        const updateQuery = "UPDATE contacts SET";
        const updatingClauses = Object.entries(contactData)
            .map((
                [column, _value]: [string, string|number]
            ) => `${column} = ?`);
        const filterQuery = "WHERE contacts.id = ?";

        const databaseQuery = `${updateQuery} ${updatingClauses.join(", ")} ${filterQuery}`;
        
        return new Promise((resolve, reject) => {

            this.databaseConnection.query(
                databaseQuery,
                [...Object.values(contactData), contactId],
                (error, _results, fields) => {
                      if (error) {
                        console.error("Error executing query:", error)
                        reject(error);
                    }

                    resolve({
                        fields
                    });
                });
        });
    }

    async deleteFromId(contactId: number): Promise<{affectedRows: number}>
    {
        const databaseQuery = "DELETE FROM contacts WHERE id = ?";

        return new Promise((resolve, reject) => {

            this.databaseConnection.query(
                databaseQuery,
                [contactId],
                (error, result) => {
                    if (error) {
                        console.error("Error executing query:", error)
                        reject(error);
                    }

                    resolve({
                        affectedRows: result.affectedRows 
                    });
                });
        });

    }
}
