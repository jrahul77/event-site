export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-zinc-300 leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-display text-xl font-bold text-[#FAFAFA] pt-5 border-t border-white/10 first:border-t-0 first:pt-0"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="font-display text-lg font-semibold text-violet-300">
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul
              key={idx}
              className="list-disc pl-6 space-y-2 text-sm sm:text-base marker:text-fuchsia-400 text-zinc-300"
            >
              {lines.map((l, i) => (
                <li key={i}>{l.trim().replace(/^-\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base text-zinc-300 whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
