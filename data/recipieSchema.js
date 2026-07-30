const { z } = require("zod");
// title: Required, string, 3-100 characters
// description: Required, string, 10-500 characters
// ingredients: Required, array with at least 1 item
// instructions: Required, array with at least 1 item
// cookingTime: Required, positive number
// servings: Required, positive integer
// difficulty: Required, one of: "easy", "medium", "hard"
const recipieSchema = z.object({
 // id: z.string().optional(),
    title: z.string().min(3).max(100),
    description: z.string().min(10).max(500),
    ingredients: z.array(z.string()).min(1),
    instructions: z.array(z.string()).min(1),
    cookingTime: z.number().positive(),
    servings: z.number().positive().int(),
    difficulty: z.enum(["easy", "medium", "hard"]),
    date: z.string().datetime().optional(),
    rating: z.number().nullable().default(null),
});

module.exports = { recipieSchema };