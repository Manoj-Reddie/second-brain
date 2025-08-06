import mongoose, { Schema } from "mongoose";
mongoose.connect("mongodb://localhost:27017/second_brain");
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
});
const contentTypes = ["youtube", "twitter"];
const contentSchema = new mongoose.Schema({
    link: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: contentTypes,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    tags: [
        {
            type: Schema.Types.ObjectId,
            ref: "Tag",
        },
    ],
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
});
// const tagSchema = new Schema({
//   title: {
//     type: String,
//     required: true,
//     unique: true,
//   },
// });
const linkSchema = new Schema({
    hash: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        unique: true,
        required: true,
    },
});
export const userModel = mongoose.model("User", userSchema);
export const contentModel = mongoose.model("Content", contentSchema);
export const linkModel = mongoose.model("Links", linkSchema);
//# sourceMappingURL=db.js.map