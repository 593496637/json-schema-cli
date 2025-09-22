# 🎨 LKK-GEN CLI

> 🚀 从任意 JSON API 瞬间生成 TypeScript 类型定义！告别手写接口，拥抱自动化开发！

[![Node Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![PNPM](https://img.shields.io/badge/pnpm-%3E%3D10.0.0-orange)](https://pnpm.io/)
[![License](https://img.shields.io/badge/license-ISC-blue)](./LICENSE)

## ✨ 功能特性

- 🎯 **精准类型推断** - 智能分析嵌套 JSON 结构，生成完美 TypeScript 类型
- ⚡ **并发处理** - 支持多 URL 并发/顺序处理，效率翻倍
- 🎨 **交互体验** - 炫酷彩虹字效果 + 友好的交互式提示
- 💾 **灵活输出** - 控制台预览或保存到文件，随你选择
- 🛡️ **健壮可靠** - 完善的错误处理，网络超时保护
- 📦 **模块化设计** - 清晰的代码结构，易于维护和扩展

## 🚀 快速开始

### 安装

```bash
# 克隆项目
git clone <your-repo-url>
cd my-ai-cli

# 安装依赖
pnpm install

# 全局链接（开发使用）
npm link
```

### 体验一下

```bash
# 🎬 生成电影数据类型
lkk-gen gt -u https://api.tvmaze.com/shows/1 -n TVShow

# 🌍 生成国家信息类型
lkk-gen gt -u https://restcountries.com/v3.1/name/china -n Country

# 🎮 生成游戏角色类型
lkk-gen gt -u https://pokeapi.co/api/v2/pokemon/pikachu -n Pokemon
```

## 📖 使用指南

### 🎯 单个 URL 生成

```bash
# 基础用法 - 控制台显示
lkk-gen gt -u https://jsonplaceholder.typicode.com/users/1

# 自定义类型名并保存到文件
lkk-gen gt -u https://jsonplaceholder.typicode.com/posts/1 -n BlogPost -o ./types/blog.d.ts

# 交互模式 - 跟着提示走就行！
lkk-gen gt -i
```

### 🔥 批量处理多个 URL

```bash
# 启动多 URL 处理向导
lkk-gen gtm
```

在交互提示中输入：
```
? Enter URLs separated by comma:
https://jsonplaceholder.typicode.com/users/1,
https://jsonplaceholder.typicode.com/posts/1,
https://api.github.com/users/octocat

? Enter output directory: ./types
? Process URLs concurrently: Yes
```

## 🎪 真实示例演示

### 示例 1：GitHub 用户信息

```bash
lkk-gen gt -u https://api.github.com/users/octocat -n GitHubUser -o ./github-user.d.ts
```

**生成的类型：**
```typescript
export interface GitHubUser {
    login:               string;
    id:                  number;
    node_id:             string;
    avatar_url:          string;
    gravatar_id:         string;
    url:                 string;
    html_url:            string;
    followers_url:       string;
    following_url:       string;
    gists_url:           string;
    starred_url:         string;
    subscriptions_url:   string;
    organizations_url:   string;
    repos_url:           string;
    events_url:          string;
    received_events_url: string;
    type:                string;
    site_admin:          boolean;
    name:                string;
    company:             string;
    blog:                string;
    location:            string;
    email:               null;
    hireable:            null;
    bio:                 string;
    twitter_username:    null;
    public_repos:        number;
    public_gists:        number;
    followers:           number;
    following:           number;
    created_at:          Date;
    updated_at:          Date;
}
```

### 示例 2：天气 API

```bash
lkk-gen gt -u "https://api.openweathermap.org/data/2.5/weather?q=Beijing&appid=demo" -n Weather
```

### 示例 3：加密货币价格

```bash
lkk-gen gt -u https://api.coinbase.com/v2/exchange-rates?currency=BTC -n CryptoRates
```

### 示例 4：新闻头条

```bash
lkk-gen gt -u "https://newsapi.org/v2/top-headlines?country=us&apiKey=demo" -n NewsResponse
```

## 🛠️ 命令参考

### `gen-type` (别名: `gt`)
从单个 URL 生成 TypeScript 类型

| 参数 | 简写 | 描述 | 默认值 |
|------|------|------|--------|
| `--url` | `-u` | 🌐 JSON API 的 URL | - |
| `--output` | `-o` | 📁 输出文件路径 | 控制台显示 |
| `--type-name` | `-n` | 🏷️ 生成的类型名称 | `GeneratedType` |
| `--interactive` | `-i` | 💬 交互式模式 | `false` |

### `gen-type-multi` (别名: `gtm`)
批量处理多个 URL

## 🌟 推荐测试 API

### 📊 数据展示类
- **JSONPlaceholder**: `https://jsonplaceholder.typicode.com/users/1`
- **Random User**: `https://randomuser.me/api/`
- **Cat Facts**: `https://catfact.ninja/fact`

### 🎮 娱乐类
- **Pokemon**: `https://pokeapi.co/api/v2/pokemon/ditto`
- **Movies**: `https://api.tvmaze.com/shows/1`
- **Jokes**: `https://official-joke-api.appspot.com/random_joke`

### 🏢 商业类
- **GitHub**: `https://api.github.com/users/octocat`
- **IP Info**: `https://ipapi.co/json/`
- **Crypto**: `https://api.coinbase.com/v2/exchange-rates?currency=BTC`

### 🌍 地理类
- **Countries**: `https://restcountries.com/v3.1/name/japan`
- **Universities**: `http://universities.hipolabs.com/search?country=China`

## 🎨 项目结构

```
my-ai-cli/
├── 📁 bin/
│   └── cli.js              # 🎪 主入口，炫酷启动画面
├── 📁 lib/                 # 📚 核心模块库
│   ├── type-generator.js   # 🔧 TypeScript 类型生成器
│   ├── api-client.js       # 🌐 网络请求客户端
│   ├── interactive.js      # 💬 交互式提示界面
│   └── file-utils.js       # 📁 文件操作工具
├── 📄 package.json         # 📦 项目配置
├── 🔒 pnpm-lock.yaml      # 🔐 依赖锁定文件
└── 📖 README.md           # 📚 你正在看的这个文件
```

## 🧰 技术栈

- **🎯 Commander.js** - 优雅的命令行界面
- **💬 Inquirer.js** - 交互式命令行提示
- **⚡ Quicktype** - 强大的类型生成引擎
- **🎨 Chalk** - 终端颜色美化
- **⭕ Ora** - 优雅的加载动画
- **🌈 Lolcatjs** - 彩虹文字特效
- **🎪 Figlet** - ASCII 艺术字

## 💡 开发技巧

```bash
# 🔧 开发模式
pnpm install
node bin/cli.js gt -u https://httpbin.org/json

# 🚀 测试新功能
node bin/cli.js gtm

# 🔗 全局链接
npm link
lkk-gen --help
```

## 🐛 常见问题

### ❓ 类型显示为 `any`？
**解决方案**: API 返回的数据结构可能不完整，尝试使用返回更丰富数据的端点

### ❓ 网络请求超时？
**解决方案**: 检查网络连接，或者 API 服务可能暂时不可用

### ❓ 生成的类型不准确？
**解决方案**: 确保 API 返回的是标准 JSON 格式，避免使用返回 HTML 的端点

## 🎉 更新日志

### v1.0.0
- ✨ 全新模块化架构
- 🚀 并发处理支持
- 🛡️ 增强错误处理
- 🎨 优化交互体验
- 📦 依赖优化清理

## 📜 许可证

ISC License - 自由使用，快乐编码！

## 👨‍💻 作者

**LKK** - 一个热爱自动化的开发者

---

*💪 让重复的事情自动化，把时间留给更有创意的工作！*