<template>
  <div id="product-prom">
    <div class="px-3 py-1">
      <slot />
    </div>
  </div>
</template>

<style>
  #product-prom {
    width: fit-content;
    background-color: var(--second);
    color: var(--main);
    text-transform: uppercase;
    font-size: 14px;
    font-weight: 700;
    border: none;

    position: absolute;
    top: 0;
    left: 0;
  }
</style>