"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";

const entrySchema = z.object({
  slug: z.string().trim().min(3).max(60).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(3).max(100),
  classification: z.string().trim().min(2).max(60),
  body: z.string().trim().min(20).max(12000)
});

export async function createArchiveEntry(formData: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = entrySchema.safeParse({
    slug: formData.get("slug"),
    title: formData.get("title"),
    classification: formData.get("classification"),
    body: formData.get("body")
  });

  if (!parsed.success) redirect("/admin?created=0");
  const { error } = await supabase.from("archive_entries").insert({
    ...parsed.data,
    is_published: formData.get("publish") === "on"
  });
  revalidatePath("/admin");
  if (error) redirect("/admin?created=0");
  redirect("/admin?created=1");
}

export async function signOutAdmin() {
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect("/admin/login");
}