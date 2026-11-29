# 黑料网去广告（HeiLiao/）

黑料网（heiliao.com）去广告模块，去除首页/列表/详情页广告及「添加到主屏幕」横幅，净化 App 接口广告。

## 文件说明

| 文件 | 类型 | 用途 |
|------|------|------|
| `HeiLiao.sgmodule` | 模块 | 去广告入口：MITM 域名、脚本引用与拦截规则 |
| `web-v7.js` | 脚本 | 网页响应处理：用 CSS + JS 双保险去除 JS 动态渲染的「添加到主屏幕」横幅与广告弹窗 |
| `app.js` | 脚本 | App 接口响应处理（去除接口返回的广告数据） |

## 引用

- 模块：`https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Scripts/HeiLiao/HeiLiao.sgmodule`

## 注意事项

- 主站域名会变（`18hlw.com` → `heiliao.com`），模块 `[MITM]` hostname 与脚本 pattern 需同步更新。
- 纯 CSS 对 JS 动态创建的元素无效，故 `web-v7.js` 采用 CSS + JS 双保险（`setInterval` 持续删除 + `MutationObserver` 监听新增节点）。
- 更新日期：2026-11-05
