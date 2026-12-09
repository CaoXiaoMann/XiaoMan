# -*- coding: utf-8 -*-
"""库内唯一泰语文本/例句批量合成（任务队列，支持断点续传）。全部完成后再跑一次会逐条补齐空文件。"""
import asyncio, json, os, re, sys
from mutagen.mp3 import MP3
import edge_tts

VOICE = "en-US-EmmaMultilingualNeural"
RATE = "-10%"
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "audio", "lib")
LIB = os.path.join(ROOT, "build", "library.json")


def key(text):
    safe = re.sub(r"[^a-z0-9]", "_", text.lower())[:28]
    return "".join("%04x" % ord(c) for c in text[:12]) + "_" + safe


def tasks():
    rows = json.load(open(LIB, encoding="utf-8"))
    seen, items = set(), []
    for r in rows:
        for t in (r["t"], r["e"]):
            if t and t not in seen:
                seen.add(t)
                items.append(t)
    return items


async def one(text, sem, stats):
    p = f"{OUT}/{key(text)}.mp3"
    if os.path.exists(p):
        try:
            if MP3(p).info.length > 0.3:
                stats["skip"] += 1
                return
        except Exception:
            pass
    for attempt in range(4):
        async with sem:
            t0 = asyncio.get_event_loop().time()
            try:
                await edge_tts.Communicate(text, VOICE, rate=RATE).save(p)
                if MP3(p).info.length > 0.25:
                    stats["ok"] += 1
                    return
            except Exception:
                pass
            dt = asyncio.get_event_loop().time() - t0
            if dt > 4:
                with open(os.path.join(ROOT, "build", "slow.log"), "a", encoding="utf-8") as f:
                    f.write(f"{dt:.1f}\t{attempt}\t{text}\n")
        await asyncio.sleep(0.8 + attempt * 1.5)
    stats["fail"].append(text)


async def main():
    os.makedirs(OUT, exist_ok=True)
    items = tasks()
    def need(t):
        p = f"{OUT}/{key(t)}.mp3"
        if not os.path.exists(p):
            return True
        try:
            return MP3(p).info.length <= 0.25
        except Exception:
            return True
    todo = [t for t in items if need(t)]
    print("total", len(items), "todo", len(todo), flush=True)
    sem = asyncio.Semaphore(16)
    stats = {"ok": 0, "skip": 0, "fail": []}
    lock = asyncio.Lock()
    done = 0

    async def wrap(t):
        nonlocal done
        await one(t, sem, stats)
        async with lock:
            done += 1
            if done % 250 == 0:
                print("progress", done, "/", len(todo), "fails", len(stats["fail"]), flush=True)

    await asyncio.gather(*[wrap(t) for t in todo])
    json.dump(stats["fail"], open(os.path.join(ROOT, "build", "fail.json"), "w", encoding="utf-8"), ensure_ascii=False)
    print("done ok", stats["ok"], "skip", stats["skip"], "fail", len(stats["fail"]), flush=True)


if __name__ == "__main__":
    asyncio.run(main())
