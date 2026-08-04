const { z } = require('zod');

const signupSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  username: z.string().min(2, 'Username is required'),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
});

const validateSignup = (req, res, next) => {
  const result = signupSchema.safeParse(req.body);
  if (!result.success) {
    const errorMessage = result.error.errors.map((e) => e.message).join(', ');
    return next({ status: 400, message: errorMessage });
  }
  next();
};

module.exports = { validateSignup };