import assert from "node:assert/strict";
import { test } from "node:test";
import { extractVnPhone, wantsTestDrive } from "../src/lib/chat-lead.ts";

test("extractVnPhone reads the usual ways to write a number", () => {
  for (const text of [
    "0901234567", "0901 234 567", "0901.234.567", "0901-234-567", "090 123 4567", "0901 23 45 67", "(090) 123 4567",
    "+84901234567", "84901234567", "+84 901 234 567", "84 901 234 567", "+84.901.234.567", "(+84) 901234567", "+84 (0)901 234 567",
    "0901\u00a0234\u00a0567", "Số em là 0901 234 567.", "sđt:0901234567, gọi em nhé",
    "0901 234 567 9h sáng mai", "0901 234 567. 2 người đi", "0901234567 - 9h", "0901 234 567 0912 345 678", "0901234567-0912345678",
    "đời 2020 0901234567", "Mazda 3 2022 0901 234 567", "Peugeot 3008 0901 234 567", "ngân sách 2 tỷ 0901 234 567",
    "CCCD 040303001234, sđt 0901 234 567", "giá 84.900.000.000 thì gọi 0901.234.567",
  ]) assert.equal(extractVnPhone(text), "0901234567", text);
});

test("extractVnPhone never cuts a phone out of another number", () => {
  for (const text of [
    "CCCD 040303001234", "040 303 001 234", "0403 0300 1234", "040.303.001.234", "09012345678", "090123456",
    "0901 234 567 890", "0901.234.567.890", "0901 234 567 89", "1234 5678 0901 234 567", "12.0901.234.567", "9704 0312 3456 7890",
    "84.900.000.000", "giá 84.900.000.000 đồng", "84 900 000 000", "84,900,000,000", "1.084.900.000.000", "3.260.000.000",
    "hẹn 09-12-2025 15h", "08.12.1995 20 triệu", "0281234567", "",
  ]) assert.equal(extractVnPhone(text), null, text);
});

test("wantsTestDrive follows what the customer asked for", () => {
  for (const texts of [
    ["Đặt lịch lái thử tại showroom", "0901234567"], ["Cho em lái thử, 0901234567"], ["Mai em qua xem xe, 0901234567"],
    ["cuối tuần anh ghé showroom"], ["Em muốn xem xe này 0901234567"], ["Không cần lái thử, em đến xem xe thôi"],
    ["Book a showroom test drive"], ["試乗を予約したい"], ["Réserver un essai en showroom"],
  ]) assert.equal(wantsTestDrive(texts), true, texts.join(" | "));

  for (const texts of [
    ["Xe này giá bao nhiêu?", "0901234567"], ["Cho em xem xe SUV tầm 1 tỷ"], ["Showroom có những hãng nào?"], ["lịch sử bảo dưỡng xe này"],
    ["Em không muốn lái thử, báo giá thôi"], ["Cho em lái thử", "Thôi không cần lái thử nữa, báo giá giúp em"], [],
  ]) assert.equal(wantsTestDrive(texts), false, texts.join(" | "));
});
