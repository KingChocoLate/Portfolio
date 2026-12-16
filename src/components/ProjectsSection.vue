<script setup>
import { ArrowUpRight, ChevronDown } from 'lucide-vue-next'
import { projects } from '../data/portfolio'
import FigureViewer from './FigureViewer.vue'
</script>

<template>
  <section id="projects" class="wrap section" aria-labelledby="projects-title">
    <h2 class="ruled" id="projects-title">Selected projects</h2>
    <article v-for="item in projects" :key="item.title" class="project">
      <div>
        <h3>{{ item.title }}</h3>
        <p class="sub">{{ item.meta }}</p>
      </div>
      <div>
        <p>{{ item.detail }}</p>
        <div class="links">
          <a :href="item.link" :aria-label="'View code for ' + item.title">Code <ArrowUpRight /></a>
          <details v-if="item.plots">
            <summary>Evaluation plots <ChevronDown /></summary>
            <div class="more plots">
              <FigureViewer v-for="plot in item.plots" :key="plot.src" v-bind="plot">
                <img :src="plot.src" :alt="plot.alt" loading="lazy" />
              </FigureViewer>
            </div>
          </details>
        </div>
      </div>
    </article>
    <div class="education">
      <h2 class="ruled">Education</h2>
      <div class="degree">
        <h3>Institute of Technology of Cambodia</h3>
        <p>Engineering Degree in Information and Communication<br>
        Major in Computer Science</p>
        <span>Expected July 2027</span>
      </div>
    </div>
  </section>
</template>
