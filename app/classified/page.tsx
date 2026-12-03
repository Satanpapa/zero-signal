import type { Metadata } from "next";
import { ClassifiedGate } from "@/components/ClassifiedGate";

export const metadata: Metadata = { title: "ARC-073 — Защищённый фрагмент" };

export default function ClassifiedPage() {
  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">RESTRICTED COPY / ARC-073</div>
        <h1 className="page-title">Повреждённый документ</h1>
        <p>Эта сюжетная загадка предназначена для исследования. Код — игровой элемент, а не защита реальных данных.</p>
      </div>
      <ClassifiedGate />
    </>
  );
}