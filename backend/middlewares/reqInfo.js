export const reqInfo = (req, res, next) => {
    const forwardedFor = req.headers["x-forwarded-for"];

    const ip =
        req.ip ||
        req.socket?.remoteAddress ||
        null;

    req.reqInfo = {
        ip,
        userAgent: req.get("user-agent") || null,

        method: req.method,
        url: req.originalUrl,
        path: req.path,

        protocol: req.protocol,
        hostname: req.hostname,

        origin: req.get("origin") || null,
        referer: req.get("referer") || null,

        forwardedFor: forwardedFor || null,

        acceptLanguage: req.get("accept-language") || null,

        timestamp: new Date()
    };

    next();
};