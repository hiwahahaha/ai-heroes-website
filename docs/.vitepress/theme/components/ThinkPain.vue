<script setup>
import { thinkPain } from '../../data/site.js'
</script>

<template>
  <section id="think" class="lp-sec lp-sec--dark">
    <div class="lp-wrap">
      <header class="lp-head">
        <p class="lp-kicker">{{ thinkPain.kicker }}</p>
        <h2 class="lp-h2">{{ thinkPain.h2 }}</h2>
        <p class="lp-sub">{{ thinkPain.sub }}</p>
      </header>
      <div class="lp-grid lp-grid-4">
        <article v-for="it in thinkPain.items" :key="it.title" class="lp-card">
          <img :src="it.img" :alt="it.title" loading="lazy" width="1024" height="768" />
          <h3>{{ it.title }}</h3>
          <p>{{ it.text }}</p>
        </article>
      </div>
      <p class="lp-turn">{{ thinkPain.turn }}</p>
    </div>
  </section>
</template>
