import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel form-panel">
      <div className="eyebrow">404 / RECORD NOT FOUND</div>
      <h1 className="page-title">Фрагмент отсутствует.</h1>
      <p>Запрошенный адрес не найден в доступной копии архива.</p>
      <Link className="button button-primary" href="/">ВЕРНУТЬСЯ К СИГНАЛУ</Link>
    </section>
  );
}