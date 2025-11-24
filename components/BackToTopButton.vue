<template>
  <button
    v-show="showButton"
    @click="scrollToTop"
    id="btn-back-to-top"
    class="btn btn-lg"
  >
    <i class="bi bi-arrow-up"></i>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const showButton = ref(false);

const handleScroll = () => {
  showButton.value = window.scrollY > 200;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
#btn-back-to-top {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 99;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.146);
  aspect-ratio: 1 / 1;
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: var(--main);
  color: var(--second);
}
</style>
