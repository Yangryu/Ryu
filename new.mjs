#!/usr/bin/env node
/**
 * 新建一篇文章
 *
 * 用法:
 *   node new.mjs "文章标题"
 *   node new.mjs "文章标题" --open     建完直接用记事本打开
 *
 * 会在 src/content/blog/ 生成 YYYY-MM-DD-<slug>.md，
 * frontmatter 已经填好，正文有骨架，直接接着写。
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = path.join(ROOT, "src", "content", "blog");

const argv = process.argv.slice(2);
const flags = new Set(argv.filter((a) => a.startsWith("--")));
const positional = argv.filter((a) => !a.startsWith("--"));
const shouldOpen = flags.has("--open");

const title = (positional[0] || "").trim();
if (!title) {
  console.log(`用法:
  node new.mjs "文章标题"
  node new.mjs "文章标题" --open     # 建完用记事本打开

或者在网页上写：github.com/Yangryu/Ryu → src/content/blog → Add file`);
  process.exit(1);
}

/* slug：只保留字母数字和连字符，中文标题就退化成 post */
const asciiSlug = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");

const slug = asciiSlug(title) || `post-${Date.now().toString(36).slice(-4)}`;

const now = new Date();
const ymd = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

fs.mkdirSync(POSTS_DIR, { recursive: true });
let fileName = `${ymd}-${slug}.md`;
let n = 2;
while (fs.existsSync(path.join(POSTS_DIR, fileName))) {
  fileName = `${ymd}-${slug}-${n}.md`;
  n++;
}

const body = `---
title: ${title}
date: ${ymd}
column: 生活随笔
tags: []
---

正文从这里开始。空一行就是分段。

## 小标题

这里可以 **加粗**、写 \`代码\`、放 [链接](https://example.com)。

- 列表
- 列表

> 引用
`;

const target = path.join(POSTS_DIR, fileName);
fs.writeFileSync(target, body, "utf8");

console.log(`\n✅ 已创建  ${path.relative(ROOT, target)}\n`);
console.log(`下一步：`);
console.log(`  1. 写正文（把 column 改成 学习记录 / 作品集 / 爱好 / 小站日志 也行）`);
console.log(`  2. 预览  npm run dev`);
console.log(`  3. 发布  双击 发布.bat  或  git add . && git commit -m "新文章" && git push\n`);

if (shouldOpen) {
  try {
    execFileSync("notepad.exe", [target], { stdio: "ignore" });
  } catch {
    console.log("（记事本没打开，手动打开上面那个文件就行）");
  }
}
