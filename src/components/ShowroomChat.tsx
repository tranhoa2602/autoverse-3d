"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SuggestedCar = { slug: string; title: string; price: string; meta: string };
type Msg = {
  id: string;
  role: "user" | "assistant";
  text: string;
  cars?: SuggestedCar[];
  provider?: "openrag" | "showroom-db";
};

const QUICK_PROMPTS = [
  "Xe SUV dưới 2 tỷ",
  "Xe mới cứng Toyota hoặc BMW",
  "Siêu xe 3D nổi bật",
  "Thuế và giá lăn bánh tính thế nào?",
];

function renderText(text: string) {
  // Lightweight inline bold (**text**) and /cars/<slug> link rendering
  const parts = text.split(/(\*\*[^*]+\*\*|\/cars\/[a-z0-9-]+)/g);
  return parts.map((p, idx) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={idx}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("/cars/")) return <Link key={idx} href={p} className="chat-inline-link">{p}</Link>;
    return <span key={idx}>{p}</span>;
  });
}

export default function ShowroomChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState<string | undefined>(undefined);
  const [provider, setProvider] = useState<"openrag" | "showroom-db" | null>(null);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Xin chào! Mình là trợ lý AI của **AutoVerse Sài Gòn** (tích hợp OpenRAG). Bạn cần tìm xe theo tầm giá, hãng xe, kiểu dáng hay tư vấn giá lăn bánh?",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: trimmed }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, chatId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể kết nối trợ lý AI.");
      if (data.chatId) setChatId(data.chatId);
      if (data.provider) setProvider(data.provider);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          cars: data.cars,
          provider: data.provider,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: "assistant", text: err instanceof Error ? err.message : "Đã xảy ra lỗi, vui lòng thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-root">
      {open && (
        <section className="chat-panel" aria-label="Trợ lý AI AutoVerse" data-lenis-prevent>
          <header className="chat-head">
            <div>
              <strong>Trợ lý AI AutoVerse</strong>
              <span className="chat-sub">
                {provider === "openrag" ? "OpenRAG AI · Đang kết nối" : "OpenRAG Ready · 206 xe 3D"}
              </span>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Đóng chat">✕</button>
          </header>

          <div ref={listRef} className="chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`chat-bubble ${m.role}`}>
                <p>{renderText(m.text)}</p>
                {m.cars && m.cars.length > 0 && (
                  <div className="chat-cars">
                    {m.cars.map((c) => (
                      <Link key={c.slug} href={`/cars/${c.slug}`} className="chat-car" onClick={() => setOpen(false)}>
                        <b>{c.title}</b>
                        <span>{c.meta}</span>
                        <strong>{c.price}</strong>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="chat-bubble assistant"><p className="muted">Đang tìm xe phù hợp…</p></div>}
          </div>

          <div className="chat-quick">
            {QUICK_PROMPTS.map((p) => (
              <button key={p} type="button" onClick={() => send(p)} disabled={loading}>{p}</button>
            ))}
          </div>

          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi về xe, giá lăn bánh, so sánh..."
              maxLength={1000}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !input.trim()}>Gửi</button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Mở chat tư vấn showroom AI"
      >
        <span className="chat-fab-dot" aria-hidden />
        <span>{open ? "Thu gọn" : "Tư vấn AI"}</span>
      </button>
    </div>
  );
}
