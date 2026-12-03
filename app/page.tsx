import Link from "next/link";
import { SignalReceiver } from "@/components/SignalReceiver";
import { CommandTerminal } from "@/components/CommandTerminal";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">UNKNOWN SOURCE / FIRST CONTACT</div>
          <h1>THE SIGNAL<br /><span>IS REAL.</span></h1>
          <p className="hero-copy">Вы нашли узел, которого нет ни в одном каталоге. Архив повреждён, источник передачи неизвестен. Некоторые фрагменты всё ещё доступны. Остальные придётся восстановить.</p>
          <div className="hero-note"><span /> ВЫ НЕ ДОЛЖНЫ БЫЛИ ЭТО НАЙТИ.</div>
        </div>
        <div className="orbit-visual" aria-hidden="true">
          <div className="orbit orbit-two" /><div className="orbit" />
          <div className="orbit-core">73.4 MHz</div>
          <span className="orbit-label">BEACON / NODE-07 / UNKNOWN</span>
        </div>
      </section>
      <div className="section-head">
        <div><div className="section-kicker">LIVE INTERFACE / 01</div><h2>Исследуйте сигнал</h2></div>
        <span className="section-kicker">NO LOGIN REQUIRED</span>
      </div>
      <div className="content-grid"><SignalReceiver /><CommandTerminal /></div>
      <section className="section-head" style={{ marginTop: 46 }}>
        <div><div className="section-kicker">NEXT STEPS / 02</div><h2>Архив не закончен</h2></div>
        <Link className="button button-secondary" href="/archive">ОТКРЫТЬ КАТАЛОГ</Link>
      </section>
      <div className="content-grid">
        <article className="panel promo-panel">
          <div className="section-kicker">PUBLIC RECORDS</div>
          <h3>Фрагменты, которые удалось сохранить</h3>
          <p className="micro-copy">Три документа прошли первичное восстановление. Часть метаданных отсутствует.</p>
          <Link className="button button-secondary" href="/archive">ПРОСМОТРЕТЬ</Link>
        </article>
        <article className="panel promo-panel">
          <div className="section-kicker">RESEARCHER ACCESS</div>
          <h3>Оставьте позывной</h3>
          <p className="micro-copy">Регистрация добровольная. Участники получают уведомления о новых материалах и испытаниях.</p>
          <Link className="button button-primary" href="/join">ПОЛУЧИТЬ ДОСТУП</Link>
        </article>
      </div>
    </>
  );
}