---
title: 渲染管线
---

# 渲染管线

## 应用阶段

- **视锥剔除（Frustum Culling）**：只处理摄像机看得到的物体，减少几何阶段的处理量。
- 跳过剔除会提交更多无效的 DrawCall，CPU 和 GPU 都会更累。

## 顶点变换

从模型空间到裁剪空间的三个矩阵：

| 矩阵 | 作用 |
|---|---|
| Model | 模型空间 → 世界空间 |
| View | 世界空间 → 摄像机空间 |
| Projection | 摄像机空间 → 投影/裁剪空间，定义视锥体 |

## 光栅化与屏幕映射

- NDC 的 Y 轴向上，屏幕坐标 Y 轴向下，所以屏幕映射时要翻转 Y。

## 参考

- [LearnOpenGL - Rendering Pipeline](https://learnopengl.com/)
- [Unity 渲染管线文档](https://docs.unity.cn/cn/2022.3/Manual/RenderPipeline.html)
