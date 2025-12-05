import * as z from "zod"

export const productFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(32, "Title must be at most 32 characters."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(200, "Description must be at most 200 characters."),
  price: z.number().min(1, { message: "Price is required. Please enter a valid price." }),
  categoryId: z.number().min(1, "Please select a category"),
})

export type ProductFormData = z.infer<typeof productFormSchema>
