"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CarViewer from "./CarViewer";
import type { ChibiMood } from "./ChibiMascot3D";

const ChibiMascot3D = dynamic(() => import("./ChibiMascot3D"), { ssr: false });

type SuggestedCar = {
  slug: string;
  title: string;
  price: string;
  meta: string;
  modelUrl?: string;
  colors?: string[];
};

type Msg = {
  id: string;
  role: "user" | "assistant";
  text: string;
  cars?: SuggestedCar[];
  provider?: "gemini" | "openrag" | "showroom-db";
};

export default function ShowroomChat() {
  const pathname = usePathname();
  const currentSlug = pathname?.startsWith("/cars/") ? pathname.replace("/cars/", "").split("/")[0] : undefined;

  const [open, setOpen] = useState(false);
  const [fabHover, setFabHover] = useState(false);
  const [talking, setTalking] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState<string | undefined>(undefined);
  const [provider, setProvider] = useState<"gemini" | "openrag" | "showroom-db" | null>(null);
  const [previewCars, setPreviewCars] = useState<SuggestedCar[]>([]);
  const [previewIdx, setPreviewIdx] = useState(0);
  const mood: ChibiMood = loading ? "thinking" : talking ? "talking" : "idle";

  const [messages, setMessages] = useState<Msg[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Dạ em chào anh/chị! Em là **Minh Anh** — chuyên viên tư vấn tại showroom **AutoVerse Sài Gòn**.\n\nAnh/chị đang tìm xe tầm ngân sách bao nhiêu, đi gia đình hay đi làm/công việc để em tư vấn từ từ rồi mở mô hình 3D cho mình ngắm trực tiếp ạ?",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  const activePreview = previewCars[previewIdx] ?? null;

  const quickPrompts = currentSlug
    ? [
        "Tính trả góp chiếc xe này giúp em",
        "Xe này có điểm gì nổi bật?",
        "Đặt lịch lái thử tại showroom",
        "Gợi ý xe cùng tầm giá",
      ]
    : [
        "Tư vấn xe gia đình tầm 1–2 tỷ",
        "Xe đi phố tiết kiệm Hybrid/Điện",
        "Bên mình có những hãng xe nào?",
        "Thuế và trả góp tính thế nào?",
      ];

  useEffect(() => {
    document.body.classList.toggle("has-chat-stage", Boolean(activePreview));
    if (!activePreview) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPreviewCars([]); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("has-chat-stage");
    };
  }, [activePreview]);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  function openPreview(cars: SuggestedCar[], startIdx = 0) {
    const with3d = cars.filter((c) => c.modelUrl);
    if (!with3d.length) return;
    setPreviewCars(with3d);
    setPreviewIdx(Math.min(startIdx, with3d.length - 1));
  }

  function renderText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\/cars\/[a-z0-9-]+)/g);
    return parts.map((p, idx) => {
      if (p.startsWith("**") && p.endsWith("**")) return <strong key={idx}>{p.slice(2, -2)}</strong>;
      if (p.startsWith("/cars/")) {
        return (
          <Link key={idx} href={p} className="chat-inline-link" onClick={() => { setOpen(false); setPreviewCars([]); }}>
            Xem trang xe →
          </Link>
        );
      }
      return <span key={idx}>{p}</span>;
    });
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput("");
    const history = messages.slice(-6).map((m) => ({ role: m.role, text: m.text.slice(0, 500) }));
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text: trimmed }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          chatId,
          currentSlug: activePreview?.slug ?? currentSlug,
          history,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể kết nối tư vấn viên AI.");
      if (data.chatId) setChatId(data.chatId);
      if (data.provider) setProvider(data.provider);
      setTalking(true);
      setTimeout(() => setTalking(false), 2600);

      const returnedCars: SuggestedCar[] = Array.isArray(data.cars) ? data.cars : [];
      if (returnedCars.some((c) => c.modelUrl)) {
        openPreview(returnedCars, 0);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.reply,
          cars: returnedCars,
          provider: data.provider,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: err instanceof Error ? err.message : "Dạ mạng hơi chậm, anh/chị nhắn lại giúp em nhé!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Blurred backdrop behind the 3D Preview Window (keeps both 3D modal and chatbox sharp in front) */}
      {activePreview && (
        <div
          className="chat-stage-backdrop"
          aria-hidden
          onClick={() => setPreviewCars([])}
        />
      )}

      {/* Center 3D Showroom Preview Window — lets customers inspect AI-suggested 3D models while chatting */}
      {activePreview && (
        <aside className="chat-stage-modal" aria-label={`Xem mô hình 3D ${activePreview.title}`} data-lenis-prevent>
          <div className="chat-stage-head">
            <div>
              <span className="chat-stage-eyebrow">
                Xem trước 3D {previewCars.length > 1 ? `· ${previewIdx + 1} / ${previewCars.length}` : ""}
              </span>
              <strong>{activePreview.title}</strong>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setPreviewCars([])}
              aria-label="Đóng cửa sổ 3D"
            >
              ✕
            </button>
          </div>

          <div className="chat-stage-viewer">
            <CarViewer
              key={activePreview.slug}
              colors={activePreview.colors ?? ["#f5f5f5", "#1c1c1c", "#8a1c1c"]}
              modelUrl={activePreview.modelUrl}
            />
            {previewCars.length > 1 && (
              <>
                <button
                  type="button"
                  className="chat-stage-nav prev"
                  aria-label="Xe trước"
                  onClick={() => setPreviewIdx((i) => (i - 1 + previewCars.length) % previewCars.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="chat-stage-nav next"
                  aria-label="Xe sau"
                  onClick={() => setPreviewIdx((i) => (i + 1) % previewCars.length)}
                >
                  →
                </button>
              </>
            )}
          </div>

          <div className="chat-stage-foot">
            {previewCars.length > 1 && (
              <div className="chat-stage-tabs">
                {previewCars.map((c, idx) => (
                  <button
                    key={c.slug}
                    type="button"
                    className={idx === previewIdx ? "is-active" : ""}
                    onClick={() => setPreviewIdx(idx)}
                  >
                    {c.title.replace(/\s*\(\d{4}\)$/, "")}
                  </button>
                ))}
              </div>
            )}
            <div className="chat-stage-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setOpen(true);
                  if (typeof window !== "undefined" && window.innerWidth <= 980) {
                    setPreviewCars([]);
                  }
                  send(`Tư vấn chi tiết chiếc ${activePreview.title}`);
                }}
              >
                Tư vấn chi tiết chiếc này
              </button>
              <Link
                href={`/cars/${activePreview.slug}`}
                className="chat-stage-link"
                onClick={() => { setPreviewCars([]); setOpen(false); }}
              >
                Mở trang xe →
              </Link>
            </div>
          </div>
        </aside>
      )}

      <div className={`chat-root${open ? " is-open" : ""}${activePreview ? " has-preview" : ""}`}>
        {/* Standalone transparent 3D mascot — floats at bottom-right when closed, stands right beside the chatbox when open */}
        <button
          type="button"
          className={`chat-mascot-stand${open ? " is-beside" : ""}`}
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setFabHover(true)}
          onMouseLeave={() => setFabHover(false)}
          aria-expanded={open}
          aria-label={open ? "Thu gọn chat tư vấn AutoVerse" : "Mở chat tư vấn showroom AutoVerse"}
          title={open ? "Thu gọn chat" : "Bấm để trò chuyện với Minh Anh"}
        >
          <ChibiMascot3D mood={open ? mood : "idle"} hovered={fabHover} framing="full" />
        </button>

        {open && (
          <section className="chat-panel" aria-label="Tư vấn viên AutoVerse" data-lenis-prevent>
            <header className="chat-head">
              <div className="chat-agent">
                <div>
                  <strong>Minh Anh · Sale AutoVerse</strong>
                  <span className="chat-sub">
                    <i className="chat-sub-dot" aria-hidden />
                    {loading
                      ? "Đang suy nghĩ tư vấn…"
                      : provider === "gemini"
                        ? "Gemini AI · Đang trực tuyến"
                        : provider === "openrag"
                          ? "OpenRAG AI · Đang trực tuyến"
                          : "Đang trực tuyến · 206 xe 3D"}
                  </span>
                </div>
              </div>
              <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Đóng chat">✕</button>
            </header>

            <div ref={listRef} className="chat-messages">
              {messages.map((m) => (
                <div key={m.id} className={`chat-row ${m.role}`}>
                  <div className={`chat-bubble ${m.role}`}>
                    <p>{renderText(m.text)}</p>
                    {m.cars && m.cars.length > 0 && (
                      <div className="chat-preview-chips">
                        {m.cars.map((c, idx) => (
                          <button
                            key={c.slug}
                            type="button"
                            className="chat-preview-chip"
                            onClick={() => openPreview(m.cars!, idx)}
                          >
                            <span>🧊 Xem 3D: {c.title.replace(/\s*\(\d{4}\)$/, "")}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="chat-row assistant">
                  <div className="chat-bubble assistant"><p className="muted">Minh Anh đang soạn tư vấn…</p></div>
                </div>
              )}
            </div>

            <div className="chat-quick">
              {quickPrompts.map((p) => (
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
                placeholder="Nhắn nhu cầu, tên xe muốn tư vấn, hoặc SĐT..."
                maxLength={1000}
                disabled={loading}
              />
              <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !input.trim()}>Gửi</button>
            </form>
          </section>
        )}
      </div>
    </>
  );
}
