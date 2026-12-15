<script setup lang="ts">
import Giscus from '@giscus/vue'
import { useData } from 'vitepress'

// 值来自 https://giscus.app 对 QAQSly/QAQSly.github.io 生成的配置
const repo = 'QAQSly/QAQSly.github.io'
const repoId = 'R_kgDOOWXvLA'
const category = 'Announcements'
const categoryId = 'DIC_kwDOOWXvLM4DNgfw'

const { isDark } = useData()
</script>

<template>
  <Giscus
    id="comments"
    :repo="repo"
    :repo-id="repoId"
    :category="category"
    :category-id="categoryId"
    mapping="pathname"
    strict="0"
    reactions-enabled="1"
    emit-metadata="0"
    input-position="bottom"
    :theme="isDark ? 'dark' : 'light'"
    lang="zh-CN"
    loading="lazy"
    :key="isDark ? 'dark' : 'light'"
  />
</template>
