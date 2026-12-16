<script setup>
import { ref, computed } from 'vue'
import { ArrowUpRight, ChevronDown, Github } from 'lucide-vue-next'
import { research } from '../data/portfolio'
import FigureViewer from './FigureViewer.vue'

const selected = ref(1)
const frame = computed(() => research.frames[selected.value])
const mask = ref(false)
const sketchAlt = 'Street sketch and proposed surface labels for pedestrian-path segmentation'
</script>

<template>
  <section id="research" class="wrap section" aria-labelledby="research-title">
    <h2 id="research-title" class="ruled">Research</h2>
    <article id="helmet" class="study">
      <div class="study-heading">
        <p class="meta">ITC research internship <span>Jul – Sep 2026</span></p>
        <h3>Helmet detection in Cambodian traffic</h3>
      </div>
      <figure class="study-figure">
        <FigureViewer :src="frame.src" :alt="frame.alt">
          <img class="traffic" width="816" height="457" :src="frame.src" :alt="frame.alt" />
        </FigureViewer>
        <div class="switches" role="group" aria-label="Compare detections on the same frame">
          <button v-for="(f, i) in research.frames" :key="f.title" :aria-pressed="selected === i"
            @click="selected = i">{{ f.title }}</button>
        </div>
        <figcaption aria-live="polite">{{ frame.caption }}</figcaption>
      </figure>
      <div class="study-copy">
        <p>I investigated whether a YOLO11s detector trained on Indian traffic images could generalize to Cambodian traffic. I fine-tuned the model on 160 Cambodian images and evaluated both versions on the same 600 images.</p>
        <p>Overall mAP50 increased from <strong>41.13% to 58.69%</strong>. However, the fine-tuned model still missed about two in three uncovered heads.</p>
        <div class="links">
          <a :href="research.repo"><Github />View code</a>
          <details name="helmet-study">
            <summary>Study details <ChevronDown /></summary>
            <div class="more">
              <p>I conducted this study under the supervision of NOU Sotheany at ITC. The original model achieved 92.08% mAP50 on the Indian test set. For fine-tuning, I used 160 Cambodian images for training and 40 for validation, separate from the 600 evaluation images.</p>
              <table>
                <caption>Cambodian evaluation set, 600 images</caption>
                <thead><tr><th scope="col">Metric</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                <tbody>
                  <tr v-for="row in research.metrics" :key="row[0]">
                    <th scope="row">{{ row[0] }}</th><td>{{ row[1] }}</td><td>{{ row[2] }}</td>
                  </tr>
                </tbody>
              </table>
              <p>In the intersection example, blue boxes mark motorcycles with riders, green marks helmets and orange marks uncovered heads. Both predictions use a confidence threshold of 0.25.</p>
              <p>Some camera locations appeared in more than one data split. I would like to evaluate the model at new intersections to see how well it performs in unfamiliar traffic scenes.</p>
              <div class="links"><a :href="research.method">Method <ArrowUpRight /></a><a :href="research.results">Scores (CSV) <ArrowUpRight /></a></div>
            </div>
          </details>
        </div>
      </div>
    </article>
    <article class="study" id="segmentation">
      <div class="study-heading">
        <p class="meta">LBE/JICA project at ITC <span>Oct 2026 – present</span></p>
        <h3>Pedestrian-path segmentation</h3>
      </div>
      <figure class="study-figure">
        <FigureViewer src="/walk.png" :alt="sketchAlt">
          <span class="sketch" :class="{ mask }">
            <img src="/walk.png" width="1440" height="402" :alt="mask ? 'Proposed mask for the crossing and sidewalks' : 'Illustration of a street with a pedestrian crossing'" />
          </span>
        </FigureViewer>
        <div class="switches" role="group" aria-label="Illustration of proposed classes">
          <button :aria-pressed="!mask" @click="mask = false">Street sketch</button>
          <button :aria-pressed="mask" @click="mask = true">Proposed labels</button>
        </div>
        <figcaption aria-live="polite">
          <span v-if="!mask">Illustration of a pedestrian crossing.</span>
          <span v-else class="legend"><span>Walkable</span><span>Risky</span><span>Non-walkable</span></span>
        </figcaption>
      </figure>
      <div class="study-copy">
        <p>I’m responsible for the YOLO segmentation experiments in our research team. I fine-tuned YOLO26n and YOLO26s on WalkScapes to distinguish walkable, risky and non-walkable surfaces.</p>
        <p>I compared both models at input sizes of 640 and 1024 pixels using the same validation images. I pay particular attention to how often risky areas, such as roads and bike paths, are classified as walkable.</p>
        <p>Next, I plan to evaluate the models on our team’s dataset and investigate how to improve their performance on edge devices.</p>
        <div class="links"><a :href="research.paths">Project notes <ArrowUpRight /></a></div>
      </div>
    </article>
  </section>
</template>
