const errorHandler = (err, req, res, next) => {
    if (err.name === "ValidationError") {
        const message = Object.values(err.errors).map(e => e.message).join(", ");
        return res.status(400).json({ message });
    }
    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid id" });
    }
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue || {})[0] || "Field";
        return res.status(409).json({ message: `${field} already exists` });
    }
    const status = err.status || 500;
    res.status(status).json({ message: err.message || "Internal server error" });
};

module.exports = errorHandler;
