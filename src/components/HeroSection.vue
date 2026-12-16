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
        <p class="field">Computer Vision</p>
      </div>
      <figure class="portrait">
        <div class="photo"><img :src="portrait" width="1050" height="1380" :alt="profile.name" /></div>
        <figcaption><MapPin />{{ profile.location }}</figcaption>
      </figure>
      <div class="bio">
        <p>I’m a final-year computer science student at the <strong>Institute of Technology of Cambodia</strong>. During my internship, I investigated how well a helmet detector trained on Indian traffic images performed in Cambodia. I’m currently working on pedestrian path segmentation as part of an LBE/JICA research project.</p>
        <p>I’m interested in how an object’s 3D position and orientation can be estimated from a single image, particularly when only part of the object is visible.</p>
        <div class="links">
          <a :href="'mailto:' + profile.email"><Mail />Email</a>
          <a :href="profile.github"><Github />GitHub</a>
          <a :href="profile.linkedin"><Linkedin />LinkedIn</a>
        </div>
      </div>
    </div>
  </section>
</template>
