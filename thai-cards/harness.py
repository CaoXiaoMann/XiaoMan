# -*- coding: utf-8 -*-
"""Raw Edge TTS websocket harness for Thai, with configurable SSML root lang."""
import asyncio, json, os, sys
import aiohttp
from edge_tts import constants as C
from edge_tts import drm
from edge_tts.communicate import ssml_headers_plus_data, get_headers_and_data, date_to_string, _SSL_CTX
from edge_tts.communicate import connect_id


async def synth(text, voice, out, rate="-10%", root_lang="th-TH", voice_lang=None, pitch="+0Hz", volume="+0%"):
    voice_lang = voice_lang or root_lang
    ssml = (
        f"<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='en-US'>"
        f"<voice name='{voice}'>"
        f"<prosody pitch='{pitch}' rate='{rate}' volume='{volume}'>{text}</prosody>"
        "</voice></speak>"
    )
    url = (f"{C.WSS_URL}&ConnectionId={connect_id()}"
           f"&Sec-MS-GEC={drm.DRM.generate_sec_ms_gec()}"
           f"&Sec-MS-GEC-Version={C.SEC_MS_GEC_VERSION}")
    audio = bytearray()
    timeout = aiohttp.ClientTimeout(total=60)
    async with aiohttp.ClientSession(trust_env=True, timeout=timeout) as s, s.ws_connect(
        url, compress=15, headers=drm.DRM.headers_with_muid(C.WSS_HEADERS), ssl=_SSL_CTX
    ) as ws:
        await ws.send_str(
            f"X-Timestamp:{date_to_string()}\r\nContent-Type:application/json; charset=utf-8\r\n"
            "Path:speech.config\r\n\r\n"
            '{"context":{"synthesis":{"audio":{"metadataoptions":{'
            '"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"true"},'
            '"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}\r\n'
        )
        await ws.send_str(ssml_headers_plus_data(connect_id(), date_to_string(), ssml))
        nmsg = {"audio":0, "text":0, "other":0}
        async for msg in ws:
            if msg.type == aiohttp.WSMsgType.TEXT:
                nmsg["text"] += 1
                enc = msg.data.encode("utf-8")
                params, _ = get_headers_and_data(enc, enc.find(b"\r\n\r\n"))
                if params.get(b"Path") == b"turn.end":
                    break
            elif msg.type == aiohttp.WSMsgType.BINARY:
                hl = int.from_bytes(msg.data[:2], "big")
                params, data = get_headers_and_data(msg.data, hl)
                if params.get(b"Path") == b"audio" and data:
                    audio += data
    if len(audio) < 3000:
        raise RuntimeError(f"no audio ({len(audio)} bytes)")
    with open(out, "wb") as f:
        f.write(audio)
    return len(audio)


async def main():
    outs = "/root/workspace/thai/audio/probe"
    os.makedirs(outs, exist_ok=True)
    text = "ไม่เป็นไร สวัสดีครับ ขอบคุณมาก"
    cases = [
        ("th-TH", "th-TH"),
        ("th-TH", "en-US"),
        ("en-US", "th-TH"),
        ("th", "th"),
        ("th-TH", None),
    ]
    for rl, vl in cases:
        p = f"{outs}/rl{rl}_vl{vl}.mp3"
        try:
            n = await synth(text, "th-TH-PremwadeeNeural", p, rate="-10%", root_lang=rl, voice_lang=vl)
            print("OK", rl, vl, n)
        except Exception as e:
            print("ERR", rl, vl, type(e).__name__, e)
        await asyncio.sleep(0.5)


if __name__ == "__main__":
    asyncio.run(main())
