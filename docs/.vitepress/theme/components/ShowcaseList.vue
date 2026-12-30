<script setup>
import { showcase } from '../../data/site.js'
</script>

<template>
  <div class="sc-list">
    <div v-for="it in showcase" :key="it.no" class="sc-item">
      <div class="sc-copy">
        <div class="sc-head"><span class="sc-no">{{ it.no }}</span><span class="sc-title">{{ it.title }}</span></div>
        <div class="sc-desc">{{ it.desc }}</div>
      </div>

      <div class="sc-media">
        <template v-if="it.media.kind === 'video'">
          <video
            class="sc-video"
            controls
            preload="metadata"
            playsinline
            draggable="false"
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            disableRemotePlayback
            @contextmenu.prevent
            @dragstart.prevent
            :poster="it.media.poster"
          >
            <source :src="it.media.src" type="video/mp4" />
            你的浏览器不支持视频播放，可<a :href="it.media.src">直接下载视频</a>。
          </video>
        </template>

        <template v-else-if="it.media.kind === 'file'">
          <a class="sc-file" :href="it.media.src" :download="it.media.name">
            <span class="sc-file-icon" aria-hidden="true">📊</span>
            <span class="sc-file-meta">
              <b>{{ it.media.name }}</b>
              <small>{{ it.media.note }}</small>
            </span>
          </a>
        </template>

        <template v-else-if="it.media.kind === 'chips'">
          <div class="sc-chips">
            <span v-for="c in it.media.chips" :key="c">{{ c }}</span>
          </div>
        </template>

        <template v-else-if="it.media.kind === 'site'">
          <a class="sc-site" :href="it.media.href" target="_blank" rel="noopener">
            <img :src="it.media.src" :alt="it.media.label" width="56" height="56" loading="lazy" />
            <span class="sc-site-meta">
              <b>{{ it.media.label }}</b>
              <small>{{ it.media.note }}</small>
            </span>
          </a>
        </template>
      </div>
    </div>
  </div>
</template>
