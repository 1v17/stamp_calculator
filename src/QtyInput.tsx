import { useState } from "react";
import s from "./StampCalculator.module.css";

interface QtyInputProps {
  count: number;
  onCommit: (count: number) => void;
}

export function QtyInput({ count, onCommit }: QtyInputProps) {
  // Raw text while editing, so the field can be temporarily empty; null when not editing.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <input
      type="number" value={draft ?? String(count)} min={1}
      onChange={e => {
        const raw = e.target.value;
        setDraft(raw);
        if (raw !== "") onCommit(Math.trunc(Number(raw)));
      }}
      onBlur={() => setDraft(null)}
      className={s.qtyInput}
    />
  );
}
