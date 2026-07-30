const { recipieSchema } = require("../data/recipieSchema");

function recipieValidation(req, res, next) {
  const result = recipieSchema.safeParse(req.body);
  if (result.success) {
        next();
    } else {
        // Return JSON directly instead of passing an Error object to next()
        return res.status(400).json({
            error: "Validation Error",
            details: result.error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message
            }))
        });
        next(); // Call next() to pass control to the next middleware
    }
}

module.exports = { recipieValidation };