import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Columns2, Maximize2, Minimize2, X } from 'lucide-react';
import { Letter, LETTERS } from '../types';

export interface ViewOption {
  id: string;
  label: string;
  file: string;
}

export interface BlindDesign {
  letter: Letter;
  views: Record<string, string>;
}

interface LightboxModalProps {
  testTitle: string;
  designs: BlindDesign[];
  views: ViewOption[];
  initialLetter: Letter;
  initialView: string;
  compareLetter: Letter | null;
  revealLabel?: (letter: Letter) => string | null;
  onClose: () => void;
}

export function LightboxModal({
  testTitle,
  designs,
  views,
  initialLetter,
  initialView,
  compareLetter,
  revealLabel,
  onClose,
}: LightboxModalProps) {
  const [letter, setLetter] = useState<Letter>(initialLetter);
  const [rightLetter, setRightLetter] = useState<Letter | null>(compareLetter);
  const [viewId, setViewId] = useState<string>(initialView);
  const [fitMode, setFitMode] = useState<'fit' | 'scroll'>('scroll');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!rightLetter && e.key === 'ArrowRight') {
        setLetter((cur) => LETTERS[(LETTERS.indexOf(cur) + 1) % LETTERS.length]);
      }
      if (!rightLetter && e.key === 'ArrowLeft') {
        setLetter((cur) => LETTERS[(LETTERS.indexOf(cur) + LETTERS.length - 1) % LETTERS.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, rightLetter]);

  const getImg = (L: Letter) => {
    const d = designs.find((x) => x.letter === L);
    return d?.views[viewId] ?? Object.values(d?.views ?? {})[0] ?? '';
  };

  const toggleCompare = () => {
    if (rightLetter) {
      setRightLetter(null);
    } else {
      const next = LETTERS[(LETTERS.indexOf(letter) + 1) % LETTERS.length];
      setRightLetter(next);
    }
  };

  return (
    <div className="lb-backdrop" role="dialog" aria-modal="true" aria-label={`Inspect ${testTitle}`}>
      <div className="lb-bar">
        <div className="lb-left">
          <span className="lb-title">{testTitle}</span>
          <div className="lb-pills">
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                className={`lb-pill ${viewId === v.id ? 'active' : ''}`}
                onClick={() => setViewId(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <div className="lb-right">
          <button
            type="button"
            className={`lb-btn ${rightLetter ? 'active' : ''}`}
            onClick={toggleCompare}
            title="Compare two designs side by side"
          >
            <Columns2 size={15} />
            <span>{rightLetter ? 'Single view' : 'Compare 2'}</span>
          </button>
          <button
            type="button"
            className="lb-btn"
            onClick={() => setFitMode((m) => (m === 'fit' ? 'scroll' : 'fit'))}
          >
            {fitMode === 'fit' ? <Maximize2 size={15} /> : <Minimize2 size={15} />}
            <span>{fitMode === 'fit' ? 'Full scroll' : 'Fit screen'}</span>
          </button>
          <button type="button" className="lb-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="lb-selector-row">
        <div className="lb-picker">
          <span className="lb-picker-lbl">{rightLetter ? 'Left:' : 'Design:'}</span>
          {LETTERS.map((L) => (
            <button
              key={L}
              type="button"
              className={`lb-letter ${letter === L ? 'active' : ''}`}
              onClick={() => setLetter(L)}
            >
              {L}
              {revealLabel?.(L) ? <small>{revealLabel(L)}</small> : null}
            </button>
          ))}
        </div>
        {rightLetter && (
          <div className="lb-picker">
            <span className="lb-picker-lbl">Right:</span>
            {LETTERS.map((L) => (
              <button
                key={L}
                type="button"
                className={`lb-letter ${rightLetter === L ? 'active' : ''}`}
                onClick={() => setRightLetter(L)}
              >
                {L}
                {revealLabel?.(L) ? <small>{revealLabel(L)}</small> : null}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`lb-stage ${rightLetter ? 'split' : 'single'} ${fitMode}`}>
        {!rightLetter && (
          <button
            type="button"
            className="lb-arrow left"
            onClick={() =>
              setLetter((cur) => LETTERS[(LETTERS.indexOf(cur) + LETTERS.length - 1) % LETTERS.length])
            }
            aria-label="Previous design"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <div className="lb-pane">
          <div className="lb-pane-hdr">
            <strong>Design {letter}</strong>
            {revealLabel?.(letter) && <span className="lb-reveal-tag">{revealLabel(letter)}</span>}
          </div>
          <div className={`lb-img-wrap ${fitMode}`}>
            <img src={getImg(letter)} alt={`Design ${letter}`} />
          </div>
        </div>

        {rightLetter && (
          <div className="lb-pane">
            <div className="lb-pane-hdr">
              <strong>Design {rightLetter}</strong>
              {revealLabel?.(rightLetter) && (
                <span className="lb-reveal-tag">{revealLabel(rightLetter)}</span>
              )}
            </div>
            <div className={`lb-img-wrap ${fitMode}`}>
              <img src={getImg(rightLetter)} alt={`Design ${rightLetter}`} />
            </div>
          </div>
        )}

        {!rightLetter && (
          <button
            type="button"
            className="lb-arrow right"
            onClick={() => setLetter((cur) => LETTERS[(LETTERS.indexOf(cur) + 1) % LETTERS.length])}
            aria-label="Next design"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>
    </div>
  );
}
