import { useState, useRef } from 'react';
import { X, Upload, FileText } from 'lucide-react';
import { parseCSV, type ParsedRow } from '@/lib/csv';

interface ImportModalProps {
  onClose: () => void;
  onImport: (rows: ParsedRow[]) => Promise<void>;
}

export function ImportModal({ onClose, onImport }: ImportModalProps) {
  const [text, setText] = useState('');
  const [parsed, setParsed] = useState<{ rows: ParsedRow[]; errors: string[] } | null>(null);
  const [fileName, setFileName] = useState('');
  const [importing, setImporting] = useState(false);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleParse(input: string) {
    setText(input);
    setParsed(input.trim() ? parseCSV(input) : null);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      handleParse(content);
    };
    reader.readAsText(file);
  }

  async function handleImport() {
    if (!parsed || parsed.rows.length === 0) return;
    setImporting(true);
    try {
      await onImport(parsed.rows);
      setDone(true);
      setTimeout(onClose, 1200);
    } catch {
      setImporting(false);
    }
  }

  const sample = `date,type,distance,unit
2024-01-15,run,5.0,km
2024-01-17,row,3.0,km
2024-01-20,run,3.1,mi`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 scanlines">
      <div className="w-full max-w-sm glass-panel p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-[13px] text-arcade-orange text-glow-orange">IMPORT DATA</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-arcade-dim hover:text-arcade-red"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        {done ? (
          <p className="text-center text-[11px] text-arcade-orange text-glow-orange animate-blink py-8">
            IMPORT COMPLETE!
          </p>
        ) : (
          <>
            <p className="text-[10px] text-arcade-orange mb-3 leading-relaxed">
              CSV FORMAT: DATE, TYPE, DISTANCE, UNIT
              <br />
              TYPE = RUN, ROW, OR HIIT
              <br />
              UNIT = KM OR MI (HIIT AUTO 3KM)
            </p>

            <input
              ref={fileRef}
              type="file"
              accept=".csv,.txt"
              onChange={handleFile}
              className="hidden"
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full py-4 text-[10px] bg-arcade-orange text-arcade-black border border-arcade-dim active:translate-y-[2px] flex items-center justify-center gap-2 mb-3"
            >
              <Upload size={14} strokeWidth={3} />
              {fileName || 'CHOOSE CSV FILE'}
            </button>

            <div className="mb-3">
              <p className="text-[9px] text-arcade-orange mb-2">
                OR PASTE CSV BELOW
              </p>
              <textarea
                value={text}
                onChange={(e) => handleParse(e.target.value)}
                placeholder={sample}
                rows={5}
                className="w-full bg-arcade-black text-arcade-orange text-glow-orange text-[10px] px-3 py-2 border border-arcade-dim focus:border-arcade-orange outline-none resize-none"
              />
            </div>

            {fileName && (
              <div className="flex items-center gap-2 mb-3 text-[9px] text-arcade-orange">
                <FileText size={12} />
                {fileName}
              </div>
            )}

            {parsed && (
              <div className="mb-3">
                <p className="text-[9px] text-arcade-orange mb-1">
                  {parsed.rows.length} ROWS READY
                </p>
                {parsed.errors.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {parsed.errors.slice(0, 5).map((err, i) => (
                      <p key={i} className="text-[9px] text-arcade-red">
                        {err}
                      </p>
                    ))}
                    {parsed.errors.length > 5 && (
                      <p className="text-[9px] text-arcade-red">
                        +{parsed.errors.length - 5} MORE ERRORS
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            <button
              onClick={handleImport}
              disabled={!parsed || parsed.rows.length === 0 || importing}
              className="w-full py-4 text-[11px] bg-arcade-orange text-arcade-black border border-arcade-dim active:translate-y-[2px] disabled:opacity-50"
            >
              {importing ? 'IMPORTING...' : `IMPORT ${parsed?.rows.length || 0} ROWS`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
