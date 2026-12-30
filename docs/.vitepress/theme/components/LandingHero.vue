<script setup>
import { hero } from '../../data/site.js'
</script>

<template>
  <section class="lp-hero">
    <div class="lp-wrap lp-hero-grid">
      <div class="lp-hero-copy">
        <p class="lp-eyebrow">{{ hero.eyebrow }}</p>
        <h1 class="lp-h1">{{ hero.h1 }}</h1>
        <p class="lp-sub">{{ hero.sub }}</p>
        <div class="lp-ctas">
          <a class="lp-btn lp-btn-primary lp-btn-lg" :href="hero.ctas[0].href">{{ hero.ctas[0].text }}</a>
          <a class="lp-btn lp-btn-ghost" :href="hero.ctas[1].href">{{ hero.ctas[1].text }}</a>
        </div>
        <ul class="lp-hero-points">
          <li v-for="p in hero.points" :key="p">{{ p }}</li>
        </ul>
      </div>
      <div class="lp-hero-art">
        <img :src="hero.image" alt="AI 时代：从一本书里长出的神经网络" width="1536" height="1024" fetchpriority="high" />
        <span class="lp-cover-chip">《思维重构》</span>
      </div>
    </div>
    <div class="lp-hero-stats">
      <div class="lp-wrap lp-stats-grid">
        <div v-for="s in hero.stats" :key="s.label"><b>{{ s.value }}</b><span>{{ s.label }}</span></div>
      </div>
    </div>
  </section>
</template>
