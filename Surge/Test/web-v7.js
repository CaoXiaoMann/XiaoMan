// 更新时间：2026-12-06
// 治本：广告系统配置接口 → 清空广告位数据。
// heiliao.com/api/ssp/config 返回广告位列表，页面据此渲染横幅/浮窗广告；
// 清空后页面拿不到广告数据，DOM 删除逻辑作为兜底。
var reqUrl = $request.url || '';
if (reqUrl.indexOf('/api/ssp/config') >= 0) {
  $done({ body: '{}' });
  return;
}

let body = $response.body;

if (/<\/head>/.test(body) && body.indexOf('hl-kill-ads') < 0) {
  // 1) CSS：隐藏横幅 + 广告弹窗/遮罩（对静态渲染的元素）
  const css = `<style id="hl-kill-ads-css">
.addbox,.add-box,.add_box,.add-to-home,.addhome,.addhome-bar,.addhome-banner,
.add-to-desktop-overlay,
.download-banner,.download-bar,.app-download,.app-download-bar,.pwa-banner,.pwa-tip,
.pwa-install,.install-app,.install-bar,#addbox,.bottom-banner,.bottom-bar,.fixed-bottom,
.van-popup--center,.van-overlay,.popup-wrapper,.popup-panel
{display:none !important;visibility:hidden !important;opacity:0 !important;height:0 !important;min-height:0 !important;}
</style>`;

  // 2) JS：持续删除横幅 + 广告弹窗（按内容识别广告，避免误删登录/菜单等正常弹窗）
  const js = `<script id="hl-kill-ads">
(function(){
  // 广告关键词（赌博/色情推广）
  var AD_RE = /约炮|直约|情趣|春药|乖乖水|娱乐城|棋牌|开元|PG电子|直营|博彩|彩票|性药|催情/i;
  // 广告链接域名特征（图片横幅的 <a href> 指向这些赌博域名，无文字也能匹配）
  var AD_LINK_RE = /(9521|3223|8319|9212|0158|95\.gg|\.bet\/|\.cc\/|\.gg\/|gwul\d+\.vip|y2e1z9x3|28913743|edxpg29|vojggi|w2x3m|s1a9gkg|xjtgrnir|PG电子|PG娱乐|开元棋牌|九五娱乐|娱乐城|棋牌|博彩)/i;
  // 广告图片 CDN 域名（按 img src 直接删图，比删链接更彻底；pic.vojggi.cn 是主要广告图库）
  // 覆盖抓包得到的全部广告域：vojggi/w2x3m/s1a9gkg/xjtgrnir（图库+跟踪）、gwul/y2e1z9x3/edxpg29（落地页）、
  // fkpjyp/cehmr/v8q2k7f9/03302654/25039890（本轮新增的随机串广告域）
  var AD_IMG_RE = /(vojggi\.cn|w2x3m\.top|s1a9gkg\.top|xjtgrnir\.cn|gwul\d+\.vip|y2e1z9x3|edxpg29|fkpjyp\.com|cehmr\.com|v8q2k7f9|03302654|25039890)/i;
  function kill(){
    // a) 删底部横幅
    ['.addbox','.add-box','.add_box','#addbox','.add-to-home','.addhome'].forEach(function(s){
      document.querySelectorAll(s).forEach(function(el){ el.remove(); });
    });
    // b) 删「添加到主屏幕」遮罩
    document.querySelectorAll('.add-to-desktop-overlay').forEach(function(el){ el.remove(); });
    // c) 删广告弹窗（.van-popup / .popup-wrapper，内容含广告关键词才删，保留登录/菜单等正常弹窗）
    document.querySelectorAll('.van-popup, .popup-wrapper, .popup-panel').forEach(function(el){
      var txt = el.innerText || '';
      if (AD_RE.test(txt)) { el.remove(); return; }
    });
    // d) 删广告遮罩（对应广告弹窗的 overlay，含 add-to-desktop 或紧跟被删弹窗）
    document.querySelectorAll('.van-overlay').forEach(function(el){
      var txt = el.innerText || '';
      if (AD_RE.test(txt) || el.className.indexOf('add-to-desktop') >= 0) { el.remove(); }
    });
    // e) 删文章内容区的赌博图片广告（链接到赌博域名，按 href 匹配——覆盖无文字的图片横幅）
    document.querySelectorAll('a[href]').forEach(function(a){
      var href = a.getAttribute('href') || '';
      if (!AD_LINK_RE.test(href)) return;
      // 命中赌博链接：向上最多找 3 层广告容器（单子元素/广告类名），删容器避免残留
      var el = a;
      for (var k = 0; k < 3 && el.parentElement; k++) {
        var p = el.parentElement;
        var cn = (p.className || '').toString();
        if (/ad|banner|promote|gg|swipe|slide|slider/i.test(cn) || p.children.length === 1) { el = p; } else break;
      }
      el.remove();
    });
    // f) 删广告图片（按 img src 域名直接删图，最彻底——pic.vojggi.cn 等广告图库的图全删）
    // 比按链接删更彻底：图片广告不一定被 <a> 包裹，直接删 img 及其最近容器
    document.querySelectorAll('img').forEach(function(el){
      var src = el.src || '';
      if (AD_IMG_RE.test(src)) {
        var box = el.closest('a,div,section,figure,li') || el;
        box.remove();
      }
    });
  }
  kill();
  document.addEventListener('DOMContentLoaded', kill);
  window.addEventListener('load', kill);

  setInterval(kill, 200);
  var mo = new MutationObserver(function(){ kill(); });
  mo.observe(document.documentElement, {childList:true, subtree:true});
})();
</script>`;

  body = body.replace('</head>', css + js + '</head>');
  $done({ body });
} else {
  $done({});
}
