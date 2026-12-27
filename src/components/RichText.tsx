import React from "react";

interface RichTextProps {
  text: string;
  tone?: "dark" | "light";
  strongClassName?: string;
}

/**
 * RichText: lightweight inline parser converting `**important text**` markers
 * into high-contrast semantic `<strong>` spans without dangerouslySetInnerHTML.
 */
export function RichText({
  text,
  tone = "dark",
  strongClassName,
}: RichTextProps) {
  const defaultStrong =
    tone === "light"
      ? "font-semibold text-[#121215]"
      : "font-semibold text-[#F4F1EA]";

  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className={strongClassName ?? defaultStrong}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
