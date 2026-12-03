"use client";

import { useState } from "react";

export function SignalReceiver() {
  const [frequency, setFrequency] = useState(700);
  const [locked, setLocked] = useState(false);
  const value = (frequency / 10).toFixed(1);
  const isTarget = Math.abs(frequency - 734) <= 1;

  function tune(nextValue: number) {
    setFrequency(nextValue);
    setLocked(false);
  }

  function lockSignal() {
    setLocked(isTarget);
  }

  return (
    <section className="panel receiver-panel">
      <div className="panel-heading">
        <span>RX / SHORTWAVE RECEIVER</span>
        <span className={locked ? "status-live" : "status-muted"}>{locked ? "SIGNAL LOCKED" : "SEARCHING"}</span>
      </div>
      <div className="receiver-display">
        <div className="receiver-frequency">
          <span>{value}</span><small> MHz</small>
        </div>
        <div className="waveform" aria-hidden="true">
          {Array.from({ length: 44 }, (_, index) => (
            <i key={index} style={{ height: (10 + ((index * 17 + frequency) % 36)) + "px" }} />
          ))}
        </div>
        <div className="receiver-scale"><span>70.0</span><span>73.4</span><span>100.0 MHz</span></div>
      </div>
      <label className="range-label" htmlFor="frequency">TUNING CONTROL</label>
      <input
        id="frequency"
        className="frequency-range"
        type="range"
        min="700"
        max="1000"
        step="1"
        value={frequency}
        onChange={(event) => tune(Number(event.target.value))}
      />
      <div className="receiver-actions">
        <button className="button button-primary" type="button" onClick={lockSignal}>ЗАФИКСИРОВАТЬ СИГНАЛ</button>
        <span className="micro-copy">TARGET BAND: 73.4 MHz</span>
      </div>
      {locked ? (
        <div className="signal-result" role="status">
          <strong>ВХОДЯЩИЙ СИГНАЛ ОБНАРУЖЕН</strong>
          <p>Фраза для терминала: <code>ORPHEUS</code></p>
          <p className="micro-copy">Неизвестная станция повторяет один и тот же пакет.</p>
        </div>
      ) : (
        <p className="micro-copy receiver-hint">Попробуйте найти устойчивую несущую. Допуск настройки: ±0.1 MHz.</p>
      )}
    </section>
  );
}