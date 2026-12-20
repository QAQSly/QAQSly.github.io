<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import Giscus from '../components/Giscus.vue'
import NoteCatalog from '../components/NoteCatalog.vue'
import { data as notes } from '../data/notes.data'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <Layout>
    <template #home-hero-info-after>
      <p class="home-topics">{{ notes.categories.filter(category => category.name).map(category => category.title).join(' / ') }}</p>
    </template>
    <template #home-features-after>
      <NoteCatalog home />
    </template>
    <template #doc-after>
      <div v-if="frontmatter.comments !== false" class="giscus-wrapper">
        <Giscus />
      </div>
    </template>
  </Layout>
</template>
