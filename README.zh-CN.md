<div align="center">
  <img src="./docs/readme-assets/logo.svg" alt="just-progress-bar-skill logo" width="320" />
  <h1>just-progress-bar-skill</h1>
  <p><strong>给 Agent 用的进度条工具箱：选型、生成源码、审查可访问性，并接入 CLI / Skill / MCP 工作流。</strong></p>
  <p>
    <a href="https://just-agent.github.io/just-progress-bar-skill/">在线 Gallery</a>
    ·
    <a href="./README.md">English</a>
    ·
    <a href="./docs/cli.md">CLI</a>
    ·
    <a href="./docs/skill-integration.md">Skill</a>
    ·
    <a href="./docs/mcp-integration.md">MCP</a>
    ·
    <a href="./ROADMAP.md">Roadmap</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/status-v0.5.0%20release-17745F" alt="v0.5.0 release" />
    <img src="https://github.com/Just-Agent/just-progress-bar-skill/actions/workflows/ci.yml/badge.svg" alt="CI" />
    <img src="https://github.com/Just-Agent/just-progress-bar-skill/actions/workflows/pages.yml/badge.svg" alt="Pages" />
    <img src="https://img.shields.io/badge/catalog-24%20patterns-2446FF" alt="24 patterns" />
    <img src="https://img.shields.io/badge/license-MIT-181512" alt="MIT license" />
  </p>
</div>

<p align="center">
  <img src="./docs/readme-assets/desktop-showcase.png" alt="just-progress-bar-skill gallery and generator preview" style="max-width:960px;width:100%;" />
</p>

<p align="center">
  <img src="./docs/readme-assets/progress-levels.png" alt="0%、25%、50%、75%、100% 不同进度级别，以及 linear、circular、step、creative 进度条展示矩阵" style="max-width:960px;width:100%;" />
</p>

## 这个项目是什么

`just-progress-bar-skill` 是一个 source-first 的进度条 UI 工具链，面向 Agent 工作流和前端项目。它包含 24 个原创进度条模式、React 组件、HTML/CSS 片段、CLI、recipe 生成、Agent Skill、可访问性审查，以及 MCP runtime 接入层。

| 模块 | 能力 |
| --- | --- |
| Gallery | 浏览 24 个模式，按 category/tag 过滤，调节 value/status，复制源码 |
| React | `JustProgressBar`、`CircularProgress`、`StepProgress`，以及每个 catalog item 的 wrapper |
| HTML/CSS | 不依赖 React 的独立片段 |
| CLI | list、generate、audit、skill export、roadmap、MCP JSON-lines stdio |
| Skill | `packages/skill/SKILL.md` 教 Agent 如何选择、生成和审查进度条 |
| MCP | 暴露 catalog、source、generate、recipe、audit、tokens 等工具 |

## 不同进度级别

README 现在不只展示一张 Gallery 截图，也直接展示不同 value 级别和不同复杂度级别的进度条。

| 级别 | 适合场景 | 示例模式 |
| --- | --- | --- |
| 0-25% | 排队、刚开始、首个字节、早期生成 | `gradient-loading`、`dot-line-minimal`、`download-button` |
| 50-75% | 构建中、上传中、审查中、媒体播放 | `line-number-progress`、`music-player`、`player-progress` |
| 100% | 完成、成功、状态确认 | `status-feedback`、`order-steps`、`step-progress` |
| Circular | Dashboard、runtime health、紧凑型状态证明 | `circular-basic`、`circular-dashboard`、`neon-ring`、`apple-watch-rings` |
| Creative | 品牌化、游戏化、演示型 UI | `lightsaber`、`cute-game-loading`、`happy-heart`、`helix-bar`、`thai-pattern-progress` |

## 快速开始

发布质量交给 GitHub Actions。本地只需要在想预览时安装依赖：

```bash
pnpm install
pnpm dev
```

直接从源码运行 CLI：

```bash
node packages/cli/src/index.mjs list --limit 8
node packages/cli/src/index.mjs generate --id neon-ring --target react
node packages/cli/src/index.mjs generate --prompt "上传进度条" --target react --out ./UploadProgress.tsx
node packages/cli/src/index.mjs audit ./src/MyProgressBar.tsx
node packages/cli/src/index.mjs skill export --out ./dist/just-progress-bar-skill
```

## React 示例

```tsx
import { JustProgressBar, CircularProgress, StepProgress, NeonRingProgress } from '@just-progress-bar/react';
import '@just-progress-bar/core/styles.css';

export function UploadProgress() {
  return <JustProgressBar value={72} label="Uploading design assets" variant="gradient" showValue />;
}

export function BuildRing() {
  return <CircularProgress value={82} label="Generating preview" variant="neon" showValue />;
}

export function CheckoutSteps() {
  return <StepProgress steps={['Cart', 'Payment', 'Packing', 'Delivered']} currentStep={2} />;
}

export function AgentSelectedPattern() {
  return <NeonRingProgress label="Agent is generating" value={82} />;
}
```

