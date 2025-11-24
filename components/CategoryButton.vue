<template>
  <div>
    <button class=" px-4 py-2">
      <slot />
    </button>
  </div>
</template>

<style scoped>
  button {
    background-color: var(--second);
    color: var(--main);
    text-transform: uppercase;
    font-size: 40px;
    font-weight: 700;
    border: none;
  }
</style>