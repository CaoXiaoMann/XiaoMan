# Surge 通用模块（Module/）

存放通用的 Surge 模块，主要为**去广告依赖模块**与 **DNS 增强/拦截模块**。这类模块本身通常不针对单个 App，而是作为其他去广告模块的前置依赖，建议始终排在模块列表顶部。

## 文件说明

| 文件 | 名称 | 用途 |
|------|------|------|
| `BlockAdvertisers.sgmodule` | 广告平台拦截器 | 拦截腾讯/字节/快手/百度/Google/Unity3D/AppsFlyer 等数十家广告平台的请求，是所有去广告插件的依赖（需搭配其他去广告模块使用） |
| `Remove_ads_by_keli.sgmodule` | 可莉广告过滤器 | 可莉自用的广告过滤器 |
| `Block_HTTPDNS.sgmodule` | HTTPDNS 拦截器（依赖版） | 拦截常见 HTTPDNS 服务，确保请求走 Loon/Surge 的 DNS 框架，作为去广告依赖 |
| `HTTPDNS.sgmodule` | HTTPDNS 拦截器 | 拦截常见 HTTPDNS 服务（独立精简版） |

> `BlockAdvertisers` / `Block_HTTPDNS` 属于依赖型模块，请保持启用并排在模块列表靠前位置，否则依赖它们的去广告模块可能失效。

## 安装

在 Surge → 模块 → 从 URL 安装，粘贴对应链接：

```
https://raw.githubusercontent.com/CaoXiaoMann/XiaoMan/main/Surge/Module/<文件名>
```

## 注意事项

- 去广告依赖模块需搭配针对具体 App 的去广告模块（见 [../Scripts/](../Scripts/)）一起使用。
- 模块启用后如某 App 出现异常，可逐个关闭模块排查冲突。
