<script setup>
import { Github, Linkedin, Mail, MapPin } from 'lucide-vue-next'
import portrait from '../assets/profile.jpg'
import { profile } from '../data/portfolio'
</script>

<template>
  <section id="about" aria-labelledby="name">
    <div class="wrap intro">
      <div class="identity">
        <h1 id="name">{{ profile.name }}</h1>
        <p class="field">Computer Vision &amp; Visual Computing</p>
      </div>
      <figure class="portrait">
        <div class="photo"><img :src="portrait" width="1050" height="1380" :alt="profile.name" /></div>
        <figcaption><MapPin />{{ profile.location }}</figcaption>
      </figure>
      <div class="bio">
        <p>I’m a final-year computer science student at the <strong>Institute of Technology of Cambodia</strong>. During my internship, I worked on helmet detection in Cambodian traffic. I’m now comparing models that identify pedestrian paths.</p>
        <p>I’m also learning camera geometry. I want to understand how to estimate an object’s 3D position and orientation from a single image.</p>
        <div class="links">
          <a :href="'mailto:' + profile.email"><Mail />Email</a>
          <a :href="profile.github"><Github />GitHub</a>
          <a :href="profile.linkedin"><Linkedin />LinkedIn</a>
        </div>
      </div>
    </div>
  </section>
</template>
