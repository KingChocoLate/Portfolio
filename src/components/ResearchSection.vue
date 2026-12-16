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
        <p>I tested a YOLO11s detector trained on Indian traffic, then fine-tuned it on 160 Cambodian images. I compared both versions on the same 600 Cambodian images.</p>
        <p>Overall mAP50 rose from <strong>41.13% to 58.69%</strong>. The detector still missed about two in three uncovered heads.</p>
        <div class="links">
          <a :href="research.repo"><Github />View code</a>
          <details name="helmet-study">
            <summary>Study details <ChevronDown /></summary>
            <div class="more">
              <p>My supervisor was NOU Sotheany at ITC. The model scored 92.08% mAP50 on its Indian test set. I used 40 Cambodian images for validation, separate from the training and evaluation images.</p>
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
              <p>Some camera locations appeared in multiple splits. I’d like to repeat the comparison at new intersections and test whether overlapping crops help the model find distant riders.</p>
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
        <p>Does a model recognize an entire zebra crossing or only its painted stripes? I fine-tuned YOLO26n and YOLO26s on WalkScapes and compared them at input sizes of 640 and 1024 pixels using the same validation images.</p>
        <p>I also check how often each model labels risky areas as walkable. Next, I’ll compare the predictions with our team’s existing model and examine where they disagree.</p>
        <div class="links"><a :href="research.paths">Project notes <ArrowUpRight /></a></div>
      </div>
    </article>
  </section>
</template>
