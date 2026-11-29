'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Plus,
  Upload,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import {
  FITTING_STAGES,
  type FittingStage,
} from '@/lib/validations/fitting';
import { createFittingAction } from '@/app/workspace/orders/[id]/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface NewFittingFormProps {
  orderId: string;
}

export default function NewFittingForm({ orderId }: NewFittingFormProps) {
  const { t } = useWorkspaceLang();
  const nf = t.newFittingForm;
  const fc = t.fittingCard;

  const [isOpen, setIsOpen] = useState(false);
  const [stage, setStage] = useState<FittingStage>('first');
  const [fittingDate, setFittingDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [notes, setNotes] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const getStageLabel = (st: string) => {
    const map = fc.stages as Record<string, string>;
    return map[st] || fc.defaultStage;
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError(null);
    setIsUploading(true);

    try {
      const supabase = createClient();
      const uploadedUrls: string[] = [];

      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop() || 'jpg';
        const fileName = `fittings/${orderId}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('order-images')
          .upload(fileName, file, { cacheControl: '3600', upsert: false });

        if (uploadError) {
          throw new Error(fc.uploadFailed(file.name));
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from('order-images').getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      setImageUrls((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setError(err instanceof Error ? err.message : fc.uploadErrorGeneric);
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImageUrls((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setIsSubmitting(true);

    try {
      const result = await createFittingAction({
        order_id: orderId,
        stage,
        fitting_date: fittingDate,
        notes,
        image_urls: imageUrls,
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      setNotes('');
      setImageUrls([]);
      setSuccessMsg(nf.addedSuccess);
      setIsOpen(false);
    } catch {
      setError(nf.unexpectedError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mb-6">
      {successMsg && !isOpen && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#84A282] bg-[#84A282]/10 p-3 text-sm font-medium text-[#1A1B1E]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84A282]" />
          <span>{successMsg}</span>
        </div>
      )}

      {!isOpen ? (
        <button
          type="button"
          onClick={() => {
            setSuccessMsg(null);
            setError(null);
            setIsOpen(true);
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#84A282] px-5 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#739171] sm:w-auto"
        >
          <Plus className="h-5 w-5" />
          <span>{nf.addBtn}</span>
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border-2 border-[#84A282] bg-white p-4 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#B8CFB3]/50 pb-3">
            <h3 className="text-base font-bold text-[#1A1B1E]">{nf.formTitle}</h3>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-[#1A1B1E]/60 transition hover:bg-[#FEFAF3] hover:text-[#1A1B1E]"
              aria-label={nf.closeForm}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between">
              <label
                htmlFor="fitting-stage"
                className="mb-1.5 block text-sm font-bold text-[#1A1B1E]"
              >
                {fc.stageLabel}
              </label>
              <select
                id="fitting-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value as FittingStage)}
                className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-2.5 text-base text-[#1A1B1E] focus:border-[#84A282] focus:outline-none focus:ring-2 focus:ring-[#84A282]/25"
              >
                {FITTING_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {getStageLabel(st)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-between">
              <label
                htmlFor="fitting-date"
                className="mb-1.5 block text-sm font-bold text-[#1A1B1E]"
              >
                {fc.dateLabel}
              </label>
              <input
                id="fitting-date"
                type="date"
                required
                value={fittingDate}
                onChange={(e) => setFittingDate(e.target.value)}
                className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-2.5 text-base text-[#1A1B1E] focus:border-[#84A282] focus:outline-none focus:ring-2 focus:ring-[#84A282]/25"
              />
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="fitting-notes"
              className="mb-1.5 block text-sm font-bold text-[#1A1B1E]"
            >
              {nf.notesLabel}
            </label>
            <textarea
              id="fitting-notes"
              rows={3}
              required
              placeholder={nf.notesPlaceholder}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-3 text-base text-[#1A1B1E] placeholder:text-[#1A1B1E]/40 focus:border-[#84A282] focus:outline-none focus:ring-2 focus:ring-[#84A282]/25"
            />
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-bold text-[#1A1B1E]">
              {nf.imagesOptional}
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#B8CFB3] bg-[#FEFAF3] p-4 text-center transition hover:border-[#84A282]">
              {isUploading ? (
                <div className="flex items-center gap-2 text-sm font-medium text-[#84A282]">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>{fc.uploadingImages}</span>
                </div>
              ) : (
                <>
                  <Upload className="mb-1.5 h-6 w-6 text-[#84A282]" />
                  <span className="text-sm font-medium text-[#1A1B1E]">
                    {nf.uploadPrompt}
                  </span>
                  <span className="mt-0.5 text-xs text-[#1A1B1E]/50">
                    {nf.uploadMultiHint}
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={isUploading}
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {imageUrls.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {imageUrls.map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="relative aspect-square overflow-hidden rounded-xl border border-[#B8CFB3]"
                  >
                    <img
                      src={url}
                      alt={`Preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label={t.common.delete}
                      className="absolute end-1 top-1 rounded-full bg-black/70 p-1 text-white transition hover:bg-red-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
              className="rounded-xl border border-[#B8CFB3] bg-white px-4 py-2.5 text-sm font-bold text-[#1A1B1E] transition hover:bg-[#FEFAF3]"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isUploading}
              className="inline-flex items-center gap-2 rounded-xl bg-[#84A282] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#739171] disabled:opacity-60"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isSubmitting ? t.common.saving : nf.saveBtn}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}