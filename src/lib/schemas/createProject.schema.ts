import z from "zod";

export const createProjectSchema = z.object({
    name: z.string().min(3, "Project name must be at least 3 characters long").max(50, "Project name must be less than 50 characters long"),
    description: z.string().max(500, "Project description must be less than 500 characters long").nullable(),
})

export type CreateProjectFormData = z.infer<typeof createProjectSchema>;