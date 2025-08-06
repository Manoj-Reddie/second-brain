import express from "express";
import jwt from "jsonwebtoken";
import z from "zod";
import { userModel, contentModel, linkModel } from "./db.js";
import { authMiddleware } from "./middleware.js";
import { JWT_PASSWORD } from "./config.js";
import { random1 } from "./utils.js";
import cors from "cors";
const app = express();
app.use(cors({
    origin: "http://localhost:5173", // or "*" for all origins
    credentials: true, // if you’re using cookies or auth headers
}));
app.use(express.json());
const signupSchema = z.object({
    username: z.string().min(3, "username must be atleast 3 characters"),
    password: z
        .string()
        .min(8, "password should be atleast 8 characters.")
        .max(32, "password cant be 32 words long.")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
});
const signinSchema = signupSchema;
app.post("/api/v1/signup", async (req, res) => {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
        return res
            .status(404)
            .json({ message: "Validation failed", errors: parsed.error.issues });
    }
    try {
        const { username, password } = parsed.data;
        await userModel.create({
            username: username,
            password: password,
        });
        res.status(200).json({
            msg: "SignUp successful!!",
        });
    }
    catch (err) {
        res.status(411).json({
            msg: "User already exist!!",
        });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const parsed = signinSchema.safeParse(req.body);
    if (!parsed.success) {
        return res
            .status(404)
            .json({ msg: "Validation failed", errors: parsed.error.issues });
    }
    const { username, password } = parsed.data;
    const existingUser = await userModel.findOne({ username, password });
    if (existingUser) {
        const token = jwt.sign({ id: existingUser._id }, JWT_PASSWORD);
        res.status(200).json({ token: token });
    }
    else {
        res.status(403).json({
            msg: "Incorrect credentials",
        });
    }
});
app.post("/api/v1/content", authMiddleware, async (req, res) => {
    const { link, type, title } = req.body;
    await contentModel.create({
        link: link,
        type: type,
        title: title,
        // @ts-ignore
        userId: req.userId,
        tags: [],
    });
    res.json({
        msg: "Content added!!",
    });
});
app.get("/api/v1/content", authMiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await contentModel
        .find({ userId: userId })
        .populate("userId", "username");
    res.json({ content });
});
app.delete("/api/v1/content", authMiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const contentId = req.body.contentId;
    await contentModel.deleteMany({
        // @ts-ignore
        contentId: contentId,
        userId: userId,
    });
    res.json({
        msg: "Deleted content",
    });
});
app.post("/api/v1/brain/share", authMiddleware, async (req, res) => {
    const { share } = req.body;
    //@ts-ignore
    if (share) {
        const hash = random1(10);
        //@ts-ignore
        const existingLink = await linkModel.findOne({ userId: req.userId });
        if (existingLink) {
            return res.json({
                hash: existingLink.hash,
            });
        }
        await linkModel.create({
            //@ts-ignore
            userId: req.userId,
            hash: hash,
        });
        res.json({
            hash: hash,
        });
    }
    else {
        await linkModel.deleteOne({
            //@ts-ignore
            userId: req.userId,
        });
    }
});
app.get("/api/v1/brain/share/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;
    const link = await linkModel.findOne({ hash });
    if (!link) {
        return res.status(400).json({
            msg: "Sorry Incorrect input.",
        });
    }
    const content = await contentModel.find({ userId: link.userId });
    const user = await userModel.findOne({ _id: link.userId });
    res.json({
        username: user?.username,
        content: content,
    });
});
app.listen(3000, () => {
    console.log("Server listening on 3000.");
});
// import express from "express";
// import jwt from "jsonwebtoken";
// import z from "zod";
// import { userModel, contentModel, linkModel } from "./db.js";
// import { authMiddleware } from "./middleware.js";
// import { JWT_PASSWORD } from "./config.js";
// import { random1 } from "./utils.js";
// const app = express();
// app.use(express.json());
// // ------------------ Zod Schemas ------------------
// const signupSchema = z.object({
//   username: z.string().min(3, "Username must be at least 3 characters."),
//   password: z
//     .string()
//     .min(8, "Password should be at least 8 characters.")
//     .max(32, "Password can't be more than 32 characters.")
//     .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
//     .regex(/[a-z]/, "Password must contain at least one lowercase letter")
//     .regex(/[0-9]/, "Password must contain at least one number")
//     .regex(
//       /[^A-Za-z0-9]/,
//       "Password must contain at least one special character"
//     ),
// });
// const signinSchema = signupSchema; // Same as signup schema
// // ------------------ Auth Routes ------------------
// app.post("/api/v1/signup", async (req, res) => {
//   const parsed = signupSchema.safeParse(req.body);
//   if (!parsed.success) {
//     return res
//       .status(400)
//       .json({ message: "Validation failed", errors: parsed.error.issues });
//   }
//   try {
//     const { username, password } = parsed.data;
//     await userModel.create({ username, password });
//     res.status(200).json({ msg: "Sign up successful!" });
//   } catch (err) {
//     res.status(409).json({ msg: "User already exists!" });
//   }
// });
// app.post("/api/v1/signin", async (req, res) => {
//   const parsed = signinSchema.safeParse(req.body);
//   if (!parsed.success) {
//     return res
//       .status(400)
//       .json({ msg: "Validation failed", errors: parsed.error.issues });
//   }
//   const { username, password } = parsed.data;
//   const existingUser = await userModel.findOne({ username, password });
//   if (existingUser) {
//     const token = jwt.sign({ id: existingUser._id }, JWT_PASSWORD);
//     res.status(200).json({ token });
//   } else {
//     res.status(403).json({ msg: "Incorrect credentials" });
//   }
// });
// // ------------------ Content Routes ------------------
// app.post("/api/v1/content", authMiddleware, async (req, res) => {
//   const { link, type, title } = req.body;
//   await contentModel.create({
//     link,
//     type,
//     title,
//     // @ts-ignore
//     userId: req.userId,
//     tags: [],
//   });
//   res.json({ msg: "Content added!" });
// });
// app.get("/api/v1/content", authMiddleware, async (req, res) => {
//   // @ts-ignore
//   const content = await contentModel
//     .find({
//       // @ts-ignore
//       userId: req.userId,
//     })
//     .populate("userId", "username");
//   res.json({ content });
// });
// app.delete("/api/v1/content", authMiddleware, async (req, res) => {
//   const contentId = req.body.contentId;
//   await contentModel.deleteOne({
//     _id: contentId,
//     // @ts-ignore
//     userId: req.userId,
//   });
//   res.json({ msg: "Deleted content" });
// });
// // ------------------ Share Routes ------------------
// app.post("/api/v1/brain/share", authMiddleware, async (req, res) => {
//   const { share } = req.body;
//   if (share) {
//     let hash: string;
//     do {
//       hash = random1(10);
//     } while (await linkModel.findOne({ hash }));
//     // @ts-ignore
//     const existingLink = await linkModel.findOne({ userId: req.userId });
//     if (existingLink) {
//       return res.json({ hash: existingLink.hash });
//     }
//     await linkModel.create({
//       // @ts-ignore
//       userId: req.userId,
//       hash,
//     });
//     res.json({ hash });
//   } else {
//     // @ts-ignore
//     await linkModel.deleteOne({ userId: req.userId });
//     res.json({ msg: "Share disabled." });
//   }
// });
// app.get("/api/v1/brain/:shareLink", async (req, res) => {
//   const hash = req.params.shareLink;
//   const link = await linkModel.findOne({ hash });
//   if (!link) {
//     return res.status(400).json({ msg: "Invalid share link." });
//   }
//   // @ts-ignore
//   const content = await contentModel.find({ userId: link.userId });
//   const user = await userModel.findOne({ _id: link.userId });
//   res.json({
//     username: user?.username,
//     content,
//   });
// });
// // ------------------ Server ------------------
// app.listen(3000, () => {
//   console.log("Server listening on 3000");
// });
//# sourceMappingURL=index.js.map