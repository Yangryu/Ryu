#!/usr/bin/env node
/**
 * 把图片放进博客
 *
 * 用法:
 *   node add-image.mjs "C:\path\to\图.jpg"
 *   或者把图片直接拖到 加图片.bat 上
 *
 * 会复制到 public/images/，并打印出可以直接粘进 markdown 的引用。
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const IMG_DIR = path.join(ROOT, "public", "images");

const src = process.argv[2];
if (!src) {
  console.log('用法: node add-image.mjs "图片路径"');
  process.exit(1);
}
if (!fs.existsSync(src)) {
  console.error(`找不到文件: ${src}`);
  process.exit(1);
}

const okExt = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif"];
let ext = path.extname(src).toLowerCase();
if (ext === ".jpeg") ext = ".jpg";
if (!okExt.includes(ext)) {
  console.error(`不支持的格式: ${ext}（支持 jpg / png / webp / gif / svg / avif）`);
  process.exit(1);
}

/* 文件名只留英文字母数字，中文会被转成拼音式编号，避免 URL 里一长串 %E4 */
const base = path.basename(src, path.extname(src));
const ascii = base
  .normalize("NFKD")
  .replace(/[^\w-]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 40);
const stamp = Date.now().toString(36).slice(-4);
const finalName = (ascii || "img") + "-" + stamp + ext;

fs.mkdirSync(IMG_DIR, { recursive: true });
const target = path.join(IMG_DIR, finalName);
fs.copyFileSync(src, target);

const bytes = fs.statSync(target).size;
const kb = Math.round(bytes / 1024);
const snippet = `![](/Ryu/images/${finalName})`;

console.log("");
console.log(`✅ 已复制到  public/images/${finalName}  (${kb} KB)`);
console.log("");
console.log("把下面这行粘到 markdown 里就行：");
console.log("");
console.log("  " + snippet);
console.log("");

if (kb > 800) {
  console.log(`⚠️  这张图 ${kb} KB，偏大了，手机上加载会慢。`);
  console.log("   建议压到 200 KB 以内（可以用 https://squoosh.app 压缩）");
  console.log("");
}

/* 顺手复制到剪贴板 */
try {
  spawnSync("clip", [], { input: snippet, shell: true });
  console.log("（引用已经复制到剪贴板，直接 Ctrl+V 粘贴）");
} catch {
  /* 剪贴板失败就算了 */
}
