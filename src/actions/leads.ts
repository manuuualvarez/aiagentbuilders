"use server";

import { createClient } from "@/lib/supabase/server";

interface SubmitLeadResult {
  success: boolean;
  error?: string;
}

export async function submitLead(formData: FormData): Promise<SubmitLeadResult> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  // Basic validation
  if (!name || name.trim().length === 0) {
    return { success: false, error: "Name is required" };
  }

  if (!email || !email.includes("@")) {
    return { success: false, error: "Valid email is required" };
  }

  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase.from("leads") as any).insert({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message?.trim() || null,
    status: "new",
  });

  if (error) {
    console.error("Failed to submit lead:", error);
    return { success: false, error: "Failed to submit. Please try again." };
  }

  return { success: true };
}
