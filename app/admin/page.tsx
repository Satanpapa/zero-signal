import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { createArchiveEntry, signOutAdmin } from "./actions";

export const metadata: Metadata = { title: "Панель администратора", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const { supabase, user } = await requireAdmin();
  const params = await searchParams;
  const [{ data: profiles }, { data: entries }] = await Promise.all([
    supabase.from("profiles").select("id,codename,email,created_at").order("created_at", { ascending: false }).limit(100),
    supabase.from("archive_entries").select("id,slug,title,is_published,created_at").order("created_at", { ascending: false }).limit(100)
  ]);

  const memberCount = profiles?.length ?? 0;
  const entryCount = entries?.length ?? 0;
  const publishedCount = entries?.filter((entry) => entry.is_published).length ?? 0;

  return (
    <>
      <div className="admin-topline">
        <div>
          <div className="eyebrow">ROOT CONSOLE / VERIFIED ADMIN</div>
          <h1 className="page-title">Панель управления</h1>
          <p className="micro-copy">Сеанс: {user.email}</p>
        </div>
        <form action={signOutAdmin}><button type="submit">ВЫЙТИ</button></form>
      </div>
      {params.created === "1" && <p className="form-success">Запись создана.</p>}
      {params.created === "0" && <p className="form-error-block">Не удалось создать запись. Проверьте поля и уникальность slug.</p>}
      <div className="admin-stats">
        <div className="stat-card"><span>RESEARCHERS</span><strong>{memberCount}</strong></div>
        <div className="stat-card"><span>ARCHIVE ENTRIES</span><strong>{entryCount}</strong></div>
        <div className="stat-card"><span>PUBLISHED</span><strong>{publishedCount}</strong></div>
      </div>
      <div className="admin-columns">
        <section className="panel">
          <div className="panel-heading"><span>RESEARCHER REGISTRY</span><span className="status-live">{memberCount} RECORDS</span></div>
          <ul className="admin-list">
            {(profiles ?? []).map((profile) => (
              <li key={profile.id}>
                <span>{profile.codename}<br /><small>{profile.email}</small></span>
                <small>{new Date(profile.created_at).toLocaleDateString("ru-RU")}</small>
              </li>
            ))}
            {memberCount === 0 && <li>Пока нет зарегистрированных исследователей.</li>}
          </ul>
        </section>
        <section className="panel">
          <div className="panel-heading"><span>ARCHIVE CONTENT</span><span className="status-live">{entryCount} RECORDS</span></div>
          <ul className="admin-list">
            {(entries ?? []).map((entry) => (
              <li key={entry.id}><span>{entry.title}<br /><small>/{entry.slug}</small></span><small>{entry.is_published ? "PUBLISHED" : "DRAFT"}</small></li>
            ))}
            {entryCount === 0 && <li>Динамических документов пока нет.</li>}
          </ul>
        </section>
      </div>
      <section className="panel admin-create" style={{ marginTop: 18 }}>
        <div className="panel-heading admin-create-heading"><span>CREATE ARCHIVE ENTRY</span><span className="status-muted">ADMIN ONLY</span></div>
        <form action={createArchiveEntry}>
          <div className="form-field"><label htmlFor="slug">SLUG (латиница, цифры, дефис)</label><input id="slug" name="slug" pattern="[a-z0-9-]+" minLength={3} maxLength={60} required /></div>
          <div className="form-field"><label htmlFor="title">TITLE</label><input id="title" name="title" minLength={3} maxLength={100} required /></div>
          <div className="form-field"><label htmlFor="classification">CLASSIFICATION</label><input id="classification" name="classification" defaultValue="RESTRICTED COPY" maxLength={60} required /></div>
          <div className="form-field"><label htmlFor="body">DOCUMENT BODY</label><textarea id="body" name="body" minLength={20} maxLength={12000} required /></div>
          <label className="consent-row"><input type="checkbox" name="publish" /><span>Опубликовать сразу</span></label>
          <button className="button button-primary" type="submit">СОХРАНИТЬ ДОКУМЕНТ</button>
        </form>
      </section>
      <p className="micro-copy" style={{ marginTop: 18 }}>Админ-доступ проверяется на сервере и в PostgreSQL RLS. <Link href="/privacy">Политика данных</Link>.</p>
    </>
  );
}