"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) setError("Вход не выполнен. Проверьте данные или права администратора.");
      else {
        router.replace("/admin");
        router.refresh();
      }
    } catch {
      setError("Supabase ещё не подключён. Заполните переменные окружения.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="panel form-panel" onSubmit={submit}>
      <div className="panel-heading"><span>ADMIN AUTHENTICATION</span><span className="status-muted">RESTRICTED</span></div>
      <div className="form-field">
        <label htmlFor="admin-email">EMAIL</label>
        <input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required />
      </div>
      <div className="form-field">
        <label htmlFor="admin-password">PASSWORD</label>
        <input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
      </div>
      {error && <p className="form-error-block" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={pending}>{pending ? "ПРОВЕРКА..." : "ВОЙТИ В КОНСОЛЬ"}</button>
    </form>
  );
}