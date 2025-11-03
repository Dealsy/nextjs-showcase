import { codeToHtml } from "shiki";
import { CopyButton } from "./copy-button";

type CodeBlockProps = {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  highlightedLines?: number[];
  fileName?: string;
};

export default async function CodeBlock({
  code,
  language = "typescript",
  showLineNumbers = false,
  highlightedLines = [],
  fileName,
}: CodeBlockProps) {
  "use cache";
  const html = await codeToHtml(code, {
    lang: language,
    theme: "night-owl",
    transformers: [
      {
        name: "line-numbers",
        code(node) {
          if (showLineNumbers) {
            this.addClassToHast(node, "line-numbers");
          }
        },
        line(node, line) {
          if (highlightedLines.includes(line)) {
            this.addClassToHast(node, "highlighted-line");
          }
        },
      },
    ],
  });

  return (
    <div className="relative group">
      {fileName && (
        <div className="px-4 py-2 text-sm text-muted-foreground border-b bg-muted/50">
          {fileName}
        </div>
      )}
      <div className="relative">
        <div
          className="overflow-x-auto rounded-lg border bg-muted/30 [&_pre]:p-4 [&_pre]:m-0 [&_pre]:overflow-x-auto [&_pre_.line-numbers]:pl-4 [&_pre_.highlighted-line]:bg-muted/50"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: <this is fine>
          dangerouslySetInnerHTML={{ __html: html }}
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton code={code} />
        </div>
      </div>
    </div>
  );
}
