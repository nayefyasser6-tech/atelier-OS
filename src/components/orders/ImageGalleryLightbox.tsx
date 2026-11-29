'use client';

import { useState } from 'react';
import { X, ChevronRight, ChevronLeft, ZoomIn, ImageOff } from 'lucide-react';

interface ImageGalleryLightboxProps {
  images: string[];
  altPrefix?: string;
  emptyMessage?: string;
  onDelete?: (index: number) => void;
}

export default function ImageGalleryLightbox({
  images,
  altPrefix = 'صورة',
  emptyMessage = 'لا توجد صور مرفقة',
  onDelete,
}: ImageGalleryLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#B8CFB3] bg-[#FEFAF3] p-4 text-sm text-[#1A1B1E]/60">
        <ImageOff className="h-4 w-4 text-[#84A282]" />
        <span>{emptyMessage}</span>
      </div>
    );
  }

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {images.map((url, index) => (
          <div
            key={`${url}-${index}`}
            className="group relative aspect-square overflow-hidden rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="h-full w-full focus:outline-none focus:ring-2 focus:ring-[#84A282]"
            >
              <img
                src={url}
                alt={`${altPrefix} ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/25">
                <ZoomIn className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </button>

            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(index);
                }}
                aria-label="حذف الصورة"
                className="absolute left-1.5 top-1.5 z-10 rounded-full bg-black/70 p-1.5 text-white transition hover:bg-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* عارض ملء الشاشة بالكامل */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center bg-black"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="إغلاق"
            className="absolute left-4 top-4 z-10 rounded-full bg-black/60 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/80"
          >
            <X className="h-6 w-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="الصورة السابقة"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white backdrop-blur-sm transition hover:bg-black/80"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="الصورة التالية"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white backdrop-blur-sm transition hover:bg-black/80"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            </>
          )}

          <img
            src={images[selectedIndex]}
            alt={`${altPrefix} ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full object-contain"
          />

          <div
            dir="ltr"
            className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1 text-sm font-bold text-white backdrop-blur-sm"
          >
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}