import path from "path";
import fs from "fs"
import { generateRandomId } from "../helpers/helpers";
import { Config } from "../config";

export class AvatarRepository {

    private baseUrl: string;
    private avatarPath: string
    private filenameSize: number

    constructor() {
        this.baseUrl = `${Config.getValue("application.host")}:${Config.getValue("application.port")}`;
        this.avatarPath = Config.getValue("avatars.path") as string,
        this.filenameSize = Config.getValue("avatars.filename_size") as number;
    }

    private generateRandomFileName(): string
    {
        return generateRandomId(this.filenameSize);
    }

    private getFileDetailsToSave(fileContents: string): [string, string]
    {
        const matches = fileContents.match(/^data:(.+);base64,(.+)$/);
        if (!matches) {
            throw new Error("invalid img content");
        }

        const mimeType = matches[1]; // ex: "image/png"
        const imageData = matches[2]; // codified image data

        return [
            mimeType,
            imageData
        ];;
    }
    
    save(base64imgContent: string): Promise<any>
    {   
        const [mimeType, imageData] = this.getFileDetailsToSave(base64imgContent);
        const imageBuffer = Buffer.from(imageData, "base64");

        const fileExtension = mimeType.split("/")[1];
        const filename = `${this.generateRandomFileName()}.${fileExtension}`;

        const filePath = path.join(
            __dirname,
            `/../${this.avatarPath}/${filename}`
        )

        fs.writeFileSync(filePath, imageBuffer);

        return Promise.resolve(filename);
    }

    getFullRoute(path: string): string
    {
        return `${this.baseUrl}/images/avatars/${path}`;
    }
}
