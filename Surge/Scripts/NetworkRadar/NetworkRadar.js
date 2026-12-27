/**
 * 网络雷达（Surge 版）
 *
 * 参考 Egern Network-Pro / LoonRadar 的功能，适配 Surge Panel（纯文本）。
 *
 * 环境变量：
 *   APIKey   Surge HTTP API 密钥（profile 里 http-api 配置的密钥）
 *   YS=1     出口 IP 打码
 *   APIBase  Surge API 地址，默认 https://127.0.0.1:6171
 *
 * 说明：Surge 的 Information Panel 只支持 title + content 纯文本，
 *      因此用 emoji + 换行排版，无法实现卡片/进度条等自定义 UI。
 */

const TIMEOUT = 6000;
const API_BASE = arg("APIBase", "https://127.0.0.1:6171");

function arg(name, fallback) {
  const raw = typeof $argument !== "undefined" && $argument ? String($argument) : "";
  const m = raw.match(new RegExp(name + "=([^,\\s]+)", "i"));
  return m ? decodeURIComponent(m[1]) : (fallback || "");
}

function clean(v) { return v === undefined || v === null ? "" : String(v).trim(); }

function mask(ip) {
  const s = clean(ip);
  if (!s) return s;
  const parts = s.split(".");
  if (parts.length === 4) return parts[0] + "." + parts[1] + ".*.*";
  if (s.includes(":")) return s.split(":").slice(0, 3).join(":") + "::*";
  return s;
}

function flag(code) {
  const c = clean(code).toUpperCase();
  if (!/^[A-Z]{2}$/.test(c)) return "";
  return String.fromCodePoint(c.charCodeAt(0) + 127397) + String.fromCodePoint(c.charCodeAt(1) + 127397);
}

function get(url, headers, timeout) {
  return new Promise(resolve => {
    let done = false;
    const t = setTimeout(() => { if (!done) { done = true; resolve(null); } }, timeout || TIMEOUT);
    try {
      $httpClient.get({ url, headers: headers || {}, timeout: Math.ceil((timeout || TIMEOUT) / 1000), "skip-cert-verify": true }, (err, resp, data) => {
        if (done) return;
        done = true;
        clearTimeout(t);
        if (err) return resolve(null);
        resolve({ status: resp && resp.status, body: data });
      });
    } catch (e) {
      if (!done) { done = true; clearTimeout(t); resolve(null); }
    }
  });
}

function post(url, headers, body, timeout) {
  return new Promise(resolve => {
    let done = false;
    const t = setTimeout(() => { if (!done) { done = true; resolve(null); } }, timeout || TIMEOUT);
    try {
      $httpClient.post({ url, headers: headers || {}, body: body || "", timeout: Math.ceil((timeout || TIMEOUT) / 1000), "skip-cert-verify": true }, (err, resp, data) => {
        if (done) return;
        done = true;
        clearTimeout(t);
        if (err) return resolve(null);
        resolve({ status: resp && resp.status, body: data });
      });
    } catch (e) {
      if (!done) { done = true; clearTimeout(t); resolve(null); }
    }
  });
}

function json(r) {
  if (!r || !r.body) return null;
  try { return JSON.parse(r.body); } catch (e) { return null; }
}

function fmtBytes(b) {
  if (typeof b !== "number" || !isFinite(b)) return "-";
  if (b >= 1073741824) return (b / 1073741824).toFixed(2) + "GB";
  if (b >= 1048576) return (b / 1048576).toFixed(1) + "MB";
  if (b >= 1024) return (b / 1024).toFixed(0) + "KB";
  return b + "B";
}

async function main() {
  const apiKey = arg("APIKey", "");
  const ys = arg("YS", "0") === "1";
  const apiHeaders = apiKey
    ? { "X-Key": apiKey, "Accept": "application/json" }
    : { "Accept": "application/json" };

  const [ipR, trafficR, groupsR, dnsR] = await Promise.all([
    get("http://ip-api.com/json/?fields=status,country,countryCode,regionName,city,query,isp", {}, 4000),
    get(API_BASE + "/v1/traffic", apiHeaders, 4000),
    get(API_BASE + "/v1/policy_groups/test_results", apiHeaders, 4000),
    post(API_BASE + "/v1/test/dns_delay", apiHeaders, "", 5000),
  ]);

  const lines = [];

  // ① 出口 IP / 地区
  const ip = json(ipR);
  if (ip && (ip.status === "success" || ip.query)) {
    const f = flag(ip.countryCode);
    const loc = [clean(ip.city), clean(ip.regionName)].filter(Boolean).join(" · ");
    lines.push(`🌐 出口  ${f} ${clean(ip.country)}${loc ? " · " + loc : ""}`);
    lines.push(`   IP  ${ys ? mask(ip.query) : clean(ip.query)}`);
    if (clean(ip.isp)) lines.push(`   ISP ${clean(ip.isp)}`);
  } else {
    lines.push("🌐 出口  获取失败");
  }

  // ② 当前策略（取各组的选中项）
  const groups = json(groupsR);
  if (groups && typeof groups === "object") {
    const parts = [];
    Object.keys(groups).forEach(g => {
      const sel = groups[g];
      if (Array.isArray(sel) && sel.length) parts.push(clean(sel[0]));
    });
    if (parts.length) {
      lines.push(`🔀 策略  ${parts.slice(0, 2).join(" / ")}`);
    }
  }

  // ③ 流量（按 connector 汇总）
  const tr = json(trafficR);
  if (tr && tr.connector && typeof tr.connector === "object") {
    let inB = 0, outB = 0, count = 0;
    Object.keys(tr.connector).forEach(name => {
      const c = tr.connector[name];
      if (!c || typeof c !== "object") return;
      if (typeof c.in === "number") inB += c.in;
      if (typeof c.out === "number") outB += c.out;
      count++;
    });
    lines.push(`📊 流量  ↓${fmtBytes(inB)}  ↑${fmtBytes(outB)}`);
    lines.push(`   连接  ${count} 个节点`);
  }

  // ④ DNS 延迟（API 返回秒）
  const dns = json(dnsR);
  if (dns && typeof dns.delay === "number") {
    lines.push(`🔒 DNS   ${Math.round(dns.delay * 1000)}ms`);
  }

  if (lines.length === 0) lines.push("暂无数据（检查 APIKey 是否正确）");

  $done({
    title: "网络雷达",
    content: lines.join("\n"),
    style: lines.some(l => l.includes("失败")) ? "alert" : "good",
  });
}

main().catch(function (e) {
  $done({ title: "网络雷达", content: "运行异常: " + (e && e.message ? e.message : e), style: "error" });
});
