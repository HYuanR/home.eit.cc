# home.eit.cc

HYuanR 个人主页与站点导航，基于 **Layui 2.13.9**（最新稳定版）构建，托管于 GitHub Pages。

- 站点地址：<https://home.eit.cc/>
- 仓库地址：<https://github.com/HYuanR/home.eit.cc>

## 页面内容

- 首页 Banner：Canvas 粒子连线背景 + Layui 纸飞机图标开场动画（`layui-icon-release`）
- 站点导航：麦狗的博客、书站、资源站、GitHub
- 关于与联系方式：邮箱、GitHub、`eit.cc`
- 响应式布局，适配手机与桌面

## 目录结构

```text
index.html                      # 首页
assets/
  layui/                        # Layui 2.13.9 本地资源（css / font / layui.js / LICENSE）
  css/style.css                 # 站点自定义样式
  js/canvasparticle.js          # Canvas 粒子连线背景
  js/main.js                    # 导航高亮、纸飞机动画、问候语等
  images/favicon.svg            # 站点图标
CNAME                           # GitHub Pages 自定义域名：home.eit.cc
.nojekyll                       # 关闭 Jekyll，原样发布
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
