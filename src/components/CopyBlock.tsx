import React, { useId, useRef, useState } from 'react';

interface CopyBlockProps {
  label?: string;
  text: string;
  languageHint?: string;
}

export const CopyBlock: React.FC<CopyBlockProps> = ({ label, text, languageHint }) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [showManualBox, setShowManualBox] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const labelId = useId();

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        setStatus('copied');
        window.setTimeout(() => setStatus('idle'), 2500);
        return;
      }
    } catch {
      // Fall back to manual selection below
    }
    setShowManualBox(true);
    setStatus('fallback');
    window.setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.select();
      }
    }, 30);
  };

  const handleSelectAll = () => {
    setShowManualBox(true);
    window.setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.select();
        try {
          document.execCommand('copy');
          setStatus('copied');
          window.setTimeout(() => setStatus('idle'), 2500);
        } catch {
          setStatus('fallback');
        }
      }
    }, 20);
  };

  return (
    <div className="copy-block" aria-labelledby={label ? labelId : undefined}>
      <div className="copy-block-header">
        <div>
          {label && (
            <span id={labelId} className="copy-block-label">
              {label}
            </span>
          )}
          {languageHint && <span className="copy-block-lang">{languageHint}</span>}
        </div>
        <div className="copy-block-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopy}
            aria-live="polite"
          >
            {status === 'copied' ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              if (showManualBox) {
                setShowManualBox(false);
              } else {
                handleSelectAll();
              }
            }}
          >
            {showManualBox ? 'Hide selectable box' : 'Select manually'}
          </button>
        </div>
      </div>

      {status === 'fallback' && (
        <p className="copy-fallback-note" role="status">
          Automatic clipboard access was blocked by your browser. The text below is selected for manual copy (Cmd+C on macOS / Ctrl+C).
        </p>
      )}

      {showManualBox ? (
        <textarea
          ref={textareaRef}
          className="copy-textarea"
          readOnly
          value={text}
          rows={Math.min(14, Math.max(3, text.split('\n').length + 1))}
          aria-label={label ? `${label} copyable text` : 'Copyable text'}
        />
      ) : (
        <pre className="copy-pre">
          <code>{text}</code>
        </pre>
      )}
    </div>
  );
};
