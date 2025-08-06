import mongoose, { Schema } from "mongoose";
interface User {
    username: string;
    password: string;
}
interface Content {
    link: string;
    type: "image" | "video" | "article" | "audio";
    title: string;
    tags: Schema.Types.ObjectId[];
    userId: Schema.Types.ObjectId;
}
interface Links {
    hash: string;
    userId: Schema.Types.ObjectId;
}
export declare const userModel: mongoose.Model<User, {}, {}, {}, mongoose.Document<unknown, {}, User, {}, {}> & User & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
export declare const contentModel: mongoose.Model<Content, {}, {}, {}, mongoose.Document<unknown, {}, Content, {}, {}> & Content & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
export declare const linkModel: mongoose.Model<Links, {}, {}, {}, mongoose.Document<unknown, {}, Links, {}, {}> & Links & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, any>;
export {};
//# sourceMappingURL=db.d.ts.map