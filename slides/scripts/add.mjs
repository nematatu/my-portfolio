// 使い方: npm run add -- <pdfのパス> [slug] [タイトル]
//   例) npm run add -- ~/Downloads/発表.pdf rust-meetup "Rust で作る CLI"
//   → decks/2026-11-27-rust-meetup.pdf と decks/2026-11-27-rust-meetup.yaml を作成
import { copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [src, slugArg, titleArg] = process.argv.slice(2);

if (!src || !src.toLowerCase().endsWith(".pdf")) {
	console.error("使い方: npm run add -- <pdfのパス> [slug] [タイトル]");
	process.exit(1);
}

const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
const base = (slugArg ?? path.basename(src, path.extname(src)))
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, "-")
	.replace(/^-+|-+$/g, "");
const slug = `${today}-${base || "slide"}`;
const title = titleArg ?? path.basename(src, path.extname(src));

await copyFile(src, path.join(root, "decks", `${slug}.pdf`));
await writeFile(
	path.join(root, "decks", `${slug}.yaml`),
	`title: ${JSON.stringify(title)}
date: ${today}
event: ""
eventUrl: ""
description: ""
tags: []
# draft: true  # 公開したくないときは有効に
`,
	{ flag: "wx" },
);
console.log(`追加しました: decks/${slug}.pdf (+ .yaml)\n→ git add decks && git commit && git push で公開`);
