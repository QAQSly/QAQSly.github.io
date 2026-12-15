<script setup lang="ts">
import Giscus from '@giscus/vue'
import { useData } from 'vitepress'

// repoId 已经按 QAQSly/QAQSly.github.io 的仓库 node_id 填好。
// 还需要：
//   1. 仓库 Settings → Features → 勾选 Discussions
//   2. 给仓库安装 giscus app（https://github.com/apps/giscus）
//   3. 打开 https://giscus.app ，填 QAQSly/QAQSly.github.io，选一个 Discussions 分类，
//      把生成的 category / categoryId 抄到下面（categoryId 形如 DIC_xxx）。
const repo = 'QAQSly/QAQSly.github.io'
const repoId = 'R_kgDOOWXvLA'
const category = 'Announcements' // TODO
const categoryId = 'TODO_CATEGORY_ID' // TODO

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
    input-position="top"
    :theme="isDark ? 'dark' : 'light'"
    lang="zh-CN"
    loading="lazy"
    :key="isDark ? 'dark' : 'light'"
  />
</template>
