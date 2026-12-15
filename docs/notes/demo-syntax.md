---
title: 格式示例
---

# 格式示例

这一页用来验证 **代码高亮、数学公式、Mermaid 图、评论** 是否生效。

## 代码块

```ts{2,4}
// 行号和高亮由 VitePress 内置的 Shiki 提供
function add(a: number, b: number): number {
  const sum = a + b
  return sum
}
```

代码组（把同一段逻辑的多种写法放一起）：

::: code-group

```bash [npm]
npm install
```

```bash [pnpm]
pnpm install
```

:::

## 数学公式

行内公式：质能方程 $E = mc^2$，勾股定理 $a^2 + b^2 = c^2$。

块级公式：

$$
\frac{\partial L}{\partial w} = \frac{1}{N}\sum_{i=1}^{N} 2(w x_i + b - y_i) x_i
$$

矩阵：

$$
\begin{bmatrix}
a & b \\
c & d
\end{bmatrix}
\begin{bmatrix}
x \\
y
\end{bmatrix}
=
\begin{bmatrix}
ax + by \\
cx + dy
\end{bmatrix}
$$

## Mermaid 图

```mermaid
flowchart LR
  A[模型空间] -->|Model| B[世界空间]
  B -->|View| C[摄像机空间]
  C -->|Projection| D[裁剪空间]
  D --> E[屏幕]
```

```mermaid
sequenceDiagram
  participant C as 客户端
  participant S as 服务器
  C->>S: connect()
  S-->>C: accept()
  C->>S: send("ping")
  S-->>C: pong
```

## 评论

默认所有笔记页底部都会自动出现 Giscus 评论区（见 `docs/.vitepress/theme/Layout.vue`）。
不想在某一页显示，在 frontmatter 里写 `comments: false`。
