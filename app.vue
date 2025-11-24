<template>
  <div>
    <NuxtLoadingIndicator color="var(--second)" />
    <NuxtLayout>
      <NuxtPage />
      <Footer />
    </NuxtLayout>
    <BackToTopButton />
  </div>
</template>

<script setup lang="ts">
import { useSeoMeta } from "nuxt/app";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

useSeoMeta({
  title: "Dantès",
  description: "Não seguimos tendências — criamos identidade.",
});
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
