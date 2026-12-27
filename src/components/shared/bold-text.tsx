import React from "react";

/** Strips **bold** and `code` markers for plain-text metadata and aria attributes. */
export function stripBold(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
}

interface BoldTextProps {
  text: string;
  strongClassName?: string;
  codeClassName?: string;
}

function renderInlineCode(text: string, codeClassName: string) {
  return text.split(/(`[^`]+`)/g).map((segment, idx) => {
    if (segment.startsWith("`") && segment.endsWith("`") && segment.length > 2) {
      return (
        <code key={idx} className={codeClassName}>
          {segment.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{segment}</React.Fragment>;
  });
}

/** Renders inline **bold** and `code` segments safely as React elements without innerHTML. */
export function BoldText({
  text,
  strongClassName = "font-bold text-current",
  codeClassName = "font-mono text-[0.9em] px-1 py-0.5 rounded bg-current/10",
}: BoldTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className={strongClassName}>
              {renderInlineCode(part.slice(2, -2), codeClassName)}
            </strong>
          );
        }
        return (
          <React.Fragment key={idx}>
            {renderInlineCode(part, codeClassName)}
          </React.Fragment>
        );
      })}
    </>
  );
}
