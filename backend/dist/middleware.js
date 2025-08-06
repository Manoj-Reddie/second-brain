import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "./config.js";
export const authMiddleware = (req, res, next) => {
    const header = req.headers["authorization"];
    //   const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(header, JWT_PASSWORD);
    if (decoded) {
        // @ts-ignore
        req.userId = decoded.id;
        next();
    }
    else {
        res.status(403).json({
            msg: "Incorrect credentials",
        });
    }
};
//# sourceMappingURL=middleware.js.map