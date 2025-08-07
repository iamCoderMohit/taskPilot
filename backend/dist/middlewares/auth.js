import jwt from 'jsonwebtoken';
function validateUser(req, res, next) {
    const authorization = req.headers.authorization || "";
    try {
        const decoded = jwt.verify(authorization, process.env.JWT_SECRET);
        req.user = { id: decoded.id };
        return next();
    }
    catch (error) {
        return res.status(401).json({
            "error": "authentication failed"
        });
    }
}
export default validateUser;
