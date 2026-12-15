---
title: RendererFeature
---

# RendererFeature

RendererFeature 是 Unity 的 **Scriptable Render Pipeline (SRP)** 提供的一个扩展机制，允许在渲染管线的特定阶段插入自定义渲染逻辑，实现自定义渲染效果，而不需要修改或重写整个渲染管线。

## 典型用途

- 屏幕后处理（描边、模糊、色调映射）
- 额外的渲染 Pass（轮廓光、深度预渲染）
- 自定义阴影/特殊对象渲染

## 关键接口

```csharp
public class MyFeature : ScriptableRendererFeature
{
    public override void Create() { /* 创建 Pass */ }

    public override void AddRenderPasses(
        ScriptableRenderer renderer, ref RenderingData data)
    {
        // 按条件注入 Pass
    }
}
```

## 注意

- 不同 URP 版本接口有差异（`Execute` 的参数、RTHandle 等），升级时先看版本差异。
- RendererFeature 只影响绑定了它的 Renderer，记得在 URP Asset 里指定 Renderer。
