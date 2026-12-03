import type { Metadata } from "next";
import { JoinForm } from "./JoinForm";

export const metadata: Metadata = { title: "Доступ исследователя" };

export default function JoinPage() {
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">RESEARCHER NETWORK / ENROLLMENT</div>
        <h1 className="page-title">Оставьте позывной</h1>
        <p>Никаких скрытых подписок и фонового сбора данных. Регистрация добровольная. Она нужна для доставки новых фрагментов и доступа к будущим заданиям.</p>
      </div>
      <JoinForm />
    </>
  );
}