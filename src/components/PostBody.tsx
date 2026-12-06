import { Fragment } from "react";
import type { Block } from "@/data/posts";
import FestArchitecture from "./diagrams/FestArchitecture";

const diagrams = { "fest-architecture": FestArchitecture };

/** Renders `backtick` spans as inline code. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code key={i}>{part.slice(1, -1)}</code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "list":
            return (
              <ul key={i}>
                {b.items.map((item) => (
                  <li key={item}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <figure key={i} className="code-block">
                {b.caption && <figcaption>{b.caption}</figcaption>}
                <pre tabIndex={0} aria-label={b.caption ?? `${b.lang} code`}>
                  <code data-lang={b.lang}>{b.code}</code>
                </pre>
              </figure>
            );
          case "callout":
            return (
              <p key={i} className="callout">
                <Inline text={b.text} />
              </p>
            );
          case "diagram": {
            const Diagram = diagrams[b.name];
            return <Diagram key={i} />;
          }
        }
      })}
    </div>
  );
}
