"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ViewInArRoundedIcon from "@mui/icons-material/ViewInArRounded";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DEFAULT_LOCALE, getDict, normalizeLocale, type Locale } from "@/lib/i18n";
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
  imageUrl?: string;
  cars?: SuggestedCar[];
  provider?: "gemini" | "openrag" | "showroom-db";
};

type PendingImage = {
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  data: string;
  previewUrl: string;
};

const STORAGE_KEY = "autoverse_chat_v1";

const WELCOME_MSG: Msg = {
  id: "welcome",
  role: "assistant",
  text: "Dạ em chào anh/chị! Em là **Minh Anh** — trợ lý AI của showroom **AutoVerse**.\n\nAnh/chị có thể hỏi tìm xe theo nhu cầu, hoặc **gửi / dán ảnh chiếc xe bất kỳ** (nếu không nhớ tên) để em nhận diện và mở mô hình 3D cho mình ngắm trực tiếp ạ!",
};

async function compressCarImage(file: File, msg: { readErr: string; notImage: string; noCanvas: string }): Promise<PendingImage> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(msg.readErr));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error(msg.notImage));
    el.src = dataUrl;
  });

  const maxSide = 1024;
  const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(msg.noCanvas);
  ctx.drawImage(img, 0, 0, w, h);

  const outUrl = canvas.toDataURL("image/jpeg", 0.82);
  const base64 = outUrl.split(",")[1] || "";
  return { mimeType: "image/jpeg", data: base64, previewUrl: outUrl };
}

