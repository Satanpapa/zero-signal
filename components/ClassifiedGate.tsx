"use client";

import { FormEvent, useState } from "react";

export function ClassifiedGate() {
  const [code, setCode] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (code.trim().toUpperCase() === "ORPHEUS") {
      setOpen(true);
      setError("");
    } else {
      setError("КОД НЕ ПРИНЯТ. ПРОВЕРЬТЕ ПЕРВЫЙ ИМПУЛЬС.");
    }
  }

  if (open) {
    return (
      <article className="classified-document">
        <div className="stamp">RECOVERED COPY / ARC-073</div>
        <h2>НУЛЕВАЯ ОТМЕТКА</h2>
        <p className="document-meta">RECOVERED: 03 JUL 2011 · SOURCE: UNKNOWN</p>
        <p>Если вы читаете эту запись, значит, сигнал снова найден. Не пытайтесь определить его источник по направлению. Передача приходит не из точки пространства, а из промежутка между двумя отметками времени.</p>
        <p>В журнале оставлена единственная инструкция:</p>
        <blockquote>«Не ищите передатчик. Найдите тех, кто услышал его до вас».</blockquote>
        <p className="micro-copy">Следующий фрагмент будет опубликован в архиве позже.</p>
      </article>
    );
  }

  return (
    <form className="panel code-gate" onSubmit={submit}>
      <div className="panel-heading"><span>ENCRYPTED FRAGMENT</span><span className="status-muted">LEVEL 02</span></div>
      <p>Документ повреждён. Для восстановления требуется кодовая фраза, полученная из радиопередачи.</p>
      <label className="field-label" htmlFor="archive-code">КОДОВАЯ ФРАЗА</label>
      <input id="archive-code" className="text-input" value={code} onChange={(event) => setCode(event.target.value)} autoComplete="off" />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit">РАСШИФРОВАТЬ</button>
    </form>
  );
}