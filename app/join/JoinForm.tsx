"use client";

import { useActionState } from "react";
import Link from "next/link";
import { joinArchive, type JoinState } from "./actions";

const initialState: JoinState = { status: "idle", message: "" };

export function JoinForm() {
  const [state, formAction, pending] = useActionState(joinArchive, initialState);
  return (
    <form className="panel form-panel" action={formAction}>
      <div className="panel-heading"><span>RESEARCHER REGISTRATION</span><span className="status-live">VOLUNTARY</span></div>
      <p>Оставьте позывной и email. После подтверждения адреса вы сможете получать новые документы и приглашения к расследованиям.</p>
      <div className="form-field">
        <label htmlFor="codename">ПОЗЫВНОЙ</label>
        <input id="codename" name="codename" minLength={2} maxLength={24} pattern="[A-Za-z0-9_-]+" placeholder="например, NIGHT-73" required />
      </div>
      <div className="form-field">
        <label htmlFor="email">EMAIL</label>
        <input id="email" name="email" type="email" maxLength={254} placeholder="you@example.com" autoComplete="email" required />
      </div>
      <label className="consent-row">
        <input name="consent" type="checkbox" required />
        <span>Я ознакомился с <Link href="/privacy">политикой конфиденциальности</Link> и согласен на создание аккаунта и хранение email и позывного для доступа к архиву.</span>
      </label>
      {state.message && <p className={state.status === "success" ? "form-success" : "form-error-block"} role="status">{state.message}</p>}
      <button className="button button-primary" type="submit" disabled={pending}>{pending ? "ОТПРАВКА..." : "ОТПРАВИТЬ ЗАПРОС"}</button>
      <p className="micro-copy">Пароль не нужен. Вход подтверждается одноразовой ссылкой из письма.</p>
    </form>
  );
}