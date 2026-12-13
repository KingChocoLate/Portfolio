<script setup>
defineProps({
  research: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section id="research" class="section-pad soft-section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Research</p>
        <h2>What I have been working on</h2>
      </div>

      <div class="project-list">
        <article class="project-card research-card">
          <div class="project-top">
            <div>
              <h3>{{ research.helmet.title }}</h3>
              <p>{{ research.helmet.subtitle }}</p>
              <p>Supervisor: {{ research.helmet.supervisor }}</p>
            </div>
            <span>{{ research.helmet.period }}</span>
          </div>
          <h4>{{ research.helmet.question }}</h4>
          <p>{{ research.helmet.description }}</p>

          <div class="research-scores" aria-label="YOLO11s mAP50 results">
            <div v-for="score in research.helmet.scores" :key="score.label">
              <strong>{{ score.value }}</strong>
              <span>{{ score.label }}</span>
            </div>
          </div>
          <p class="metric-note">YOLO11s · mAP50</p>

          <h4>Looking at the same intersection</h4>
          <div class="research-images">
            <figure v-for="item in research.helmet.images" :key="item.title">
              <a :href="item.src" target="_blank" rel="noopener noreferrer">
                <img :src="item.src" :alt="item.alt" width="816" height="457" loading="lazy" />
              </a>
              <figcaption>
                <strong>{{ item.title }}</strong>
                <span>{{ item.caption }}</span>
              </figcaption>
            </figure>
          </div>
          <p class="metric-note">Blue: motorcycle with rider · Green: helmet · Orange: uncovered head. Both images use the same confidence threshold (0.25).</p>
          <p>{{ research.helmet.observation }}</p>
          <h4>What I would try next</h4>
          <p>{{ research.helmet.next }}</p>
          <a class="text-link" :href="research.helmet.link" target="_blank" rel="noopener noreferrer">Full experiments and images on GitHub ↗</a>
        </article>

        <article class="project-card research-card">
          <div class="project-top">
            <div>
              <h3>{{ research.segmentation.title }}</h3>
              <p>{{ research.segmentation.subtitle }}</p>
            </div>
            <span>{{ research.segmentation.period }}</span>
          </div>
          <p>{{ research.segmentation.description }}</p>
          <dl class="path-classes">
            <div v-for="item in research.segmentation.classes" :key="item.name">
              <dt>{{ item.name }}</dt>
              <dd>{{ item.examples }}</dd>
            </div>
          </dl>
          <p class="metric-note">{{ research.segmentation.note }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
