import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let orderedItems: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushLists = (keyPrefix: string) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-ul`}>
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
    if (orderedItems.length > 0) {
      elements.push(
        <ol key={`${keyPrefix}-ol`}>
          {orderedItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ol>
      );
      orderedItems = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trimEnd();

    if (line.trim().startsWith('```')) {
      flushLists(`code-${idx}`);
      if (inCodeBlock) {
        elements.push(
          <pre key={`pre-${idx}`}>
            <code>{codeLines.join('\n')}</code>
          </pre>
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(rawLine);
      return;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      flushLists(`empty-${idx}`);
      return;
    }

    if (trimmed.startsWith('### ')) {
      flushLists(`h3-${idx}`);
      elements.push(<h3 key={`h3-${idx}`}>{renderInline(trimmed.slice(4))}</h3>);
      return;
    }
    if (trimmed.startsWith('## ')) {
      flushLists(`h2-${idx}`);
      elements.push(<h2 key={`h2-${idx}`}>{renderInline(trimmed.slice(3))}</h2>);
      return;
    }
    if (trimmed.startsWith('# ')) {
      flushLists(`h1-${idx}`);
      elements.push(<h1 key={`h1-${idx}`}>{renderInline(trimmed.slice(2))}</h1>);
      return;
    }

    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      if (orderedItems.length > 0) flushLists(`switch-${idx}`);
      listItems.push(bulletMatch[1]);
      return;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (orderedMatch) {
      if (listItems.length > 0) flushLists(`switch2-${idx}`);
      orderedItems.push(orderedMatch[1]);
      return;
    }

    flushLists(`p-${idx}`);
    elements.push(<p key={`p-${idx}`}>{renderInline(trimmed)}</p>);
  });

  flushLists('end');
  if (inCodeBlock && codeLines.length > 0) {
    elements.push(
      <pre key="pre-end">
        <code>{codeLines.join('\n')}</code>
      </pre>
    );
  }

  return <div className="md-content">{elements}</div>;
}
