"use server";

import { redirect } from "next/navigation";
import { authenticateUser, clearSession, createSession } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

export async function loginAction(_: { error?: string } | undefined, formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Skontrolujte e-mail a heslo." };
  }

  const user = await authenticateUser(parsed.data.email, parsed.data.password);
  if (!user) {
    return { error: "Nesprávne prihlasovacie údaje." };
  }

  await createSession(user);
  redirect("/admin");
}

export async function logoutAction() {
  await clearSession();
  redirect("/admin/login");
}
