const { z } = require("zod");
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
// Partial schema used for PATCH /recipes/:id (all fields optional)
const updateRecipeSchema = recipieSchema.partial();
module.exports = { recipieSchema, updateRecipeSchema };