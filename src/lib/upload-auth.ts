import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Whether a user may publish videos/files: any authenticated user with a valid profile role.
 * Shared by the Vimeo and S3 upload server actions/routes so both enforce the same rule.
 */
export async function canUserUpload(userId: string): Promise<boolean> {
  const adminClient = createAdminClient();
  const { data: profile } = await adminClient
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  return Boolean(profile?.role);
}
