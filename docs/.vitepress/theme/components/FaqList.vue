<script setup>
import { faq } from '../../data/site.js'
</script>

<template>
  <section id="faq" class="lp-sec lp-sec--dark">
    <div class="lp-wrap">
      <header class="lp-head lp-head--center">
        <p class="lp-kicker">常见问题</p>
        <h2 class="lp-h2">买之前你想问的</h2>
      </header>
      <div class="lp-faq">
        <details v-for="f in faq" :key="f.q" class="lp-faq-item">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
      <div class="lp-final">
        <a class="lp-btn lp-btn-primary lp-btn-lg" href="#price">立即购买《思维重构》¥99</a>
        <p class="lp-final-links">
          <a href="/about/">关于我们</a> · <a href="/insights/">AI 洞察</a> · <a href="/books/">书籍作品</a> · <a href="/purchase/">购买与发货</a> · <a href="/tech/">技术服务</a>
        </p>
      </div>
    </div>
  </section>
</template>