## Catalog

v0.5.0 包含 24 个原创模式：

```txt
gradient-loading, icon-progress, dot-line-minimal, line-number-progress,
download-button, status-feedback, vertical-progress, circular-basic,
circular-dashboard, neon-ring, emoji-schedule, apple-watch-rings,
happy-heart, cute-game-loading, music-player, bubble-slider,
three-d-capsule, step-progress, lightsaber, order-steps,
color-ball, player-progress, helix-bar, thai-pattern-progress
```

## Agent / MCP 工作流

| 工作流 | 命令或入口 |
| --- | --- |
| Prompt 生成源码 | `just-progress-bar generate --prompt "neon loader for AI generation" --target react` |
| Recipe 重复生成 | `just-progress-bar recipe ./recipes/upload-progress.json --out ./tmp/upload` |
| 可访问性审查 | `just-progress-bar audit ./src/MyProgressBar.tsx` |
| 导出 Skill | `just-progress-bar skill export --out ./dist/just-progress-bar-skill` |
| MCP manifest | `node packages/cli/src/index.mjs mcp --describe` |
| 官方 SDK runtime | `pnpm --filter @just-progress-bar/mcp-server sdk:stdio` |

MCP tools:

```txt
list_progress_bars
get_progress_bar
get_progress_bar_source
generate_progress_bar
validate_progress_bar_recipe
generate_progress_bar_from_recipe
audit_progress_bar_accessibility
create_gallery_demo
get_design_tokens
suggest_progress_bar_by_prompt
```

## 可访问性规则

- 使用原生 `<progress>` 或 `role="progressbar"`；
- 提供 visible label 或 ARIA label；
- determinate progress 暴露 `aria-valuenow`；
- indeterminate progress 不暴露 `aria-valuenow`；
- 状态反馈不能只靠颜色；
- 动画支持 `prefers-reduced-motion` 或导入 core stylesheet。

详见 [docs/accessibility.md](./docs/accessibility.md)。

## 仓库结构

```txt
apps/gallery/          Vite Gallery，由 GitHub Pages workflow 发布
packages/core/         catalog、registry、types、tokens、source generation、a11y audit
packages/react/        React components 和 pattern wrappers
packages/cli/          just-progress-bar 命令
packages/skill/        Agent Skill package 和 resources
packages/mcp-server/   dependency-light helpers 与官方 MCP SDK runtime
examples/              React / HTML-CSS 示例
recipes/               可重复生成的 JSON specs
docs/                  architecture、release、runtime、visual、CLI、Skill、MCP 文档
docs/readme-assets/    README 展示图和 thumbnail assets
```

## GitHub Actions 发布路径

不需要在本地做完整 build。推送到 `Just-Agent/just-progress-bar-skill` 后，由 GitHub Actions 负责重型验证：

| Workflow | 用途 |
| --- | --- |
| `CI` | install、smoke、browser checks、typecheck、build |
| `Pages` | build `apps/gallery` 并部署公开 Gallery |
| `Release` | 验证、打包 source ZIP，可选 npm publish |

本地编辑时可以跑轻量检查：

```bash
node scripts/smoke-test.mjs
node scripts/validate-roadmap.mjs
node scripts/validate-catalog.mjs
node scripts/html-css-snippet-smoke.mjs
node scripts/release-readiness.mjs
```

## 展示素材

README 和社交预览图来自静态源 [docs/readme-assets/showcase.html](./docs/readme-assets/showcase.html)。

| 素材 | 路径 |
| --- | --- |
| README desktop proof | [docs/readme-assets/desktop-showcase.png](./docs/readme-assets/desktop-showcase.png) |
| README mobile proof | [docs/readme-assets/mobile-showcase.png](./docs/readme-assets/mobile-showcase.png) |
| 不同进度级别矩阵 | [docs/readme-assets/progress-levels.png](./docs/readme-assets/progress-levels.png) |
| README 顶部 logo | [docs/readme-assets/logo.svg](./docs/readme-assets/logo.svg) |
| Open Graph card | [docs/readme-assets/thumbnail/og.png](./docs/readme-assets/thumbnail/og.png) |
| Responsive thumbnail | [docs/readme-assets/thumbnail/responsive.png](./docs/readme-assets/thumbnail/responsive.png) |
| Matrix / square / app / story 缩略图 | [docs/readme-assets/thumbnail/](./docs/readme-assets/thumbnail/) |

## 原创性与许可

示例是围绕常见进度 UI 模式重新实现的原创代码。不要把第三方 Dribbble、PSD、PNG、动画文件、源码或商标化设计复制进仓库。

MIT License。参见 [LICENSE](./LICENSE)、[CONTRIBUTING.md](./CONTRIBUTING.md)、[SECURITY.md](./SECURITY.md)、[CHANGELOG.md](./CHANGELOG.md)。
