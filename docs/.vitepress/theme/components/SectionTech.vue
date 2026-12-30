<script setup>
import { scenes, services } from '../../data/site.js'
</script>

<template>
  <section id="tech" class="lp-sec lp-sec--teal">
    <div class="lp-wrap">
      <header class="lp-head">
        <p class="lp-kicker">技术服务</p>
        <h2 class="lp-h2">AI 不止是聊天，它已经在这些地方干活</h2>
        <p class="lp-sub">不是概念演示——是把 AI 接到你现有的流程上，让人少做重复活、让事情真的推进。</p>
      </header>

      <div class="lp-grid lp-grid-5 lp-scenes">
        <article v-for="s in scenes" :key="s.title" class="lp-card lp-card--plain">
          <img :src="s.img" :alt="s.title" loading="lazy" width="1024" height="768" />
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>

      <h3 class="lp-h3">我们能提供的服务</h3>
      <div class="lp-grid lp-grid-4 lp-services">
        <div v-for="s in services" :key="s.title" class="lp-service">
          <span class="lp-service-icon">{{ s.icon }}</span>
          <b>{{ s.title }}</b>
          <p>{{ s.text }}</p>
        </div>
      </div>

      <div class="lp-tech-cta">
        <a class="lp-btn lp-btn-primary" href="/tech/">预约咨询 →</a>
        <span>或邮件 <a href="mailto:3472770851@qq.com">3472770851@qq.com</a></span>
      </div>
    </div>
  </section>
</template>
