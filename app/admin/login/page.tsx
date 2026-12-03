import type { Metadata } from "next";
import { AdminLoginForm } from "./AdminLoginForm";

export const metadata: Metadata = { title: "Вход администратора", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">RESTRICTED ACCESS / ADMIN</div>
        <h1 className="page-title">Административный узел</h1>
        <p>Доступ разрешён только учётным записям, вручную добавленным в таблицу admin_users.</p>
      </div>
      <AdminLoginForm />
    </>
  );
}