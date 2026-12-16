# home.eit.cc

HYuanR 个人主页与站点导航，托管于 GitHub Pages。

- 站点地址：<https://home.eit.cc/>
- 仓库地址：<https://github.com/HYuanR/home.eit.cc>

## 页面内容

- 个人介绍与快捷入口
- 站点导航：麦狗的博客、书站、资源站、GitHub
- 联系方式：邮箱、GitHub、主域名 eit.cc
- 支持浅色 / 深色主题切换（自动跟随系统，可手动切换并记忆）

## 目录结构

```text
index.html                 # 首页
assets/
  css/style.css            # 样式
  js/main.js               # 主题切换、问候语、滚动动画
  images/favicon.svg       # 站点图标
CNAME                      # GitHub Pages 自定义域名：home.eit.cc
.nojekyll                  # 关闭 Jekyll，原样发布
README.md
```

## DNS 解析（Cloudflare）

| 类型 | 名称 | 内容 | 代理状态 |
| --- | --- | --- | --- |
| CNAME | `home` | `hyuanr.github.io` | 仅 DNS（灰云，关闭代理） |

## 本地预览

```bash
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```
