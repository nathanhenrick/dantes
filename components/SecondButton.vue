<template>
  <div>
    <button class=" px-4 py-2">
      <slot />
    </button>
  </div>
</template>

<style scoped>
  button {
    background-color: var(--main);
    color: var(--second);
    text-transform: uppercase;
    font-size: 18px;
    font-weight: 500;
    border: none;
  }
</style>