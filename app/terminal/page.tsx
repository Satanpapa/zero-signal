import type { Metadata } from "next";
import { CommandTerminal } from "@/components/CommandTerminal";

export const metadata: Metadata = { title: "Удалённый терминал" };

export default function TerminalPage() {
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">REMOTE SHELL / NODE-07</div>
        <h1 className="page-title">Терминал</h1>
        <p>Публичный интерфейс узла. Команды работают локально в браузере и не выполняются на настоящем сервере.</p>
      </div>
      <div style={{ maxWidth: 760 }}><CommandTerminal /></div>
    </>
  );
}