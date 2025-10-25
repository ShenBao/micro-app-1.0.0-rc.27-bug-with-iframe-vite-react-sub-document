# README

> **apps/fe-micro-app 改为 iife 模式**

[@micro-zoe/micro-app](https://jd-opensource.github.io/micro-app/docs.html#/)@1.0.0-rc.27 在 iframe 沙箱下，子应用的 document.body 存在逃逸，具体如图；

[vite作为子应用只需切换到iframe沙箱](https://jd-opensource.github.io/micro-app/docs.html#/zh-cn/framework/vite)

## 截图

![](./screenshot/Snipaste_2025-10-25.png)

## 复现步骤

1. 先切换至 micro-app home 页面，此时点击 show message、show notification 按钮，可正常显示，dom 插入正常；
2. 切换至  micro-app-1 home 页面，此时点击 show message、show notification 按钮，可正常显示，dom 插入正常；
3. **再切换回 micro-app home 页面，此时点击 show message、show notification 按钮**，`此时未正常显示，dom 插入错位，document.body 逃逸至主应用下`；

## 其他

```bash
pnpm i

npm run start
```

```bash
npm run build

node app.js
```

### 依赖版本

```json
"@micro-zoe/micro-app": "1.0.0-rc.27",
"antd": "^5.27.6",
"react": "^19.1.1",

"vite": "^7.1.7"
```
