import assert from "node:assert/strict";
import { test } from "node:test";
import { dropPromised3d } from "../src/lib/chat-3d.ts";

test("dropPromised3d removes only the sentences that promise 3D", () => {
  assert.equal(dropPromised3d("Audi Q5 giá 3.26 tỷ ạ. Em đã mở mô hình 3D để anh xoay 360 độ nhé! Anh cần gì thêm không?"), "Audi Q5 giá 3.26 tỷ ạ. Anh cần gì thêm không?");
  assert.equal(dropPromised3d("価格は32億ドンです。3Dモデルを開きました。"), "価格は32億ドンです。");
  assert.equal(dropPromised3d("Em mở 3D nhé!"), "Em mở 3D nhé!"); // never an empty reply
});
