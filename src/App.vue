<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FocusSection from './components/FocusSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ResearchSection from './components/ResearchSection.vue'
import EducationSection from './components/EducationSection.vue'
import ContactSection from './components/ContactSection.vue'
import { profile, focusAreas, projects, experiments, research, education } from './data/portfolio'
</script>

<template>
  <NavBar :name="profile.name" />
  <main>
    <HeroSection :profile="profile" />
    <ResearchSection :research="research" />
    <FocusSection :items="focusAreas" />
    <ProjectsSection :projects="projects" :experiments="experiments" />
    <EducationSection :education="education" />
    <ContactSection :profile="profile" />
  </main>
</template>
