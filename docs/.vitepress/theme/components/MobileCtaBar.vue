<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const show = ref(false)
let handler = null

onMounted(() => {
  handler = () => { show.value = window.scrollY > 640 }
  handler()
  window.addEventListener('scroll', handler, { passive: true })
})
onUnmounted(() => { if (handler) window.removeEventListener('scroll', handler) })
</script>

<template>
  <div class="lp-mobile-cta" :class="{ 'is-on': show }">
    <div class="lp-mobile-cta-txt">
      <b>《思维重构》¥99</b>
      <span>电子书 · 2–12 小时邮件发货</span>
    </div>
    <a class="lp-btn lp-btn-primary" href="#price">立即购买</a>
  </div>
</template>
