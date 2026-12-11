"use server";

import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export async function logout() {
  const { error } = await auth.signOut();

  if (error) {
    return { error: `Failed to sign out: ${error.message}` };
  }

  redirect("/login");
}
