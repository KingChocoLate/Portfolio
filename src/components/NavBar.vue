<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FileText, Sun, Moon } from 'lucide-vue-next'
import { profile } from '../data/portfolio'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])

const sections = ['About', 'Research', 'Projects', 'Contact']
const active = ref('About')
let targets = []
function updateSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
  const section = targets.findLast(item => item.node.getBoundingClientRect().top <= 140)
  active.value = atEnd ? 'Contact' : section?.name ?? 'About'
}
onMounted(() => {
  targets = sections.map(name => ({ name, node: document.getElementById(name.toLowerCase()) }))
  updateSection()
  window.addEventListener('scroll', updateSection, { passive: true })
  window.addEventListener('resize', updateSection)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateSection)
  window.removeEventListener('resize', updateSection)
})
</script>

<template>
  <header>
    <nav class="wrap" aria-label="Main">
      <a class="mark" href="#about" aria-label="Sophat Odom, home">
        <svg width="46" height="38" viewBox="0 0 46 38" aria-hidden="true">
          <path d="M1 12V2h10M35 2h10v10M45 26v10H35M11 36H1V26" fill="none" stroke="currentColor" stroke-width="2"/>
          <text x="22" y="26" text-anchor="middle">SO</text>
        </svg>
      </a>
      <div class="nav-links">
        <a v-for="section in sections" :key="section" :href="'#' + section.toLowerCase()"
          :aria-current="active === section ? 'location' : undefined">{{ section }}</a>
      </div>
      <div class="nav-actions">
        <button type="button" class="theme-toggle"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="$emit('toggle-theme')">
          <Sun v-if="theme === 'dark'" aria-hidden="true" />
          <Moon v-else aria-hidden="true" />
        </button>
        <a class="cv" :href="profile.cv" target="_blank" rel="noopener" aria-label="View CV (PDF, new tab)">
          <FileText /> <span><span class="cv-verb">View </span>CV</span>
        </a>
      </div>
    </nav>
  </header>
</template>
