import type { Metadata } from "next";
import { archiveDocuments } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Открытый архив" };
export const dynamic = "force-dynamic";

export default async function ArchivePage() {
  let documents: Array<{ id: string; title: string; classification: string; date: string; excerpt: string }> = archiveDocuments.map((document) => ({
    ...document
  }));

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("archive_entries")
      .select("id,slug,title,classification,body,created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(100);

    if (data?.length) {
      documents = data.map((entry) => ({
        id: entry.slug,
        title: entry.title,
        classification: entry.classification,
        date: new Date(entry.created_at).toISOString().slice(0, 10),
        excerpt: entry.body.length > 180 ? entry.body.slice(0, 177) + "..." : entry.body
      }));
    }
  } catch {
    // The public archive uses local seed documents until Supabase is connected.
  }

  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">CATALOG / PUBLIC LAYER</div>
        <h1 className="page-title">Открытый архив</h1>
        <p>Доступные записи, восстановленные из повреждённых копий. Даты и детали внутри документов являются частью вымышленного сюжета.</p>
      </div>
      <div className="document-list">
        {documents.map((document) => (
          <article className="document-card" key={document.id}>
            <div className="document-id">{document.id}</div>
            <div>
              <div className="document-meta">{document.date} / {document.classification}</div>
              <h2>{document.title}</h2>
              <p>{document.excerpt}</p>
            </div>
            <span className="classification">AVAILABLE</span>
          </article>
        ))}
      </div>
      <div className="archive-side-note">ПРИМЕЧАНИЕ АРХИВАРИУСА: не все записи относятся к одной временной линии. Не делайте выводов по одному фрагменту.</div>
    </>
  );
}