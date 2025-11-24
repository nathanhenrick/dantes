<template>
  <main class="content pt-3">
    <div class="row w-100">
      <section class="filterContainer col-md-2 h-100">
        <h2 class="fw-bold title">Filtro</h2>
        <div class="">
          <button
            class="d-flex py-1 dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="true"
            v-for="(filter, key) in state.filters"
            :key="key"
            @click="toggle(key)"
          >
            <p>{{ filter.label }}</p>
            <i
              class="bi ms-2"
              :class="filter.open ? 'bi-chevron-down' : 'bi-chevron-up'"
            ></i>
          </button>
        </div>
      </section>

      <section class="col-md-10">
        <div class="showcase">
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
          <ProductCardWrapper>
            <div class="position-relative">
              <ProductCardProm>14%</ProductCardProm>
              <NuxtImg
                src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                alt="Teste de produto"
              />
            </div>
            <article>
              <h1>Nome do Produto</h1>
              <h2>R$ 00,00</h2>
            </article>
          </ProductCardWrapper>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
const state = reactive({
  filters: {
    genero: { label: "Gênero", open: false },
    categorias: { label: "Categorias", open: false },
    tamanho: { label: "Tamanho", open: false },
    preco: { label: "Preço", open: false },
  },
});

type FilterKey = "genero" | "categorias" | "tamanho" | "preco";

const toggle = (key: FilterKey) => {
  state.filters[key].open = !state.filters[key].open;
};
</script>

<style scoped>
.title {
  font-size: 20px;
  letter-spacing: 1px;
}

.filterContainer i {
  cursor: pointer;
}

.filterContainer p {
  margin: 0;
}

.filterContainer article {
  border-top: 1px solid rgba(0, 0, 0, 0.15);
  justify-content: space-between;
}

.showcase {
  display: flex;
  flex-wrap: wrap;
  justify-content: end;
  gap: 1rem;
}
</style>
