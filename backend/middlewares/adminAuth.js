import jwt from "jsonwebtoken"


export const adminAuth = (req, res, next) => {
    try {
        const token = req?.cookies?.adminAuth


        if (!token) {
            return res.status(401).json({
                message: "Unauthorized access",
                error: true,
                success: false
            })
        }

        const data = jwt.verify(token, process.env.JWT_SECRET)


        req.admin = data;

        next()
    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token expired"
            });
        } else {
            next(error)
        }
    }
}

