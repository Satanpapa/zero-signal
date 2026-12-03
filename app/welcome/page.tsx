import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Добро пожаловать" };

export default function WelcomePage() {
  return (
    <section className="panel form-panel">
      <div className="eyebrow">IDENTITY VERIFIED</div>
      <h1 className="page-title">Вы в сети.</h1>
      <p>Позывной зарегистрирован. Когда появятся новые материалы, архив сможет отправить вам письмо.</p>
      <Link className="button button-primary" href="/archive">ВЕРНУТЬСЯ В АРХИВ</Link>
    </section>
  );
}