import type { Lang as Language } from "@/lib/experience/content";
import { demoCopy } from "./copy";

export default function PromptComposer({
  language,
  value,
  onSubmit,
}: {
  language: Language;
  value: string;
  onSubmit: () => void;
}) {
  const t = demoCopy[language];
  return (
    <form
      className="prompt-composer"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) onSubmit();
      }}
    >
      <div className="prompt-composer-top">
        <span className="eyebrow">{t.promptZone}</span>
        <span className="prompt-demo-badge">{t.demoBadge}</span>
      </div>
      <label htmlFor="mural-prompt">{t.promptLabel}</label>
      <textarea
        id="mural-prompt"
        name="prompt"
        value={value}
        readOnly
        rows={2}
        aria-describedby="prompt-demo-note"
      />
      <div className="prompt-composer-actions">
        <button type="submit" disabled={!value.trim()}>
          {t.promptSubmit}
          <span aria-hidden>↗</span>
        </button>
      </div>
      <p id="prompt-demo-note">{t.promptNote}</p>
    </form>
  );
}
