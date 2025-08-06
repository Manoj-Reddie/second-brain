import mongoose, { Model, Schema } from "mongoose";

mongoose.connect("mongodb://localhost:27017/second_brain");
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
const userSchema = new mongoose.Schema<User>({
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
const contentSchema = new mongoose.Schema<Content>({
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

export const userModel = mongoose.model<User>("User", userSchema);
export const contentModel = mongoose.model<Content>("Content", contentSchema);
export const linkModel = mongoose.model<Links>("Links", linkSchema);
