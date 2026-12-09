# -*- coding: utf-8 -*-
"""把 library.json + audio/lib/*.mp3 打包成可直接部署的静态站点。"""
import json, os, shutil, sys
from mutagen.mp3 import MP3

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from gen_audio import key, OUT

LIB = os.path.join(ROOT, "build", "library.json")
SITE = os.path.join(ROOT, "site")
TH = "\U0001F1F9\U0001F1ED"

CATS = {
    "01": "问候寒暄", "02": "礼貌 · 感谢 · 道歉", "03": "家庭与亲戚", "04": "朋友社交与约会",
    "05": "身体与健康", "06": "工作与职场", "07": "饮食与点菜", "08": "水果蔬菜与买菜",
    "09": "购物与消费", "10": "交通与出行", "11": "住房与租房", "12": "时间与日期",
    "13": "数字 · 量词 · 约数", "14": "钱与银行金融", "15": "天气与自然", "16": "情绪与性格",
    "17": "想法与判断", "18": "手机与网络", "19": "节日文化与寺庙", "20": "教育学习",
    "21": "运动健身娱乐", "22": "旅游观光", "23": "急救与安全", "24": "法律与行政证件",
    "25": "宠物与育儿", "26": "家务与日常起居", "27": "外貌与穿着", "28": "美妆美发按摩",
    "29": "音乐影视与游戏", "30": "恋爱与感情", "31": "拒绝与委婉", "32": "俗语与习语",
    "33": "网络用语与缩写", "34": "跟泰国人打交道", "35": "看病看医生细节", "36": "餐厅与服务用语",
    "37": "夜市与街边摊", "38": "银行邮局政府窗口", "39": "邻里与物业", "40": "婚礼葬礼佛事",
    "41": "电视广播促销", "42": "交通标牌与通知", "43": "泰国小吃饮品", "44": "医院科室与药品",
    "45": "职场人情世故", "46": "电话 · 短信 · 外卖", "47": "酒店民宿", "48": "家长与学校",
    "49": "搭讪破冰与聊天", "50": "泰国地名与游客用词",
}


SKIP_MISSING = os.environ.get("SKIP_MISSING", "0") == "1"


def build():
    rows = json.load(open(LIB, encoding="utf-8"))
    os.makedirs(f"{SITE}/audio", exist_ok=True)
    entries, missing = [], 0
    for r in rows:
        a1 = f"{OUT}/{key(r['t'])}.mp3"
        a2 = f"{OUT}/{key(r['e'])}.mp3"
        ok1 = os.path.exists(a1)
        ok2 = os.path.exists(a2)
        if not ok1:
            missing += 1
            if SKIP_MISSING:
                continue
            entries.append({"c": r["c"], "t": r["t"], "r": r["r"], "z": r["z"],
                            "e": r["e"], "ez": r["ez"], "a": "", "b": ""})
            continue
        # 跨域很常见，直接复制，站点独立
        name1 = key(r["t"]) + ".mp3"
        dst1 = f"{SITE}/audio/{name1}"
        if not os.path.exists(dst1):
            shutil.copyfile(a1, dst1)
        name2 = ""
        if ok2:
            name2 = key(r["e"]) + ".mp3"
            dst2 = f"{SITE}/audio/{name2}"
            if not os.path.exists(dst2):
                shutil.copyfile(a2, dst2)
        entries.append({
            "c": r["c"], "t": r["t"], "r": r["r"], "z": r["z"],
            "e": r["e"], "ez": r["ez"], "a": name1, "b": name2,
        })
    print("entries", len(entries), "missing audio", missing)
    present = sorted({e["c"] for e in entries})
    cats = [{"k": k, "n": CATS.get(k, k), "c": sum(1 for e in entries if e["c"] == k)} for k in present]
    data = {"v": "2026-12-04", "cats": cats, "items": entries}
    js = "window.THAI_DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";"
    open(f"{SITE}/data.js", "w", encoding="utf-8").write(js)
    tpl = open(os.path.join(ROOT, "build", "index.tpl.html"), encoding="utf-8").read()
    n_total = len(entries)
    n_words = sum(1 for e in entries if " " not in e["t"] or len(e["t"]) <= 6)
    html = (tpl.replace("__N__", str(n_total))
               .replace("__NCAT__", str(len(cats)))
               .replace("__VER__", data["v"]))
    open(f"{SITE}/index.html", "w", encoding="utf-8").write(html)
    print("site files:", len(os.listdir(f"{SITE}/audio")), "audio")


if __name__ == "__main__":
    build()
