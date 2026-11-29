'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calendar,
  ChevronDown,
  FileText,
  Layers,
  Loader2,
  Pencil,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import {
  FITTING_STAGES,
  type FittingStage,
} from '@/lib/validations/fitting';
import {
  deleteFittingAction,
  updateFittingAction,
} from '@/app/workspace/orders/[id]/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';
import ImageGalleryLightbox from './ImageGalleryLightbox';

export interface FittingRecord {
  id: string;
  stage: string | null;
  fitting_date: string | null;
  notes: string | null;
  image_urls: string[] | null;
  created_at: string | null;
}

interface FittingCardProps {
  fitting: FittingRecord;
  orderId: string;
  canDelete: boolean;
}

export default function FittingCard({
  fitting,
  orderId,
  canDelete,
}: FittingCardProps) {
  const { t } = useWorkspaceLang();
  const fc = t.fittingCard;

  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [stage, setStage] = useState<FittingStage>(
    ((fitting.stage as FittingStage) || 'first')
  );
  const [fittingDate, setFittingDate] = useState(
    fitting.fitting_date || new Date().toISOString().split('T')[0]
  );
  const [notes, setNotes] = useState(fitting.notes || '');
  const [editImages, setEditImages] = useState<string[]>(
    Array.isArray(fitting.image_urls) ? fitting.image_urls : []
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const formatLatinDate = (dateStr: string | null) => {
    if (!dateStr) return t.common.unspecified;
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const getStageLabel = (st: string) => {
    const map = fc.stages as Record<string, string>;
    return map[st] || fc.defaultStage;
  };

  const stageKey = (fitting.stage || 'first') as FittingStage;
  const stageLabel = getStageLabel(stageKey);
  const formattedDate = formatLatinDate(fitting.fitting_date);
  const images = Array.isArray(fitting.image_urls) ? fitting.image_urls : [];

  const handleUploadNewImages = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setActionError(null);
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

        if (uploadError) throw new Error(fc.uploadFailed(file.name));

        const {
          data: { publicUrl },
        } = supabase.storage.from('order-images').getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      setEditImages((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : fc.uploadErrorGeneric
      );
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setIsSaving(true);

    const res = await updateFittingAction({
      fitting_id: fitting.id,
      order_id: orderId,
      stage,
      fitting_date: fittingDate,
      notes,
      image_urls: editImages,
    });

    setIsSaving(false);

    if (!res.success) {
      setActionError(res.error);
      return;
    }

    setIsEditing(false);
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    setActionError(null);
    const res = await deleteFittingAction(fitting.id, orderId);
    if (!res.success) {
      setActionError(res.error);
      setIsDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#B8CFB3] bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3.5 text-start transition hover:bg-[#FEFAF3] sm:px-6 sm:py-4"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6E2E9] px-3 py-1 text-xs font-black text-[#1A1B1E] sm:text-sm">
            <Layers className="h-3.5 w-3.5 shrink-0 text-[#84A282]" />
            <span>{stageLabel}</span>
          </span>

          <span
            dir="ltr"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#1A1B1E]/75 sm:text-sm"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#84A282]" />
            <span>{formattedDate}</span>
          </span>

          {images.length > 0 && (
            <span className="rounded-full border border-[#B8CFB3]/70 bg-[#FEFAF3] px-2 py-0.5 text-xs font-bold text-[#84A282]">
              {fc.photosCount(images.length)}
            </span>
          )}
        </div>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#84A282] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="space-y-4 border-t border-[#B8CFB3]/60 bg-[#FEFAF3]/40 px-3.5 py-4 sm:px-6 sm:py-5">
          {actionError && (
            <p className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs font-bold text-red-700">
              {actionError}
            </p>
          )}

          {isEditing ? (
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1A1B1E]">
                    {fc.stageLabel}
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as FittingStage)}
                    className="w-full rounded-xl border border-[#B8CFB3] bg-white px-3 py-2 text-base text-[#1A1B1E]"
                  >
                    {FITTING_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {getStageLabel(st)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-[#1A1B1E]">
                    {fc.dateLabel}
                  </label>
                  <input
                    type="date"
                    required
                    value={fittingDate}
                    onChange={(e) => setFittingDate(e.target.value)}
                    className="w-full rounded-xl border border-[#B8CFB3] bg-white px-3 py-2 text-base text-[#1A1B1E]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#1A1B1E]">
                  {fc.notesLabel}
                </label>
                <textarea
                  rows={3}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#B8CFB3] bg-white p-3 text-base text-[#1A1B1E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#1A1B1E]">
                  {fc.editImagesLabel}
                </label>

                {editImages.length > 0 && (
                  <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {editImages.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="relative aspect-square overflow-hidden rounded-xl border border-[#B8CFB3]"
                      >
                        <img
                          src={url}
                          alt={`${stageLabel} ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditImages((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label={t.common.delete}
                          className="absolute end-1 top-1 rounded-full bg-black/70 p-1 text-white hover:bg-red-600"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#B8CFB3] bg-white p-3 text-sm font-bold text-[#84A282] hover:border-[#84A282]">
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{fc.uploadingImages}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      <span>{fc.addNewImages}</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={isUploading}
                    onChange={handleUploadNewImages}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => {
                    setIsEditing(false);
                    setActionError(null);
                    setNotes(fitting.notes || '');
                    setEditImages(images);
                  }}
                  className="rounded-xl border border-[#B8CFB3] bg-white px-4 py-2 text-xs font-bold text-[#1A1B1E]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploading}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-5 py-2 text-xs font-bold text-white hover:bg-[#739171] disabled:opacity-60"
                >
                  {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{fc.saveEdits}</span>
                </button>
              </div>
            </form>
          ) : (
            <>
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#84A282]">
                  <FileText className="h-4 w-4" />
                  <span>{fc.requiredNotesTitle}</span>
                </div>
                <p className="whitespace-pre-line rounded-xl border border-[#B8CFB3]/60 bg-white p-3.5 text-sm leading-relaxed text-[#1A1B1E]">
                  {fitting.notes || fc.noNotes}
                </p>
              </div>

              <div>
                <ImageGalleryLightbox
                  images={images}
                  altPrefix={stageLabel}
                  emptyMessage={fc.noImages}
                />
              </div>

              {canDelete && (
                <div className="border-t border-[#B8CFB3]/50 pt-3">
                  {!confirmDelete ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActionError(null);
                          setIsEditing(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-xs font-bold text-[#1A1B1E] transition hover:bg-[#FEFAF3]"
                      >
                        <Pencil className="h-3.5 w-3.5 text-[#84A282]" />
                        <span>{fc.editBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 transition hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{fc.deleteBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3">
                      <span className="text-xs font-bold text-red-800">
                        {fc.confirmDeletePrompt}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={handleConfirmDelete}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
                        >
                          {isDeleting && (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          )}
                          <span>{t.common.confirmDelete}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDelete(false)}
                          className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-[#1A1B1E] transition hover:bg-gray-50"
                        >
                          {t.common.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}