const { recipieSchema } = require("../data/noteSchema");

function recipieValidation(req, res, next) {
  const result = recipieSchema.safeParse(req.body);
  if (result.success) {
        next();
    } else {
        const error = new Error("Recipie Validation Error");
        error.status = 400;
        error.message = result.error.issues[0].message;
        next(error);
    }
}

module.exports = { recipieValidation };