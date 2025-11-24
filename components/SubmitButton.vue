<template>
  <button class="w-100">
    <slot />
  </button>
</template>

<style scoped>
button {
  border: none;
  padding: 0.5rem 0;
  background-color: var(--second);
  color: var(--main);
  font-weight: bold;
}
</style>
