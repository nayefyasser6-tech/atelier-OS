"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Check,
  CheckCheck,
  Inbox,
  ExternalLink,
  Loader2,
} from "lucide-react";
import {
  markMessageReadAction,
  markAllMessagesReadAction,
} from "@/app/workspace/messages/actions";
import { useWorkspaceLang } from "@/components/workspace/LanguageProvider";

export interface InboxMessage {
  id: string;
  order_id: string;
  customer_name: string;
  message: string;
  is_read: boolean;
  created_at: string;
  customer_phone: string | null;
  model_name: string | null;
}

interface MessagesInboxClientProps {
  initialMessages: InboxMessage[];
}

function formatDateTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, "0");
  const mins = String(d.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} - ${hours}:${mins}`;
}

export default function MessagesInboxClient({
  initialMessages,
}: MessagesInboxClientProps) {
  const { t } = useWorkspaceLang();
  const m = t.messagesInbox;

  const [filter, setFilter] = useState<"unread" | "all">("unread");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);

  const unreadCount = useMemo(
    () => initialMessages.filter((msg) => !msg.is_read).length,
    [initialMessages],
  );
  const visibleMessages = useMemo(
    () =>
      filter === "unread"
        ? initialMessages.filter((msg) => !msg.is_read)
        : initialMessages,
    [initialMessages, filter],
  );

  const handleMarkRead = async (id: string) => {
    setLoadingId(id);
    await markMessageReadAction({ id });
    setLoadingId(null);
  };

  const handleMarkAllRead = async () => {
    setMarkingAll(true);
    await markAllMessagesReadAction();
    setMarkingAll(false);
  };

  const buildWhatsAppReply = (msg: InboxMessage) => {
    const cleanPhone = (msg.customer_phone || "").replace(/[^\d]/g, "");
    const text = m.whatsappReplyText(msg.customer_name);
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black text-[#1A1B1E]">{m.title}</h1>
          <p className="text-sm text-[#1A1B1E]/70">{m.subtitle}</p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            disabled={markingAll}
            onClick={handleMarkAllRead}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B8CFB3] bg-white px-4 py-2.5 text-sm font-bold text-[#1A1B1E] transition hover:bg-[#FEFAF3] disabled:opacity-60"
          >
            {markingAll ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CheckCheck className="h-4 w-4 text-[#84A282]" />
            )}
            <span>{m.markAllRead}</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("unread")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-black transition ${
            filter === "unread"
              ? "bg-[#84A282] text-white"
              : "border border-[#B8CFB3] bg-white text-[#1A1B1E] hover:bg-[#FEFAF3]"
          }`}
        >
          <span>{m.newTab}</span>
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${filter === "unread" ? "bg-white/20 text-white" : "bg-[#F6E2E9] text-[#1A1B1E]"}`}
          >
            {unreadCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-black transition ${
            filter === "all"
              ? "bg-[#84A282] text-white"
              : "border border-[#B8CFB3] bg-white text-[#1A1B1E] hover:bg-[#FEFAF3]"
          }`}
        >
          <span>{m.allMessages(initialMessages.length)}</span>
        </button>
      </div>

      {visibleMessages.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#B8CFB3] bg-white py-16 text-center">
          <Inbox className="mb-3 h-10 w-10 text-[#84A282]/60" />
          <p className="text-base font-bold text-[#1A1B1E]">
            {filter === "unread" ? m.noNewMessages : m.emptyInbox}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleMessages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl border p-4 transition ${
                msg.is_read
                  ? "border-[#B8CFB3] bg-white"
                  : "border-[#84A282] bg-[#F6E2E9]/35"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-black text-[#1A1B1E]">
                      {msg.customer_name}
                    </h2>
                    {!msg.is_read && (
                      <span className="rounded-full bg-[#84A282] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {m.newBadge}
                      </span>
                    )}
                  </div>
                  {msg.model_name && (
                    <p className="text-xs font-bold text-[#84A282]">
                      {m.modelPrefix} {msg.model_name}
                    </p>
                  )}
                </div>

                <span
                  dir="ltr"
                  className="text-xs font-semibold text-[#1A1B1E]/55"
                >
                  {formatDateTime(msg.created_at)}
                </span>
              </div>

              <p className="mt-3 whitespace-pre-wrap rounded-xl bg-white/80 p-3 text-sm font-medium text-[#1A1B1E] border border-[#B8CFB3]/50">
                {msg.message}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={buildWhatsAppReply(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (!msg.is_read) handleMarkRead(msg.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{m.replyWhatsapp}</span>
                </a>

                <Link
                  href={`/workspace/orders/${msg.order_id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-xs font-bold text-[#1A1B1E] transition hover:bg-[#FEFAF3]"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#84A282]" />
                  <span>{m.openOrder}</span>
                </Link>

                {!msg.is_read && (
                  <button
                    type="button"
                    disabled={loadingId === msg.id}
                    onClick={() => handleMarkRead(msg.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-xs font-bold text-[#1A1B1E] transition hover:bg-[#FEFAF3] disabled:opacity-50"
                  >
                    {loadingId === msg.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Check className="h-3.5 w-3.5 text-[#84A282]" />
                    )}
                    <span>{m.markRead}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
