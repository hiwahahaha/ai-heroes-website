<script setup>
import { thinkMethod, pillars, fit } from '../../data/site.js'
</script>

<template>
  <section class="lp-sec lp-sec--dark2">
    <div class="lp-wrap">
      <div class="lp-split">
        <div class="lp-split-copy">
          <p class="lp-kicker">{{ thinkMethod.kicker }}</p>
          <h2 class="lp-h2">{{ thinkMethod.h2 }}</h2>
          <p class="lp-sub">{{ thinkMethod.sub }}</p>
          <div class="lp-values">
            <div v-for="v in thinkMethod.values" :key="v.title" class="lp-value">
              <span class="lp-value-icon">{{ v.icon }}</span>
              <b>{{ v.title }}</b>
              <span>{{ v.text }}</span>
            </div>
          </div>
          <a class="lp-btn lp-btn-primary" href="#price">读《思维重构》¥99</a>
        </div>
        <figure class="lp-art">
          <img :src="thinkMethod.image" alt="思维重构：七根支柱" loading="lazy" width="1024" height="1024" />
        </figure>
      </div>

      <div class="lp-pillars">
        <div v-for="p in pillars" :key="p.key" class="lp-pillar">
          <span class="lp-pillar-key">{{ p.key }}</span>
          <b>{{ p.name }}</b>
          <p>{{ p.text }}</p>
        </div>
      </div>

      <div class="lp-fit">
        <div class="lp-fit-col">
          <h3>适合谁读</h3>
          <ul><li v-for="x in fit.yes" :key="x">{{ x }}</li></ul>
        </div>
        <div class="lp-fit-col lp-fit-no">
          <h3>不适合谁</h3>
          <ul><li v-for="x in fit.no" :key="x">{{ x }}</li></ul>
        </div>
      </div>
    </div>
  </section>
</template>
