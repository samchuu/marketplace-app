import * as z from "zod"

export const productFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(32, "Title must be at most 32 characters."),
  description: z.string().min(20, "Description must be at least 20 characters.").max(200, "Description must be at most 200 characters."),
  price: z.number().min(1, { message: "Price is required. Please enter a valid price." }),
  categoryId: z.number().min(1, "Please select a category"),
  imageKeys: z.array(z.string()).min(1, "Please upload at least one image").max(5, "You can upload up to 5 images"),
})

export type ProductFormData = z.infer<typeof productFormSchema>
