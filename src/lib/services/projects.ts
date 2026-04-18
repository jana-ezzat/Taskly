import { supabase } from "@/lib/supabase";
import type { Project } from "@/components/Projects/ProjectsGrid/ProjectsCard";

const PAGE_SIZE = 12;

export type MemberRole = "owner" | "admin" | "member" | "viewer";

export interface ProjectMember {
  id: string;
  project_id: string;
  user_id: string;
  role: MemberRole;
  created_at: string;
  profile: {
    name: string;
    email: string;
    avatar_url: string | null;
  };
}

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

export const getProjectMembers = async (
  projectId: string,
): Promise<ProjectMember[]> => {
  const { data: members, error } = await supabase
    .from("project_members")
    .select("id, project_id, user_id, role, created_at")
    .eq("project_id", projectId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  if (!members.length) return [];

  const userIds = members.map((m) => m.user_id);

  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id, name, email, avatar_url")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  const profilesMap = new Map(profiles.map((p) => [p.id, p]));

  return members.map((member) => ({
    ...member,
    profile: profilesMap.get(member.user_id) ?? {
      name: "Unknown",
      email: "",
      avatar_url: null,
    },
  }));
};
