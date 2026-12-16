import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import Module from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

// Load the real TSX component without introducing a second application bundler.
const filename = fileURLToPath(new URL("../src/components/ui/select.tsx", import.meta.url));
const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const component = new Module(filename);
component.filename = filename;
component.paths = Module._nodeModulePaths(path.dirname(filename));
component._compile(compiled, filename);
const { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup } = component.exports;
const h = React.createElement;
const employeeId = "11111111-1111-4111-8111-111111111111";

function render({ value = employeeId, options = [], children, ...props } = {}) {
  const html = renderToStaticMarkup(h(Select, { value, ...props },
    h(SelectTrigger, null, h(SelectValue, { placeholder: "Chọn nhân viên" }, children)),
    h(SelectContent, null, h(SelectGroup, null,
      options.map(({ value, label, text }) => h(SelectItem, { key: value, value, label }, text ?? label))
    ))
  ));
  const match = html.match(/<span[^>]*data-slot="select-value"[^>]*>([\s\S]*?)<\/span>/);
  return { html, text: match?.[1].replace(/<[^>]*>/g, "") };
}

test("resolves an async record label while the popup is closed", () => {
  assert.equal(render({ options: [{ value: employeeId, label: "Nguyễn Văn An" }] }).text, "Nguyễn Văn An");
});

test("uses the form's option label before the shared enum dictionary", () => {
  assert.equal(render({ value: "ACTIVE", options: [{ value: "ACTIVE", label: "Đang mở kỳ đánh giá" }] }).text, "Đang mở kỳ đánh giá");
});

test("resolves labels from option children without requiring a label prop", () => {
  assert.equal(render({ options: [{ value: employeeId, text: "NV001 - Nguyễn Văn An" }] }).text, "NV001 - Nguyễn Văn An");
});

test("shows loading and disables selection while options are pending", () => {
  const result = render({ isLoading: true });
  assert.equal(result.text, "Đang tải...");
  assert.match(result.html, /aria-busy="true"/);
  assert.match(result.html, /disabled/);
});

test("shows a fetch error instead of an identifier", () => {
  assert.equal(render({ isError: true }).text, "Không tải được danh sách");
});

test("does not expose a UUID when the selected record is unavailable", () => {
  assert.equal(render().text, "Chọn nhân viên");
});

test("preserves explicit custom formatting", () => {
  assert.equal(render({ children: () => "NV001 - Nguyễn Văn An" }).text, "NV001 - Nguyễn Văn An");
});

test("a raw-value callback falls back to the option label", () => {
  assert.equal(render({ children: value => value, options: [{ value: employeeId, label: "Nguyễn Văn An" }] }).text, "Nguyễn Văn An");
});

test("still renders numeric page-size options", () => {
  assert.equal(render({ value: "20", options: [{ value: "20", text: "20" }] }).text, "20");
});

test("does not display an unmapped internal enum code", () => {
  assert.equal(render({ value: "OBSOLETE_ENUM" }).text, "Chọn nhân viên");
});

test("a missing record name has an explicit fallback", () => {
  assert.equal(render({ options: [{ value: employeeId }] }).text, "Lựa chọn chưa có tên");
});
