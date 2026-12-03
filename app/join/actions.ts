"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type JoinState = { status: "idle" | "success" | "error"; message: string };

const schema = z.object({
  email: z.string().trim().email().max(254),
  codename: z.string().trim().min(2).max(24).regex(/^[a-zA-Z0-9_-]+$/)
});

export async function joinArchive(_previous: JoinState, formData: FormData): Promise<JoinState> {
  const parsed = schema.safeParse({
    email: formData.get("email"),
    codename: formData.get("codename")
  });
  if (!parsed.success) return { status: "error", message: "Проверьте email и позывной (2–24 символа: латиница, цифры, _ или -)." };
  if (formData.get("consent") !== "on") return { status: "error", message: "Для регистрации необходимо подтвердить согласие с политикой конфиденциальности." };

  try {
    const supabase = await createClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const { error } = await supabase.auth.signInWithOtp({
      email: parsed.data.email,
      options: {
        emailRedirectTo: new URL("/auth/callback?next=/welcome", siteUrl).toString(),
        data: { codename: parsed.data.codename }
      }
    });
    if (error) return { status: "error", message: "Не удалось отправить письмо. Проверьте настройки Supabase Auth и попробуйте позже." };
    return { status: "success", message: "Письмо со ссылкой подтверждения отправлено. Проверьте входящие и папку «Спам»." };
  } catch {
    return { status: "error", message: "Регистрация пока не настроена. Администратору нужно подключить Supabase." };
  }
}