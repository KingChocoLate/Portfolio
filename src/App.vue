<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-vue-next'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ResearchSection from './components/ResearchSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import { profile } from './data/portfolio'

const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
const storageKey = 'sophat-portfolio-theme'
let followSystem = true
let initial = systemTheme.matches ? 'dark' : 'light'
try {
  const saved = localStorage.getItem(storageKey)
  if (saved === 'light' || saved === 'dark') {
    initial = saved
    followSystem = false
  }
} catch { /* The button still works for this visit. */ }

const theme = ref(initial)
function applyTheme(mode) {
  theme.value = mode
  document.documentElement.dataset.theme = mode
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = mode === 'dark' ? '#19222b' : '#f4f6f6'
}
function toggleTheme() {
  followSystem = false
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  try { localStorage.setItem(storageKey, theme.value) } catch { /* Session only. */ }
}
function systemChanged(event) {
  if (followSystem) applyTheme(event.matches ? 'dark' : 'light')
}
applyTheme(initial)
systemTheme.addEventListener('change', systemChanged)
onBeforeUnmount(() => systemTheme.removeEventListener('change', systemChanged))
</script>

<template>
  <div class="portfolio" :data-theme="theme">
    <a class="skip" href="#about">Skip to main content</a>
    <NavBar :theme="theme" @toggle-theme="toggleTheme" />
    <main>
      <HeroSection />
      <ResearchSection />
      <ProjectsSection />
    </main>
    <footer id="contact">
      <div class="wrap">
        <div class="footer-content">
          <div>
            <h2>Contact</h2>
            <p>I’m looking for a computer vision research internship in 2027.</p>
          </div>
          <a class="mail" :href="'mailto:' + profile.email"><Mail />{{ profile.email }}</a>
        </div>
        <div class="footer-end">
          <span>{{ profile.name }}</span>
          <a :href="profile.github"><Github />GitHub</a>
          <a :href="profile.linkedin"><Linkedin />LinkedIn</a>
          <a class="back" href="#about">Back to top <ArrowUp /></a>
        </div>
      </div>
    </footer>
  </div>
</template>
