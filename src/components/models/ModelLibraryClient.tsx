"use client";

import { useState, useMemo, useRef } from "react";
import {
  Folder,
  FolderPlus,
  Search,
  Trash2,
  Pencil,
  MoreVertical,
  X,
  Upload,
  Image as ImageIcon,
  Loader2,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import {
  createFolderAction,
  renameFolderAction,
  addFolderImagesAction,
  deleteModelImageAction,
  deleteFolderAction,
} from "@/app/workspace/models/actions";
import { useWorkspaceLang } from "@/components/workspace/LanguageProvider";

export interface ModelItem {
  id: string;
  folder_name: string;
  title: string | null;
  file_url: string;
  created_at: string;
}

interface ModelLibraryClientProps {
  initialModels: ModelItem[];
  factoryId: string;
  canManage: boolean;
}

export default function ModelLibraryClient({
  initialModels,
  factoryId,
  canManage,
}: ModelLibraryClientProps) {
  const { t, lang } = useWorkspaceLang();
  const ml = t.modelLibrary;

  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [folderError, setFolderError] = useState<string | null>(null);

  const [openMenuFolder, setOpenMenuFolder] = useState<string | null>(null);
  const [renamingFolder, setRenamingFolder] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameError, setRenameError] = useState<string | null>(null);
  const [confirmDeleteFolder, setConfirmDeleteFolder] = useState<string | null>(
    null,
  );
  const [isDeletingFolder, setIsDeletingFolder] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [confirmDeleteImageId, setConfirmDeleteImageId] = useState<
    string | null
  >(null);
  const [deletingImageId, setDeletingImageId] = useState<string | null>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const folders = useMemo(() => {
    const map = new Map<string, ModelItem[]>();
    initialModels.forEach((item) => {
      const name = item.folder_name.trim();
      if (!map.has(name)) map.set(name, []);
      if (item.file_url && item.file_url.trim() !== "")
        map.get(name)!.push(item);
    });
    return Array.from(map.entries())
      .map(([name, images]) => ({ name, count: images.length }))
      .sort((a, b) => a.name.localeCompare(b.name, lang));
  }, [initialModels, lang]);

  const filteredFolders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? folders.filter((f) => f.name.toLowerCase().includes(q))
      : folders;
  }, [folders, searchQuery]);

  const activeFolderImages = useMemo(() => {
    if (!activeFolder) return [];
    return initialModels.filter(
      (item) => item.folder_name === activeFolder && item.file_url?.trim(),
    );
  }, [initialModels, activeFolder]);

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newFolderName.trim();
    if (!cleaned) {
      setFolderError(ml.folderNameRequired);
      return;
    }
    setIsCreatingFolder(true);
    setFolderError(null);
    const res = await createFolderAction({ folder_name: cleaned });
    setIsCreatingFolder(false);
    if (res.error) {
      setFolderError(res.error);
      return;
    }
    setNewFolderName("");
    setIsNewFolderOpen(false);
  };

  const handleRenameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!renamingFolder) return;
    const cleaned = renameValue.trim();
    if (!cleaned) {
      setRenameError(ml.newNameRequired);
      return;
    }
    setIsRenaming(true);
    setRenameError(null);
    const res = await renameFolderAction({
      old_name: renamingFolder,
      new_name: cleaned,
    });
    setIsRenaming(false);
    if (res.error) {
      setRenameError(res.error);
      return;
    }
    setRenamingFolder(null);
    setRenameValue("");
  };

  const handleConfirmDeleteFolder = async () => {
    if (!confirmDeleteFolder) return;
    setIsDeletingFolder(true);
    await deleteFolderAction({ folder_name: confirmDeleteFolder });
    setIsDeletingFolder(false);
    setConfirmDeleteFolder(null);
  };

  const handleFilesSelected = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !activeFolder) return;
    setIsUploading(true);
    setUploadError(null);
    try {
      const supabase = createClient();
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const fileExt = file.name.split(".").pop() || "jpg";
        const filePath = `${factoryId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from("model-library")
          .upload(filePath, file, { cacheControl: "3600", upsert: false });
        if (uploadErr) throw new Error(ml.uploadErrorOne);
        const {
          data: { publicUrl },
        } = supabase.storage.from("model-library").getPublicUrl(filePath);
        uploadedUrls.push(publicUrl);
      }
      const res = await addFolderImagesAction({
        folder_name: activeFolder,
        file_urls: uploadedUrls,
      });
      if (res.error) setUploadError(res.error);
    } catch {
      setUploadError(ml.uploadErrorGeneric);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDeleteImage = async (id: string) => {
    setDeletingImageId(id);
    await deleteModelImageAction({ id });
    setDeletingImageId(null);
    setConfirmDeleteImageId(null);
  };

  if (activeFolder) {
    return (
      <div className="w-full space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveFolder(null);
                setUploadError(null);
                setConfirmDeleteImageId(null);
                setLightboxIndex(null);
                setZoom(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-sm font-bold text-[#1A1B1E] transition hover:bg-[#F6E2E9]/50"
            >
              <ArrowRight className="h-4 w-4" />
              <span>{ml.foldersBack}</span>
            </button>
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-black text-[#1A1B1E]">
                <Folder className="h-6 w-6 fill-[#84A282]/20 text-[#84A282]" />
                <span>{activeFolder}</span>
              </h1>
              <p className="text-xs font-semibold text-[#1A1B1E]/60">
                {ml.photosCount(activeFolderImages.length)}
              </p>
            </div>
          </div>

          {canManage && (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFilesSelected}
                className="hidden"
              />
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#84A282] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <span>{isUploading ? ml.uploading : ml.addPhotos}</span>
              </button>
            </div>
          )}
        </div>

        {uploadError && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {uploadError}
          </p>
        )}

        {activeFolderImages.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#B8CFB3] bg-white py-16 text-center">
            <ImageIcon className="mb-3 h-10 w-10 text-[#84A282]/60" />
            <p className="text-base font-bold text-[#1A1B1E]">
              {ml.emptyFolder}
            </p>
            {canManage && (
              <p className="mt-1 text-sm text-[#1A1B1E]/60">
                {ml.emptyFolderHint}
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {activeFolderImages.map((img, idx) => (
              <div
                key={img.id}
                className="group relative overflow-hidden rounded-2xl border border-[#B8CFB3] bg-white"
              >
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setLightboxIndex(idx);
                  }}
                  className="block aspect-[3/4] w-full overflow-hidden bg-[#FEFAF3]"
                >
                  <img
                    src={img.file_url}
                    alt={activeFolder}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
                {canManage && (
                  <div className="absolute top-2 end-2">
                    {confirmDeleteImageId === img.id ? (
                      <div className="flex items-center gap-1 rounded-xl bg-white/95 p-1 shadow-md">
                        <button
                          type="button"
                          disabled={deletingImageId === img.id}
                          onClick={() => handleDeleteImage(img.id)}
                          className="rounded-lg bg-red-600 px-2 py-1 text-xs font-bold text-white"
                        >
                          {deletingImageId === img.id ? "..." : t.common.delete}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteImageId(null)}
                          className="rounded-lg px-1.5 py-1 text-xs font-bold text-[#1A1B1E]"
                        >
                          {t.common.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteImageId(img.id)}
                        aria-label={t.common.delete}
                        className="rounded-full bg-white/90 p-2 text-[#1A1B1E]/70 shadow-sm transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {lightboxIndex !== null && activeFolderImages[lightboxIndex] && (
          <div
            onClick={() => {
              setLightboxIndex(null);
              setZoom(1);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setZoom(1);
                }}
                className="rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))
                  }
                  className="rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25"
                >
                  <ZoomOut className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(3, +(z + 0.5).toFixed(1)))
                  }
                  className="rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25"
                >
                  <ZoomIn className="h-5 w-5" />
                </button>
              </div>
            </div>
            {activeFolderImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoom(1);
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + activeFolderImages.length) %
                          activeFolderImages.length,
                    );
                  }}
                  className="absolute right-2 z-20 rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25 sm:right-4"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoom(1);
                    setLightboxIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev + 1) % activeFolderImages.length,
                    );
                  }}
                  className="absolute left-2 z-20 rounded-full bg-white/15 p-2.5 text-white backdrop-blur-sm hover:bg-white/25 sm:left-4"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              </>
            )}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full items-center justify-center overflow-auto touch-pinch-zoom"
            >
              <img
                src={activeFolderImages[lightboxIndex].file_url}
                alt={activeFolder}
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                style={{ transform: `scale(${zoom})` }}
                className="max-h-[94vh] w-full object-contain transition-transform duration-200 sm:max-w-[92vw]"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="w-full space-y-6"
      onClick={() => {
        if (openMenuFolder) setOpenMenuFolder(null);
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1A1B1E]">{ml.title}</h1>
          <p className="text-sm text-[#1A1B1E]/70">{ml.subtitle}</p>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={() => setIsNewFolderOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#84A282] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
          >
            <FolderPlus className="h-4 w-4" />
            <span>{ml.createFolderBtn}</span>
          </button>
        )}
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A1B1E]/50" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={ml.searchPlaceholder}
          className="w-full rounded-xl border border-[#B8CFB3] bg-white py-2.5 ps-10 pe-4 text-base text-[#1A1B1E] placeholder:text-[#1A1B1E]/40 focus:border-[#84A282] focus:outline-none"
        />
      </div>

      {filteredFolders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#B8CFB3] bg-white py-16 text-center">
          <Folder className="mb-3 h-10 w-10 text-[#84A282]/60" />
          <p className="text-base font-bold text-[#1A1B1E]">{ml.noFolders}</p>
          {canManage && folders.length === 0 && (
            <p className="mt-1 text-sm text-[#1A1B1E]/60">{ml.noFoldersHint}</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredFolders.map((folder) => (
            <div
              key={folder.name}
              className="relative flex items-center justify-between gap-2 rounded-2xl border border-[#B8CFB3] bg-white px-4 py-3.5 transition hover:border-[#84A282] hover:bg-[#FEFAF3]"
            >
              <button
                type="button"
                onClick={() => setActiveFolder(folder.name)}
                className="flex min-w-0 flex-1 items-center gap-3 text-start"
              >
                <Folder className="h-8 w-8 shrink-0 fill-[#84A282]/25 text-[#84A282]" />
                <div className="min-w-0">
                  <p className="truncate text-base font-black text-[#1A1B1E]">
                    {folder.name}
                  </p>
                  <p className="text-xs font-semibold text-[#1A1B1E]/55">
                    {ml.photosCount(folder.count)}
                  </p>
                </div>
              </button>

              {canManage && (
                <div
                  className="relative shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuFolder((prev) =>
                        prev === folder.name ? null : folder.name,
                      )
                    }
                    className="rounded-lg p-1.5 text-[#1A1B1E]/60 transition hover:bg-[#F6E2E9] hover:text-[#1A1B1E]"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                  {openMenuFolder === folder.name && (
                    <div className="absolute end-0 top-9 z-20 w-40 overflow-hidden rounded-xl border border-[#B8CFB3] bg-white py-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuFolder(null);
                          setRenamingFolder(folder.name);
                          setRenameValue(folder.name);
                          setRenameError(null);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-start text-sm font-bold text-[#1A1B1E] hover:bg-[#FEFAF3]"
                      >
                        <Pencil className="h-3.5 w-3.5 text-[#84A282]" />
                        <span>{ml.renameOption}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuFolder(null);
                          setConfirmDeleteFolder(folder.name);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-start text-sm font-bold text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{ml.deleteOption}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {isNewFolderOpen && canManage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3] p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-black text-[#1A1B1E]">
                {ml.createModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsNewFolderOpen(false);
                  setFolderError(null);
                }}
                className="rounded-lg p-1 text-[#1A1B1E]/60 hover:bg-[#F6E2E9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateFolder} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-[#1A1B1E]">
                  {ml.modelNameLabel}
                </label>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder={ml.modelNamePlaceholder}
                  autoFocus
                  className="w-full rounded-xl border border-[#B8CFB3] bg-white px-3 py-2.5 text-base text-[#1A1B1E] focus:border-[#84A282] focus:outline-none"
                  required
                />
              </div>
              {folderError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                  {folderError}
                </p>
              )}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsNewFolderOpen(false);
                    setFolderError(null);
                  }}
                  className="rounded-xl border border-[#B8CFB3] bg-white px-4 py-2 text-sm font-bold text-[#1A1B1E]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isCreatingFolder}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#84A282] px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                >
                  {isCreatingFolder && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  <span>{ml.createBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {renamingFolder && canManage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3] p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-black text-[#1A1B1E]">
                {ml.renameModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setRenamingFolder(null);
                  setRenameError(null);
                }}
                className="rounded-lg p-1 text-[#1A1B1E]/60 hover:bg-[#F6E2E9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleRenameSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-bold text-[#1A1B1E]">
                  {ml.newNameLabel}
                </label>
                <input
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  placeholder={ml.modelNamePlaceholder}
                  autoFocus
                  className="w-full rounded-xl border border-[#B8CFB3] bg-white px-3 py-2.5 text-base text-[#1A1B1E] focus:border-[#84A282] focus:outline-none"
                  required
                />
              </div>
              {renameError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                  {renameError}
                </p>
              )}
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRenamingFolder(null);
                    setRenameError(null);
                  }}
                  className="rounded-xl border border-[#B8CFB3] bg-white px-4 py-2 text-sm font-bold text-[#1A1B1E]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isRenaming}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#84A282] px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
                >
                  {isRenaming && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{t.common.save}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmDeleteFolder && canManage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3] p-5 shadow-xl">
            <h2 className="text-lg font-black text-[#1A1B1E]">
              {ml.deleteModalTitle}
            </h2>
            <p className="mt-2 text-sm text-[#1A1B1E]/75">
              {ml.deleteModalDesc(confirmDeleteFolder)}
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteFolder(null)}
                className="rounded-xl border border-[#B8CFB3] bg-white px-4 py-2 text-sm font-bold text-[#1A1B1E]"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={isDeletingFolder}
                onClick={handleConfirmDeleteFolder}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {isDeletingFolder && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                <span>{ml.deletePermanentBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
