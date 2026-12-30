<script setup>
import { price } from '../../data/site.js'
</script>

<template>
  <section id="price" class="lp-sec lp-sec--light">
    <div class="lp-wrap">
      <header class="lp-head lp-head--center">
        <p class="lp-kicker">{{ price.kicker }}</p>
        <h2 class="lp-h2">{{ price.h2 }}</h2>
      </header>
      <div class="lp-price-grid">
        <div class="lp-price-card">
          <p class="lp-price-name">{{ price.name }}</p>
          <div class="lp-price-num"><span class="lp-cur">¥</span>{{ price.amount }}</div>
          <p class="lp-price-note">{{ price.note }}</p>
          <p class="lp-promo">{{ price.promo }}</p>
          <ul class="lp-rights"><li v-for="r in price.rights" :key="r">{{ r }}</li></ul>
          <div class="lp-trust"><span v-for="t in price.trust" :key="t">{{ t }}</span></div>
          <a class="lp-btn lp-btn-primary lp-btn-lg" :href="price.pays[0].href" target="_blank" rel="noopener">打开购买表单 →</a>
          <a class="lp-link" :href="price.detailLink.href">{{ price.detailLink.text }}</a>
        </div>
        <div class="lp-pays">
          <div v-for="p in price.pays" :key="p.title" class="lp-pay">
            <h3>{{ p.title }}</h3>
            <p>{{ p.text }}</p>
            <a class="lp-btn lp-btn-ghost" :href="p.href" target="_blank" rel="noopener">{{ p.cta }}</a>
          </div>
          <figure class="lp-qr">
            <img :src="price.qr" alt="微信 StarSeaGo 二维码" width="240" height="240" loading="lazy" />
            <figcaption>微信 StarSeaGo</figcaption>
          </figure>
        </div>
      </div>
      <blockquote class="lp-quote">{{ price.quote }}</blockquote>
    </div>
  </section>
</template>
