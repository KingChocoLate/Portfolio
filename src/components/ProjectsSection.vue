<script setup>
defineProps({
  experiments: {
    type: Array,
    required: true
  },
  projects: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section id="projects" class="section-pad soft-section">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Selected work</p>
        <h2>Projects &amp; experiments</h2>
      </div>

      <h3>Learning deep learning by building</h3>
      <p class="project-desc">
        Before my helmet detection internship, I completed a deep learning bootcamp and built these two projects to get comfortable with PyTorch beyond following tutorials.
      </p>
      <div class="project-list">
        <article v-for="experiment in experiments" :key="experiment.title" class="project-card">
          <div class="project-top">
            <div>
              <h3>{{ experiment.title }}</h3>
              <p>{{ experiment.subtitle }}</p>
            </div>
          </div>
          <p class="project-desc">{{ experiment.description }}</p>
          <p class="project-desc">{{ experiment.learning }}</p>
          <div v-if="experiment.images" class="research-images experiment-images">
            <figure v-for="figure in experiment.images" :key="figure.src">
              <img :src="figure.src" :alt="figure.alt" loading="lazy" />
              <figcaption><span>{{ figure.caption }}</span></figcaption>
            </figure>
          </div>
          <div class="tag-row">
            <span v-for="tech in experiment.stack" :key="tech">{{ tech }}</span>
          </div>
        </article>
      </div>

      <h3 class="other-projects-heading">Software projects</h3>
      <div class="project-list">
        <article v-for="project in projects" :key="project.title" class="project-card">
          <div class="project-top">
            <div>
              <h3>{{ project.title }}</h3>
              <p>{{ project.subtitle }}</p>
            </div>
            <span>{{ project.period }}</span>
          </div>
          <p class="project-desc">{{ project.description }}</p>
          <div class="tag-row">
            <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
          </div>
          <div v-if="project.link" class="project-actions">
            <a
              class="btn secondary"
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View project
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
