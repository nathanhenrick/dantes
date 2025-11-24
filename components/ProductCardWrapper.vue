  <template>
  <div id="product-card">
    <slot />
  </div>
</template>

<style>
  #product-card {
    width: fit-content;
  }
  #product-card div img {
    max-height: 16rem;
    max-width: 14rem;
    object-fit: cover;
    background-color: gray;
  }

  #product-card article {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 5rem;
    width: 100%;
    background-color: var(--second);
    padding: 6px;
  }

  #product-card article h1 {
    font-size: 1rem;
  }

  #product-card article h2 {
    font-size: 1.25rem;
  }
</style>