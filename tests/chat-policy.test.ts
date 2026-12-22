import assert from "node:assert/strict";
import { test } from "node:test";
import { firstAnswer } from "../src/lib/first-answer.ts";
import { provinceIn } from "../src/lib/provinces.ts";
import { POLICY_PROMPT, policyReply, SHOWROOM_POLICY } from "../src/lib/showroom-policy.ts";

test("policyReply: undecided topics are never promised, decided ones are quoted", () => {
  for (const q of [
    "bớt 50 triệu anh chốt luôn nhé", "có tặng gì không em", "đang có khuyến mãi gì không", "mua tiền mặt có chiết khấu không",
    "bên em có thu cũ đổi mới không", "ngân hàng không duyệt thì có hoàn cọc không", "giao xe ra hà nội phí bao nhiêu",
    "xe này bảo hành mấy năm", "xe này từng đâm đụng hay ngập nước chưa", "showroom ở đâu vậy em", "có hỗ trợ sang tên không",
  ]) assert.match(policyReply(q) ?? "", /chưa có thông tin chính thức/, q);
  assert.match(policyReply("lái thử có mất phí không") ?? "", /miễn phí/);
  assert.match(policyReply("mấy giờ mở cửa vậy") ?? "", /8h00/);
});

test("policyReply leaves other questions alone", () => {
  for (const q of [
    "xe này lăn bánh bao nhiêu", "trả trước 30% góp mỗi tháng bao nhiêu", "mua xe tặng vợ tầm 700 triệu", "xe nào giữ giá, đỡ mất giá",
    "xe gầm cao đi mùa mưa ngập nước", "em muốn đặt lịch lái thử", "vay cần giấy tờ gì", "nhà 7 người mua xe gì", "tìm quà cho vợ",
  ]) assert.equal(policyReply(q), null, q);
});

test("the prompt lists every topic and marks the undecided ones", () => {
  for (const t of SHOWROOM_POLICY) assert.ok(POLICY_PROMPT.includes(`- ${t.label}: ${t.answer ?? "CHƯA CÓ THÔNG TIN"}`), t.label);
});

test("provinceIn finds the province, old names included, and not look-alike words", () => {
  for (const [text, id] of [
    ["Lăn bánh Hà Nội bao nhiêu?", "ha-noi"], ["anh ở HN", "ha-noi"], ["em ở Huế", "hue"], ["ra biển Bình Dương", "tp-hcm"],
    ["đăng ký ở Hải Dương", "hai-phong"], ["Khánh Hoà giá sao", "khanh-hoa"], ["tỉnh Cao Bằng", "cao-bang"], ["Long An", "tay-ninh"],
    ["giá TP.HCM với Hà Nội chênh bao nhiêu", "ha-noi"], ["anh ở Sài Gòn", "tp-hcm"],
  ]) assert.equal(provinceIn(text)?.id, id, text);
  for (const text of ["thuế trước bạ", "gầm cao bằng xe nào", "màu sơn là gì", "có cả màu đen không", "thay ắc quy bình định kỳ", "xe này giá sao"])
    assert.equal(provinceIn(text), null, text);
});

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((ok, no) => {
    const t = setTimeout(ok, ms);
    signal.addEventListener("abort", () => { clearTimeout(t); no(new Error("aborted")); });
  });

test("firstAnswer moves on when a model fails or stalls, and cancels the losers", async () => {
  const asked: string[] = [];
  let cancelled = false;
  const ask = async (m: string, signal: AbortSignal) => {
    asked.push(m);
    if (m === "down") throw new Error("503");
    if (m === "slow") {
      signal.addEventListener("abort", () => { cancelled = true; });
      await wait(5_000, signal);
    }
    return m;
  };
  const limits = { waitMs: 30, deadlineMs: 1_000 };
  assert.equal(await firstAnswer(["down", "ok", "spare"], ask, limits), "ok");
  assert.deepEqual(asked, ["down", "ok"]); // the spare model is not billed
  assert.equal(await firstAnswer(["slow", "ok"], ask, limits), "ok");
  assert.ok(cancelled);
  assert.equal(await firstAnswer(["down", "down"], ask, limits), null);
  assert.equal(await firstAnswer(["slow"], ask, { waitMs: 10, deadlineMs: 50 }), null);
});
