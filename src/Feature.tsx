import { useState } from "react";
import { useSharedPromptDeck } from "@baditaflorin/mesh-common";
import type { MeshConfig, YRoom } from "@baditaflorin/mesh-common";

type Props = { room: YRoom | null; config: MeshConfig };
export function Feature({ room }: Props) {
  const deck = useSharedPromptDeck(room, "conversation-deck");
  const [text, setText] = useState("");
  const add = () => {
    if (deck.add({ id: `${room?.peerId ?? "local"}-${Date.now()}`, text })) setText("");
  };
  return (
    <main className="sheet">
      <header>
        <h1>Prompt deck</h1>
        <p>Questions for a table that has gone quiet. Tap one and every phone shows it.</p>
        {!room && <p className="note">Connecting…</p>}
      </header>
      <div className={deck.current ? "card" : "card empty"} aria-live="polite">
        {deck.current?.text ??
          (deck.prompts.length ? "Tap a question below." : "Write the first question below.")}
      </div>
      <section>
        <label>
          New question
          <input
            value={text}
            maxLength={280}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") add();
            }}
          />
        </label>
        <div className="row">
          <button type="button" className="main" onClick={add} disabled={!room || !text.trim()}>
            Add to the deck
          </button>
        </div>
      </section>
      {deck.prompts.length > 0 && (
        <section>
          <h2>In the deck</h2>
          <ul className="deck">
            {deck.prompts.map((prompt) => (
              <li key={prompt.id}>
                <button
                  type="button"
                  className="pick"
                  aria-pressed={deck.current?.id === prompt.id}
                  onClick={() => deck.select(prompt.id)}
                >
                  {prompt.text}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${prompt.text}`}
                  onClick={() => deck.remove(prompt.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
