<script setup>
defineProps({
  profile: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <section id="contact" class="section-pad contact-section">
    <div class="container contact-card">
      <div>
        <p class="eyebrow">Contact</p>
        <h2>Get in touch</h2>
        <p>I welcome conversations about computer vision and research internship opportunities.</p>
      </div>
      <div class="contact-actions">
        <a class="btn primary" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        <a class="btn secondary" :href="profile.github" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
  </section>
</template>
