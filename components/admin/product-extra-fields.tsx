'use client';

import React, { useState } from 'react';
import { Plus, Sparkles, Trash2, X } from 'lucide-react';
import { KONGSBERG_MODULE_PRESETS, KongsbergModulePreset } from '@/lib/kongsberg-presets';

export interface ProductFaqItem {
  question: string;
  answer: string;
}

interface KongsbergPresetBarProps {
  onApplyPreset: (preset: KongsbergModulePreset) => void;
}

export function KongsbergPresetBar({ onApplyPreset }: KongsbergPresetBarProps) {
  const [selectedId, setSelectedId] = useState<string>(KONGSBERG_MODULE_PRESETS[0]?.id || '');

  const activePreset = KONGSBERG_MODULE_PRESETS.find((p) => p.id === selectedId);

  return (
    <div className="p-6 border border-accent/30 bg-accent/5 space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            <Sparkles className="w-3.5 h-3.5" />
            SEO Kit Quick-Fill · Kongsberg Module Presets
          </span>
          <p className="text-xs text-muted-foreground mt-1">
            Pre-fills verified SEO metadata, MPN, alternate part numbers, and FAQs. Compare against the physical nameplate and upload real photos before publishing.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <select
            aria-label="Select Kongsberg module preset"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3 py-2.5 bg-white border border-border text-xs font-bold text-primary outline-none focus:border-accent"
          >
            {KONGSBERG_MODULE_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.modelNumber} ({preset.partNumber}) — {preset.productTitle.replace(/^Kongsberg\s+/i, '')}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={!activePreset}
            onClick={() => activePreset && onApplyPreset(activePreset)}
            className="px-4 py-2.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors disabled:opacity-50"
          >
            Apply Preset
          </button>
        </div>
      </div>
    </div>
  );
}

interface ProductExtraFieldsProps {
  mpn: string;
  summary: string;
  alternatePartNumbers: string[];
  faq: ProductFaqItem[];
  onChangeField: (field: 'mpn' | 'summary', value: string) => void;
  onAlternatePartNumbersChange: (values: string[]) => void;
  onFaqChange: (items: ProductFaqItem[]) => void;
}

export function ProductExtraFields({
  mpn,
  summary,
  alternatePartNumbers,
  faq,
  onChangeField,
  onAlternatePartNumbersChange,
  onFaqChange,
}: ProductExtraFieldsProps) {
  const [altInput, setAltInput] = useState('');

  const addAltNumbers = (raw: string) => {
    const incoming = raw
      .split(/[\n,;]+/)
      .map((item) => item.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;

    const merged = [...alternatePartNumbers];
    const seen = new Set(merged.map((v) => v.toLowerCase()));
    for (const token of incoming) {
      if (!seen.has(token.toLowerCase())) {
        seen.add(token.toLowerCase());
        merged.push(token);
      }
    }
    onAlternatePartNumbersChange(merged);
    setAltInput('');
  };

  const removeAltNumber = (index: number) => {
    onAlternatePartNumbersChange(alternatePartNumbers.filter((_, idx) => idx !== index));
  };

  const addFaq = () => {
    onFaqChange([...faq, { question: '', answer: '' }]);
  };

  const updateFaq = (index: number, key: 'question' | 'answer', value: string) => {
    onFaqChange(faq.map((item, idx) => (idx === index ? { ...item, [key]: value } : item)));
  };

  const removeFaq = (index: number) => {
    onFaqChange(faq.filter((_, idx) => idx !== index));
  };

  return (
    <div className="bg-white border border-border p-8 space-y-8">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent block mb-1">
          Part Number Matching &amp; Structured FAQs
        </span>
        <h3 className="text-lg font-bold text-primary uppercase tracking-wider">
          MPN, Summary, Alternate Part Numbers &amp; FAQs
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
            Manufacturer Part # (MPN)
          </label>
          <input
            type="text"
            value={mpn}
            onChange={(e) => onChangeField('mpn', e.target.value)}
            placeholder="e.g. 330924 (printed on unit nameplate)"
            className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
          />
          <p className="text-[11px] text-muted-foreground">
            Used directly in Google Product Schema (`mpn`) and exact part-number search.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
            Alternate / Cross-Reference Part Numbers
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={altInput}
              onChange={(e) => setAltInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ',') {
                  e.preventDefault();
                  addAltNumbers(altInput);
                }
              }}
              placeholder="e.g. RCU-502, RCU 502, 330924"
              className="flex-1 px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
            />
            <button
              type="button"
              onClick={() => addAltNumbers(altInput)}
              className="px-4 py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors shrink-0"
            >
              Add
            </button>
          </div>
          {alternatePartNumbers.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {alternatePartNumbers.map((alt, idx) => (
                <span
                  key={`${alt}-${idx}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-muted/40 border border-border text-[11px] font-mono text-primary"
                >
                  {alt}
                  <button
                    type="button"
                    aria-label={`Remove alternate part number ${alt}`}
                    onClick={() => removeAltNumber(idx)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
          Concise Summary (1-Sentence Catalog Highlight)
        </label>
        <textarea
          rows={2}
          value={summary}
          onChange={(e) => onChangeField('summary', e.target.value)}
          placeholder="Short 1-sentence factual summary shown under the product title and in stock listings."
          className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs resize-none"
        />
      </div>

      <div className="space-y-4 pt-2 border-t border-border/60">
        <div className="flex items-center justify-between gap-4">
          <div>
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
              Custom Product FAQs ({faq.length})
            </label>
            <p className="text-[11px] text-muted-foreground">
              Optional: when added, these replace generic category FAQs on the live product page and FAQPage JSON-LD.
            </p>
          </div>
          <button
            type="button"
            onClick={addFaq}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-muted/30 border border-border text-[10px] font-bold uppercase tracking-widest text-primary hover:border-accent hover:text-accent transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add FAQ
          </button>
        </div>

        {faq.length === 0 ? (
          <p className="text-xs text-muted-foreground italic bg-muted/10 border border-dashed border-border p-4">
            No custom FAQs added yet — default category FAQs will be shown automatically.
          </p>
        ) : (
          <div className="space-y-4">
            {faq.map((item, idx) => (
              <div key={idx} className="p-4 border border-border bg-muted/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    FAQ #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFaq(idx)}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-destructive hover:underline"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
                <input
                  type="text"
                  value={item.question}
                  onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                  placeholder="Question (e.g. Is RCU502 the same as RCU502i?)"
                  className="w-full px-3 py-2.5 bg-white border border-border focus:border-accent outline-none text-xs font-medium"
                />
                <textarea
                  rows={2}
                  value={item.answer}
                  onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                  placeholder="Factual answer (confirm compatibility, voltage, or inspection policy)"
                  className="w-full px-3 py-2.5 bg-white border border-border focus:border-accent outline-none text-xs resize-none"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
