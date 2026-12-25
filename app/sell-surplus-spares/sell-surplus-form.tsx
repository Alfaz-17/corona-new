'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send, Upload, X } from 'lucide-react';
import api from '@/lib/api';
import { trackConversion } from '@/lib/analytics';
import { uploadToCloudinary } from '@/lib/utils/cloudinary';

export default function SellSurplusForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    condition: 'Unused / New Surplus',
    equipmentSummary: '',
    message: '',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const valid: File[] = [];
    for (const file of selected.slice(0, 3 - files.length)) {
      if (file.size > 6 * 1024 * 1024) {
        setFileError('Each photo must be 6 MB or smaller.');
        continue;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setFileError('Allowed image formats: JPG, PNG, WEBP.');
        continue;
      }
      valid.push(file);
    }

    if (valid.length > 0) {
      setFileError('');
      setFiles((prev) => [...prev, ...valid].slice(0, 3));
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const uploadedUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const url = await uploadToCloudinary(
          files[i],
          'surplus-offers',
          `surplus-stock-${Date.now()}-${i + 1}`
        );
        if (url) uploadedUrls.push(url);
      }

      const combinedMessage = [
        `[SELL SURPLUS INVENTORY SUBMISSION]`,
        `Condition Offered: ${formData.condition}`,
        uploadedUrls.length > 1 ? `All Uploaded Photos:\n${uploadedUrls.join('\n')}` : null,
        formData.message ? `Details & Quantities:\n${formData.message}` : null,
      ]
        .filter(Boolean)
        .join('\n\n');

      const res = await api.post('/contact', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        country: formData.location,
        partNumber: formData.equipmentSummary,
        attachmentUrl: uploadedUrls[0] || undefined,
        message: combinedMessage || `Surplus stock list submitted for ${formData.equipmentSummary}`,
      });

      if (res.status === 200 || res.status === 201) {
        setStatus('success');
        trackConversion('generate_lead', { method: 'sell_surplus_form' });
        setFiles([]);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          location: '',
          condition: 'Unused / New Surplus',
          equipmentSummary: '',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Sell surplus submit error:', err);
      setStatus('error');
    }
  };

  return (
    <div className="bg-white border border-border p-8 md:p-10 space-y-6">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent block mb-1">
          Direct Stock Evaluation
        </span>
        <h2 className="text-xl md:text-2xl font-bold text-primary uppercase tracking-tight">
          Send Your Surplus Part Numbers or Stock List
        </h2>
        <p className="text-xs text-muted-foreground mt-2">
          Include manufacturer part numbers, quantities, and unit nameplate photos so our sourcing desk in Alang / Bhavnagar can respond quickly.
        </p>
      </div>

      {status === 'success' ? (
        <div className="p-6 border border-emerald-200 bg-emerald-50 space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm uppercase tracking-wider">
            <CheckCircle2 className="w-5 h-5" />
            Surplus Inventory Offer Received
          </div>
          <p className="text-xs text-emerald-900/80 leading-relaxed">
            Thank you. Our procurement team at Corona Marine Parts has received your equipment details and will review them by email or WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="px-4 py-2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors"
          >
            Submit Another Lot
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name"
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="purchasing@company.com"
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Phone / WhatsApp
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 ... or country code"
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Company / Vessel Name
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Shipowner / Trading / Workshop"
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Stock Location / City / Country
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Bhavnagar, Mumbai, Singapore, Rotterdam"
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
                Condition Grade
              </label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs font-medium"
              >
                <option value="Unused / New Surplus">Unused / New Surplus</option>
                <option value="Removed / Working Used">Removed / Working Used</option>
                <option value="Used / Tested Spare">Used / Tested Spare</option>
                <option value="Mixed Lot">Mixed Lot (Multiple Conditions)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
              Brands / Models / Part Numbers *
            </label>
            <input
              type="text"
              name="equipmentSummary"
              required
              value={formData.equipmentSummary}
              onChange={handleChange}
              placeholder="e.g. Kongsberg RCU502 330924 (2 pcs), RMP420 (4 pcs), ABB Advant cards"
              className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
              Quantities, Revision Details &amp; Asking Notes *
            </label>
            <textarea
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="List quantities per part number, hardware revisions, packaging status, and pickup/shipping location..."
              className="w-full px-4 py-3 bg-muted/20 border border-border focus:border-accent outline-none text-xs resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-primary uppercase tracking-widest block">
              Upload Label / Stock Photos (Up to 3 · JPG, PNG, WEBP)
            </label>
            <label className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border hover:border-accent cursor-pointer bg-muted/10 text-xs text-muted-foreground transition-colors">
              <Upload className="w-4 h-4 text-accent" />
              <span>Attach photos of unit labels, boards, or boxes</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleFilesSelected}
                className="hidden"
              />
            </label>
            {fileError && <p className="text-xs text-destructive">{fileError}</p>}
            {files.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {files.map((file, idx) => (
                  <span
                    key={`${file.name}-${idx}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-muted/40 border border-border text-[11px] text-primary"
                  >
                    {file.name}
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      aria-label={`Remove ${file.name}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {status === 'error' && (
            <p className="text-xs text-destructive bg-destructive/10 border border-destructive/20 p-3">
              Could not submit your offer right now. Please email us directly at{' '}
              <a href="mailto:sales@coronamarineparts.com" className="underline font-bold">
                sales@coronamarineparts.com
              </a>{' '}
              or WhatsApp +91 93765 02550.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full md:w-auto px-8 py-4 bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending Offer...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Surplus List
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
