"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type Line = { kind: "input" | "reply" | "alert"; text: string };

const welcome: Line[] = [
  { kind: "reply", text: "ZERO SIGNAL / REMOTE TERMINAL v0.2" },
  { kind: "reply", text: "Соединение нестабильно. Введите HELP для списка команд." }
];

export function CommandTerminal() {
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState<Line[]>(welcome);
  const [unlocked, setUnlocked] = useState(false);

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = command.trim();
    if (!value) return;
    const normalized = value.toUpperCase();
    const next: Line[] = [{ kind: "input", text: "> " + value }];

    if (normalized === "HELP") {
      next.push({ kind: "reply", text: "HELP · STATUS · SCAN · DECODE ORPHEUS · ARCHIVE · CLEAR" });
    } else if (normalized === "STATUS") {
      next.push({ kind: "reply", text: "NODE: ONLINE | UPLINK: UNKNOWN | PACKET LOSS: 17%" });
    } else if (normalized === "SCAN") {
      next.push({ kind: "reply", text: "Обнаружены 3 фрагмента. Самый сильный импульс: 73.4 MHz." });
    } else if (normalized === "ARCHIVE") {
      next.push({ kind: "reply", text: "Открытый каталог доступен по адресу /archive." });
    } else if (normalized === "DECODE ORPHEUS") {
      setUnlocked(true);
      next.push({ kind: "alert", text: "КЛЮЧ ПРИНЯТ. ДОКУМЕНТ ARC-073 ДОСТУПЕН." });
    } else if (normalized === "CLEAR") {
      setLines(welcome);
      setCommand("");
      return;
    } else {
      next.push({ kind: "alert", text: "Команда не распознана. Попробуйте HELP." });
    }

    setLines((current) => [...current, ...next].slice(-14));
    setCommand("");
  }

  return (
    <section className="panel terminal-panel">
      <div className="panel-heading">
        <span>REMOTE SHELL / NODE-07</span>
        <span className="status-live">CONNECTED</span>
      </div>
      <div className="terminal-output" aria-live="polite">
        {lines.map((line, index) => (
          <p className={"terminal-line terminal-" + line.kind} key={index}>{line.text}</p>
        ))}
        {unlocked && (
          <div className="terminal-unlock">
            <span>SECURE FRAGMENT DECRYPTED</span>
            <Link className="button button-primary" href="/classified">ОТКРЫТЬ ARC-073</Link>
          </div>
        )}
      </div>
      <form className="terminal-input-row" onSubmit={runCommand}>
        <label htmlFor="terminal-command">SIGNAL@NODE-07:~$</label>
        <input id="terminal-command" autoComplete="off" spellCheck={false} value={command} onChange={(event) => setCommand(event.target.value)} placeholder="Введите команду..." />
        <button type="submit" aria-label="Выполнить команду">↵</button>
      </form>
      <p className="micro-copy">Подсказка: найдите сигнал 73.4 MHz и вернитесь сюда.</p>
    </section>
  );
}