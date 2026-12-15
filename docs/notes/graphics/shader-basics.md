---
title: Shader 基础
---

# Shader 基础

## 两种着色器

- **顶点着色器（VS）**：处理顶点，模型 → 裁剪空间，输出插值信息。
- **片元着色器（FS）**：逐像素计算颜色，采样纹理、计算光照、雾等。

## 常见变量

```glsl
// 顶点着色器
in vec3 a_Position;
out vec2 v_UV;

// 片元着色器
in vec2 v_UV;
uniform sampler2D u_MainTex;
out vec4 fragColor;
```

## 调试经验

1. 先输出法线、UV、世界坐标等可视化量，再查光照。
2. 参数不对劲时先怀疑颜色空间和矩阵顺序。
3. 能复现的最小场景最关键，不要对着大工程硬调。
