"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang as Language } from "@/lib/experience/content";
import { demoCopy } from "./copy";
import "./mural-demo.css";
import PromptComposer from "./PromptComposer";

// Each transition follows a visitor action. No playback clock, render loop or
// generation request runs while the demonstration (or the browser) is idle.
export default function MuralDemo({
  language,
  onExplore,
}: {
  language: Language;
  onExplore: () => void;
}) {
  const [phase, setPhase] = useState(0);
  const [choice, setChoice] = useState(2);
  const panelTitle = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);
  const t = demoCopy[language];
  const step = [0, 1, 2, 2, 3, 3][phase];
  function go(next: number) {
    hasInteracted.current = true;
    setPhase(next);
  }
  useEffect(() => {
    if (!hasInteracted.current) return;
    // The options precede the instructions in DOM order. Focus their first
    // button so keyboard visitors can compare all four without going backwards.
    const target =
      phase === 2
        ? canvas.current?.querySelector<HTMLButtonElement>(".demo-option")
        : phase === 1
          ? canvas.current?.querySelector<HTMLTextAreaElement>("#mural-prompt")
          : panelTitle.current;
    target?.focus({ preventScroll: true });
    if (phase >= 1 && window.matchMedia("(max-width: 767px)").matches) {
      canvas.current?.scrollIntoView({ block: "start" });
    }
  }, [phase]);
  function restart() {
    setChoice(2);
    go(0);
  }
  return (
    <section className="mural-demo" id="atelier" aria-labelledby="demo-heading">
      <header className="demo-heading">
        <div>
          <p className="eyebrow">{t.label}</p>
          <h3 id="demo-heading">{t.title}</h3>
        </div>
        <p className="small-copy">{t.intro}</p>
      </header>
      <div className="demo-workspace">
        <div className="demo-toolbar">
          <span className="demo-wordmark">fresques.</span>
          <span className="eyebrow">
            {phase === 5 ? t.finalStage : t.stage}
          </span>
          <button onClick={restart} className="demo-restart">
            <span aria-hidden>↺</span>
            <span>{t.replay}</span>
          </button>
        </div>
        <div className="demo-layout">
          <div ref={canvas} className={`demo-canvas phase-${phase}`}>
            <span className="demo-coordinate" aria-hidden>
              OBV / 001
            </span>
            <div className="demo-world">
              <img
                className="demo-full"
                src="/media/fresques/mural.webp"
                alt={phase === 5 ? t.full : ""}
                width="1265"
                height="1010"
                loading="lazy"
              />
              <img
                className="demo-seed"
                src="/media/fresques/seed.webp"
                alt={phase < 5 ? t.source : ""}
                width="434"
                height="215"
                loading="lazy"
              />
              {phase === 0 ? (
                <button
                  className="demo-zone"
                  onClick={() => go(1)}
                  aria-label={t.region}
                >
                  <span className="demo-zone-plus" aria-hidden>
                    +
                  </span>
                  <span className="demo-corner top-left" />
                  <span className="demo-corner bottom-right" />
                </button>
              ) : phase === 1 ? (
                <div className="demo-zone is-selected" aria-hidden>
                  <span>01</span>
                </div>
              ) : null}
              {phase >= 4 && (
                <img
                  className="demo-contribution"
                  src={`/media/fresques/option-${choice + 1}.webp`}
                  alt={t.contribution}
                  width="207"
                  height="207"
                />
              )}
            </div>
            {phase === 1 && (
              <PromptComposer
                language={language}
                value={t.prompt}
                onSubmit={() => go(2)}
              />
            )}
            {phase === 2 && (
              <div className="demo-options" aria-label={t.titles[2]}>
                {t.variants.map((label, i) => (
                  <button
                    key={i}
                    className="demo-option"
                    onClick={() => {
                      setChoice(i);
                      go(3);
                    }}
                    aria-label={`${t.choose} : ${label}`}
                  >
                    <img
                      src={`/media/fresques/option-${i + 1}.webp`}
                      alt=""
                      width="207"
                      height="207"
                    />
                    <span>
                      <span className="demo-option-number">0{i + 1}</span>
                      {label}
                      <span aria-hidden>↗</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
            {phase === 3 && (
              <figure className="demo-preview">
                <img
                  src={`/media/fresques/option-${choice + 1}.webp`}
                  alt={t.variants[choice]}
                  width="207"
                  height="207"
                />
                <figcaption className="eyebrow">
                  0{choice + 1} / {t.variants[choice]}
                </figcaption>
              </figure>
            )}
            {phase === 4 && (
              <span className="demo-added">
                <span aria-hidden>↗</span> {t.contribution}
              </span>
            )}
          </div>
          <aside className="demo-panel">
            <div className="demo-step-label eyebrow">
              0{step + 1} / {t.steps[step]}
            </div>
            <h4
              ref={panelTitle}
              tabIndex={-1}
              aria-live="polite"
              aria-atomic="true"
            >
              {t.titles[phase]}
            </h4>
            <p className="demo-description">{t.descriptions[phase]}</p>
            {phase === 2 && (
              <p className="demo-selection-note">
                <span aria-hidden>↙</span>
                {t.choose}
              </p>
            )}
            {phase === 3 && (
              <div className="demo-chosen eyebrow">
                {t.selected} / 0{choice + 1}
              </div>
            )}
            <div className="demo-actions">
              {phase !== 1 && phase !== 2 && (
                <button
                  className="demo-primary"
                  onClick={() => (phase === 5 ? onExplore() : go(phase + 1))}
                >
                  {t.actions[phase]}
                  <span aria-hidden>↗</span>
                </button>
              )}
              {phase > 0 && (
                <button className="demo-back" onClick={() => go(phase - 1)}>
                  <span aria-hidden>←</span>
                  {phase === 3 ? t.change : t.back}
                </button>
              )}
            </div>
          </aside>
        </div>
        <ol className="demo-progress" aria-label={t.progress}>
          {t.steps.map((label, i) => (
            <li
              key={label}
              aria-current={step === i ? "step" : undefined}
              className={step > i ? "is-done" : ""}
            >
              <span>0{i + 1}</span>
              {label}
              <span aria-hidden>{step > i ? "✓" : ""}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="demo-footnote">{t.note}</p>
    </section>
  );
}
