export class Model<T> {
    static fromJson<T extends Object>(this: new () => T, json: Partial<T>): T {
        return Object.assign(new this(), json) as T;
    }
}
