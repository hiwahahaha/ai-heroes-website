<script setup>
import { anchors } from '../../data/site.js'
</script>

<template>
  <nav class="lp-anchor" aria-label="本页导航">
    <div class="lp-wrap lp-anchor-inner">
      <a v-for="a in anchors" :key="a.id" :href="'#' + a.id">{{ a.text }}</a>
      <a class="lp-anchor-buy" href="#price">立即购买 ¥99</a>
    </div>
  </nav>
</template>
