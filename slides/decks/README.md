# decks/

ここに PDF を置くと公開されます。

```
decks/
  2026-11-27-my-talk.pdf    ← ファイル名 = URL (slides.amatatu.com/2026-11-27-my-talk/)
  2026-11-27-my-talk.yaml   ← メタデータ (任意)
```

- ファイル名は英小文字・数字・ハイフンのみ。先頭の `YYYY-MM-DD-` は日付として使われます
- 1 ファイル 25 MiB まで (Cloudflare Workers の制限)

```yaml
title: "Rust で作る CLI"
date: 2026-11-27
event: "Rust Meetup #12"
eventUrl: "https://example.com"
description: |
  発表の概要
tags: [rust, cli]
# draft: true   # 一覧・ページから外す
```
