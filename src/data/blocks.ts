/**
 * Rich content blocks for long-form case-study sections.
 * Inline text supports `code`, **bold** and [links](https://…).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang: "json" | "tsx"; code: string; caption?: string }
  | { type: "callout"; text: string }
  | { type: "diagram"; id: "google-jobs-flow" | "mfe-architecture" };
