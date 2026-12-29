<div align="center">
  <a href="https://github.com/yuxino/Pyfl/blob/f3b65e949b00ef359c6c6dc8d49850738f44feb4/docs/brand/product-icon.png"><img src="https://cdn.jsdelivr.net/gh/yuxino/Pyfl@f3b65e949b00ef359c6c6dc8d49850738f44feb4/docs/brand/product-icon.png" width="96" alt="Pyfl"></a>
  <h1><a name="pyfl"></a>pyfl</h1>
  <p>汉字转拼音首字母，支持中文搜索。</p>
  <p><a href="https://pyfl.yuxino.cn">在线试一试</a> · <a href="https://www.npmjs.com/package/pyfl">npm</a> · <a href="https://github.com/yuxino/pyfl/issues">反馈问题</a></p>
  <p><a href="README.md">English</a> · <strong>简体中文</strong></p>
  <p>
    <a href="https://www.npmjs.com/package/pyfl"><img src="https://img.shields.io/npm/v/pyfl?style=flat&amp;logo=npm&amp;logoColor=white" alt="npm 版本"></a>
    <a href="https://www.npmjs.com/package/pyfl"><img src="https://img.shields.io/npm/dm/pyfl?style=flat&amp;logo=npm&amp;logoColor=white&amp;label=downloads%2Fmonth" alt="npm 每月下载量"></a>
    <a href="src/index.ts"><img src="https://img.shields.io/badge/TypeScript-included-3178C6?style=flat&amp;logo=typescript&amp;logoColor=white" alt="内置 TypeScript 类型"></a>
    <a href="https://github.com/yuxino/pyfl/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/yuxino/pyfl/ci.yml?style=flat&amp;logo=githubactions&amp;logoColor=white&amp;branch=main&amp;event=push&amp;label=CI" alt="main 分支 CI 状态"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/yuxino/pyfl?style=flat&amp;logo=opensourceinitiative&amp;logoColor=white" alt="MIT 许可证"></a>
  </p>
</div>

Pyfl 是一个 JavaScript / TypeScript 库，可以把「你好」转换为 `NH`，用于标题、通讯录和搜索索引。转换在本地完成，没有运行时依赖。现代入口支持词组规则和多读音搜索；默认入口保留原有字表，已有项目可以继续使用。

## 安装

```sh
npm install pyfl
```

## 使用

沿用旧字表，已有索引无需迁移：

```js
import pyfl from "pyfl";

pyfl("你好，世界"); // "NH，SJ"
pyfl("重庆");       // "ZQ"，保持原结果
```

从 2.1.0 起，现代入口提供 8,105 字的常用表和 36 条词组规则：

```js
import modern from "pyfl/modern";

modern("重庆 / 音乐 / 银行 / 行走"); // "CQ / YY / YH / XZ"
modern("周末去 Tokyo 🐈");          // "ZMQ Tokyo 🐈"
```

多读音搜索让不同读法的首字母都能匹配：

```js
import matches from "pyfl/modern/common-search";

matches("重庆", "cq"); // true
matches("重庆", "zq"); // true
```

支持 ESM、CommonJS 和 TypeScript；CommonJS 使用 `require("pyfl").default`，现代入口同样通过 `.default` 调用。需要 44,435 字的扩展表、不带词组的轻量入口或自定义读音，见[现代入口指南](https://github.com/yuxino/pyfl/blob/main/docs/modern.md)。

## 使用边界

- 默认 `pyfl` 保留原有 20,902 字表；现代字表读音和覆盖范围不同，切换后应重建索引。
- 未收录字符原样保留。英文大小写、数字、标点和 emoji 保留；纯半角空格转为空串。
- 词组规则处理收录的常用词，不推断任意语境或姓名。多读音搜索匹配连续首字母，可能包含罕见读法，不代表选中了正确读音。
- 输出每字拼音的第一个字母，不输出完整拼音或 `zh/ch/sh` 声母。

## 开发与许可

Node.js 22 / 24：`corepack pnpm install --frozen-lockfile --strict-peer-dependencies` 后运行 `corepack pnpm run check`，完成类型、回归、构建和安装包检查。

旧字表来自 [pinyinjs](https://github.com/sxei/pinyinjs)，现代字表由固定版本的 [pinyin-data](https://github.com/mozillazg/pinyin-data/tree/923b108dc5d45dee061324c011b478fb649f8b73) 生成。数据来源与许可见 [THIRD_PARTY_NOTICES](https://github.com/yuxino/pyfl/blob/main/THIRD_PARTY_NOTICES)，版本变化见 [CHANGELOG](https://github.com/yuxino/pyfl/blob/main/CHANGELOG.md)。

[MIT](https://github.com/yuxino/pyfl/blob/main/LICENSE) © [yuxino](https://github.com/yuxino)
