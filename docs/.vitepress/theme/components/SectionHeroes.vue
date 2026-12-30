<script setup>
import { timeline, figures, versions, recommend } from '../../data/site.js'
</script>

<template>
  <section id="heroes" class="lp-sec lp-sec--warm">
    <div class="lp-wrap">
      <header class="lp-head">
        <p class="lp-kicker">AI名人传</p>
        <h2 class="lp-h2">AI 是谁造的？从图灵到今天</h2>
        <p class="lp-sub">以人物为线索、以故事为载体，讲 AI 从图灵到 GPT 的史诗历程。大人可以读，孩子也能读——认识那些造出 AI 的人，也就看懂了 AI 从哪里来、要往哪里去。</p>
      </header>

      <ol class="lp-tl">
        <li v-for="t in timeline" :key="t.year">
          <span class="lp-tl-year">{{ t.year }}</span>
          <b>{{ t.title }}</b>
          <p>{{ t.text }}</p>
        </li>
      </ol>

      <div class="lp-grid lp-grid-5 lp-figures">
        <figure v-for="f in figures" :key="f.name" class="lp-fig">
          <img :src="f.img" :alt="f.name" loading="lazy" width="768" height="768" />
          <figcaption><b>{{ f.name }}</b><span>{{ f.text }}</span></figcaption>
        </figure>
      </div>

      <div class="lp-ctas lp-ctas--center">
        <a class="lp-btn lp-btn-primary" href="/books/pro/">免费试读 Pro 版 3 章</a>
        <a class="lp-btn lp-btn-ghost" href="/books/pro-a/">ProA 版 14 章全文</a>
        <a class="lp-btn lp-btn-ghost" href="/books/">全部版本 →</a>
      </div>

      <h3 class="lp-h3">五个版本，一次看清</h3>
      <div class="lp-table-wrap">
        <table class="lp-table">
          <thead>
            <tr><th>版本</th><th>价格</th><th>风格</th><th>适合人群</th><th>内容</th></tr>
          </thead>
          <tbody>
            <tr v-for="v in versions" :key="v.name">
              <td data-label="版本"><b>{{ v.name }}</b></td>
              <td class="lp-td-price" data-label="价格">{{ v.price }}</td>
              <td data-label="风格">{{ v.style }}</td>
              <td data-label="适合人群">{{ v.who }}</td>
              <td data-label="内容">{{ v.content }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="lp-recommend">{{ recommend }}</p>
    </div>
  </section>
</template>
