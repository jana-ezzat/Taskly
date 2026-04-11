import { supabase } from "@/lib/supabase";
import type { Project } from "@/components/Projects/ProjectsGrid/ProjectsCard";

const PAGE_SIZE = 12;

export const getProjects = async (
  page: number,
): Promise<{
  projects: Project[];
  totalCount: number;
}> => {
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data, error, count } = await supabase
    .from("projects")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) throw error;
  return { projects: data || [], totalCount: count || 0 };
};

export const createProject = async (data: {
  name: string;
  description?: string;
}): Promise<Project> => {
  const { data: project, error } = await supabase
    .from("projects")
    .insert({ name: data.name, description: data.description ?? "" })
    .select()
    .single();

  if (error) throw error;
  return project;
};

export const updateProject = async (
  id: string,
  data: { name: string; description?: string },
): Promise<Project> => {
  const { data: project, error } = await supabase
    .from("projects")
    .update({ name: data.name, description: data.description ?? "" })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return project;
};

export const getProjectById = async (id: string): Promise<Project> => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};
