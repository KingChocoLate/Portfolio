<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <section id="interests" class="section-pad">
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Research interests</p>
        <h2>What I want to explore</h2>
      </div>
      <div class="focus-grid">
        <article v-for="item in items" :key="item.title" class="focus-card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