export default function ShowroomChat({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const pathname = usePathname();
  const currentSlug = pathname?.startsWith("/cars/") ? pathname.replace("/cars/", "").split("/")[0] : undefined;
  const [activeLocale, setActiveLocale] = useState<Locale>(locale);
  const dict = getDict(activeLocale).chat;
  const ui = getDict(activeLocale).chatUi;

  useEffect(() => { setActiveLocale(locale); }, [locale]);
  // Opening a car page is a newer choice than anything picked in the chat before it.
  useEffect(() => { if (currentSlug) setChosenSlug(undefined); }, [currentSlug]);
  useEffect(() => {
    const onLocale = (e: Event) => {
      const next = normalizeLocale((e as CustomEvent<string>).detail);
      setActiveLocale(next);
    };
    window.addEventListener("autoverse:locale", onLocale);
    return () => window.removeEventListener("autoverse:locale", onLocale);
  }, []);

  const [open, setOpen] = useState(false);
  const [fabHover, setFabHover] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [talking, setTalking] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState<string | undefined>(undefined);
  const [provider, setProvider] = useState<"gemini" | "openrag" | "showroom-db" | null>(null);
  const [previewCars, setPreviewCars] = useState<SuggestedCar[]>([]);
  const [previewIdx, setPreviewIdx] = useState(0);
  // The car the customer chose themselves; a 3D view the chat opened on its own does not count.
  const [chosenSlug, setChosenSlug] = useState<string | undefined>(undefined);
  const [pendingImg, setPendingImg] = useState<PendingImage | null>(null);
  const [dragging, setDragging] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const mood: ChibiMood = loading ? "thinking" : talking ? "talking" : "idle";

  const [messages, setMessages] = useState<Msg[]>([WELCOME_MSG]);
  const listRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const dragDepthRef = useRef(0);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { messages?: Msg[]; chatId?: string };
        if (Array.isArray(saved.messages) && saved.messages.length > 0) {
          setMessages(saved.messages.slice(-30));
        }
        if (typeof saved.chatId === "string" && saved.chatId) {
          setChatId(saved.chatId);
        }
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const trimmed = messages.slice(-30);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ messages: trimmed, chatId }));
    } catch {
      // If images exceed localStorage quota, persist text + car cards without base64 thumbnails
      try {
        const light = trimmed.map(({ imageUrl: _img, ...rest }) => rest);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ messages: light, chatId }));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [messages, chatId, hydrated]);

  function clearHistory() {
    setMessages([{ ...WELCOME_MSG, text: dict.welcome }]);
    setChatId(undefined);
    setPendingImg(null);
    setPreviewCars([]);
    setChosenSlug(undefined);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  async function handleImageFile(file: File | null | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const compressed = await compressCarImage(file, ui);
      setPendingImg(compressed);
      setTimeout(() => inputRef.current?.focus(), 0);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: err instanceof Error ? err.message : ui.imgFallback,
        },
      ]);
    }
  }

  function hasImageDrag(dt: DataTransfer | null): boolean {
    if (!dt) return false;
    if (Array.from(dt.items ?? []).some((i) => i.kind === "file" && (!i.type || i.type.startsWith("image/")))) return true;
    return Array.from(dt.types ?? []).includes("Files");
  }

  function handleDropFiles(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current = 0;
    setDragging(false);
    const file = Array.from(e.dataTransfer?.files ?? []).find((f) => f.type.startsWith("image/"));
    if (file) {
      setOpen(true);
      void handleImageFile(file);
    }
  }

  const activePreview = previewCars[previewIdx] ?? null;

  const quickPrompts = currentSlug ? dict.quickCar : dict.quickHome;

  // Keep the initial welcome message synced when user switches country before chatting
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "welcome"
        ? [{ ...prev[0], text: dict.welcome }]
        : prev
    );
  }, [dict.welcome]);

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

  // Once the visitor scrolls, the closed mascot shrinks so it stops covering buttons near the bottom-right.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, loading]);

  function openPreview(cars: SuggestedCar[], slug?: string) {
    const with3d = cars.filter((c) => c.modelUrl);
    if (!with3d.length) return;
    setPreviewCars(with3d);
    setPreviewIdx(Math.max(0, with3d.findIndex((c) => c.slug === slug)));
  }

  function showPreview(idx: number) {
    setPreviewIdx(idx);
    setChosenSlug(previewCars[idx].slug);
  }

  function renderText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\/cars\/[a-z0-9-]+)/g);
    return parts.map((p, idx) => {
      if (p.startsWith("**") && p.endsWith("**")) return <strong key={idx}>{p.slice(2, -2)}</strong>;
      if (p.startsWith("/cars/")) {
        return (
          <Link key={idx} href={p} className="chat-inline-link" onClick={() => { setChosenSlug(p.slice("/cars/".length)); setOpen(false); setPreviewCars([]); }}>
            {dict.viewCarInline}
          </Link>
        );
      }
      return <span key={idx}>{p}</span>;
    });
  }

  async function send(text: string, imageOverride?: PendingImage | null) {
    const trimmed = text.trim();
    const imgToSend = imageOverride !== undefined ? imageOverride : pendingImg;
    if ((!trimmed && !imgToSend) || loading) return;
    setInput("");
    setPendingImg(null);
    const displayText = trimmed || dict.imgDefaultPrompt;
    // One suggested car leaves nothing to guess; with several, the server asks which one.
    const lastCars = messages.findLast((m) => m.cars?.length)?.cars;
    const onlyCar = lastCars?.length === 1 ? lastCars[0].slug : undefined;
    const history = messages.slice(-6).map((m) => ({ role: m.role, text: m.text.slice(0, 500) }));
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        role: "user",
        text: displayText,
        imageUrl: imgToSend?.previewUrl,
      },
    ]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(45_000),
        body: JSON.stringify({
          message: trimmed,
          chatId,
          currentSlug: activePreview?.slug ?? currentSlug,
          leadSlug: chosenSlug ?? currentSlug ?? onlyCar,
          locale: activeLocale,
          history,
          image: imgToSend ? { mimeType: imgToSend.mimeType, data: imgToSend.data } : undefined,
        }),
      });
      // A proxy/platform error page is HTML, not JSON; never show the parse error to the customer.
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.reply !== "string") throw new Error(data.error || ui.connectFail);
      if (data.chatId) setChatId(data.chatId);
      if (data.provider) setProvider(data.provider);
      // "Leave your number to book this car": answering with a number is choosing it.
      if (typeof data.offeredSlug === "string") setChosenSlug(data.offeredSlug);
      setTalking(true);
      setTimeout(() => setTalking(false), 2600);

      const returnedCars: SuggestedCar[] = Array.isArray(data.cars) ? data.cars : [];
      if (returnedCars.some((c) => c.modelUrl)) {
        openPreview(returnedCars);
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
          text: err instanceof Error ? err.message : ui.slow,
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
        <aside className="chat-stage-modal" aria-label={ui.view3d(activePreview.title)} data-lenis-prevent>
          <div className="chat-stage-head">
            <div>
              <span className="chat-stage-eyebrow">
                {dict.previewEyebrow} {previewCars.length > 1 ? `· ${previewIdx + 1} / ${previewCars.length}` : ""}
              </span>
              <strong>{activePreview.title}</strong>
            </div>
            <button
              type="button"
              className="chat-close"
              onClick={() => setPreviewCars([])}
              aria-label={ui.close3d}
            >
              <CloseRoundedIcon sx={{ fontSize: 18 }} aria-hidden />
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
                  aria-label={getDict(activeLocale).common.prevCar}
                  onClick={() => showPreview((previewIdx - 1 + previewCars.length) % previewCars.length)}
                >
                  <ChevronLeftRoundedIcon sx={{ fontSize: 22 }} aria-hidden />
                </button>
                <button
                  type="button"
                  className="chat-stage-nav next"
                  aria-label={getDict(activeLocale).common.nextCar}
                  onClick={() => showPreview((previewIdx + 1) % previewCars.length)}
                >
                  <ChevronRightRoundedIcon sx={{ fontSize: 22 }} aria-hidden />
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
                    onClick={() => showPreview(idx)}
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
                  setChosenSlug(activePreview.slug);
                  setOpen(true);
                  if (typeof window !== "undefined" && window.innerWidth <= 980) {
                    setPreviewCars([]);
                  }
                  send(ui.consult(activePreview.title));
                }}
              >
                {dict.consultThisCar}
              </button>
              <Link
                href={`/cars/${activePreview.slug}`}
                className="chat-stage-link"
                onClick={() => { setChosenSlug(activePreview.slug); setPreviewCars([]); setOpen(false); }}
              >
                <span>{dict.openCarPage.replace(/\s*→$/, "")}</span>
                <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} aria-hidden />
              </Link>
            </div>
          </div>
        </aside>
      )}

      <div className={`chat-root${open ? " is-open" : ""}${activePreview ? " has-preview" : ""}`}>
        {/* Standalone transparent 3D mascot — floats at bottom-right when closed, stands right beside the chatbox when open */}
        <button
          type="button"
          className={`chat-mascot-stand${open ? " is-beside" : scrolled ? " is-compact" : ""}`}
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setFabHover(true)}
          onMouseLeave={() => setFabHover(false)}
          onDragOver={(e) => { if (hasImageDrag(e.dataTransfer)) { e.preventDefault(); } }}
          onDrop={handleDropFiles}
          aria-expanded={open}
          aria-label={open ? ui.collapse : ui.open}
          title={open ? ui.collapseTitle : ui.openTitle}
        >
          <ChibiMascot3D mood={open ? mood : "idle"} hovered={fabHover} framing="full" />
        </button>

        {open && (
          <section
            className={`chat-panel${dragging ? " is-dragging" : ""}`}
            aria-label={ui.agent}
            data-lenis-prevent
            onDragEnter={(e) => {
              if (!hasImageDrag(e.dataTransfer)) return;
              e.preventDefault();
              dragDepthRef.current += 1;
              setDragging(true);
            }}
            onDragOver={(e) => {
              if (!hasImageDrag(e.dataTransfer)) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = "copy";
            }}
            onDragLeave={(e) => {
              if (!hasImageDrag(e.dataTransfer)) return;
              e.preventDefault();
              dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
              if (dragDepthRef.current === 0) setDragging(false);
            }}
            onDrop={handleDropFiles}
          >
            {dragging && (
              <div className="chat-drop-overlay" aria-hidden>
                <CloudUploadRoundedIcon sx={{ fontSize: 38, color: "var(--orange)" }} />
                <strong>{dict.dropTitle}</strong>
                <small>{dict.dropSub}</small>
              </div>
            )}
            <header className="chat-head">
              <div className="chat-agent">
                <div>
                  <strong>{dict.agentTitle}</strong>
                  <span className="chat-sub">
                    <i className="chat-sub-dot" aria-hidden />
                    {loading
                      ? dict.thinking
                      : provider === "gemini"
                        ? dict.onlineGemini
                        : provider === "openrag"
                          ? dict.onlineOpenrag
                          : dict.onlineDefault}
                  </span>
                </div>
              </div>
              <div className="chat-head-actions">
                {messages.length > 1 && (
                  <button
                    type="button"
                    className="chat-reset"
                    onClick={clearHistory}
                    title={dict.resetTitle}
                    aria-label={dict.resetTitle}
                  >
                    <RestartAltRoundedIcon sx={{ fontSize: 18 }} aria-hidden />
                  </button>
                )}
                <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label={ui.closeChat}>
                  <CloseRoundedIcon sx={{ fontSize: 18 }} aria-hidden />
                </button>
              </div>
            </header>

            <div ref={listRef} className="chat-messages">
              {messages.map((m) => (
                <div key={m.id} className={`chat-row ${m.role}`}>
                  <div className={`chat-bubble ${m.role}`}>
                    {m.imageUrl && (
                      <img src={m.imageUrl} alt={ui.userImg} className="chat-user-img" />
                    )}
                    <p>{renderText(m.text)}</p>
                    {m.cars && m.cars.length > 0 && (
                      <div className="chat-preview-chips">
                        {m.cars.map((c) => {
                          const title = c.title.replace(/\s*\(\d{4}\)$/, "");
                          return c.modelUrl ? (
                            <button
                              key={c.slug}
                              type="button"
                              className="chat-preview-chip"
                              onClick={() => { setChosenSlug(c.slug); openPreview(m.cars!, c.slug); }}
                            >
                              <span className="chat-preview-chip-inner">
                                <ViewInArRoundedIcon sx={{ fontSize: 15 }} aria-hidden />
                                {title}
                              </span>
                            </button>
                          ) : (
                            <Link
                              key={c.slug}
                              href={`/cars/${c.slug}`}
                              className="chat-preview-chip"
                              onClick={() => { setChosenSlug(c.slug); setOpen(false); setPreviewCars([]); }}
                            >
                              <span className="chat-preview-chip-inner">
                                {title}
                                <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} aria-hidden />
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="chat-row assistant">
                  <div className="chat-bubble assistant"><p className="muted">{dict.composing}</p></div>
                </div>
              )}
            </div>

            {!messages.some((m) => m.role === "user") && (
              <div className="chat-quick">
                {quickPrompts.map((p) => (
                  <button key={p} type="button" onClick={() => send(p)} disabled={loading}>{p}</button>
                ))}
              </div>
            )}

            {pendingImg && (
              <div className="chat-pending-img">
                <img src={pendingImg.previewUrl} alt={ui.pendingImg} />
                <span>{dict.imgReady}</span>
                <button
                  type="button"
                  onClick={() => setPendingImg(null)}
                  aria-label={ui.removeImg}
                >
                  <CloseRoundedIcon sx={{ fontSize: 14 }} aria-hidden />
                </button>
              </div>
            )}

            <form
              className="chat-form"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                ref={fileRef}
                type="file"
                name="photo"
                accept="image/jpeg,image/png,image/webp"
                className="chat-file-input"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  handleImageFile(file);
                }}
              />
              <button
                type="button"
                className="chat-img-btn"
                onClick={() => fileRef.current?.click()}
                disabled={loading}
                title={ui.sendImgTitle}
                aria-label={ui.sendImg}
              >
                <PhotoCameraRoundedIcon sx={{ fontSize: 19 }} aria-hidden />
              </button>
              <textarea
                ref={inputRef}
                name="message"
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                onPaste={(e) => {
                  const item = Array.from(e.clipboardData?.items ?? []).find((i) => i.type.startsWith("image/"));
                  if (item) {
                    e.preventDefault();
                    handleImageFile(item.getAsFile());
                  }
                }}
                placeholder={pendingImg ? dict.placeholderImg : dict.placeholder}
                maxLength={1000}
                disabled={loading}
              />
              <button type="submit" className="btn btn-primary btn-sm chat-send-btn" disabled={loading || (!input.trim() && !pendingImg)}>
                <span>{dict.send}</span>
                <SendRoundedIcon sx={{ fontSize: 15 }} aria-hidden />
              </button>
            </form>
          </section>
        )}
      </div>
    </>
  );
}
