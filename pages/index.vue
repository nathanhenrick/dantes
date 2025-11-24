<template>
  <main>
    <section
      class="content hero d-flex justify-content-between align-items-center"
    >
      <h1>Na moda com <span class="d-block">IDENTIDADE</span></h1>
      <MainButton>Comprar</MainButton>
    </section>

    <section class="content">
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

      <SecondButton class="d-flex justify-content-center">Vitrine</SecondButton>
    </section>

    <section
      class="accessories d-flex justify-content-end align-items-center flex-column"
    >
      <h1>ACESSÓRIOS</h1>
      <MainButton>Comprar</MainButton>
    </section>

    <section class="chooseCategory">
      <h1>Compre por categoria</h1>
      <div>
        <article id="man">
          <CategoryButton> Homens </CategoryButton>
        </article>
        <article id="woman">
          <CategoryButton> Mulheres </CategoryButton>
        </article>
      </div>
    </section>

    <article id="animatedStripe">
      <div class="marquee">
        <span>Não seguimos tendências — criamos identidade.</span>
        <span>Não seguimos tendências — criamos identidade.</span>
      </div>
    </article>
  </main>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'home'
})

</script>
<style scoped>

.showcase {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin: 3rem 8rem;
}

.hero {
  background-image: url("/images/hero.jpg");
  background-size: cover;
  height: 100vh;
  width: auto;
}

.hero h1 {
  color: var(--white);
  font-size: 3.5rem;
}

.hero h1 > span {
  color: var(--second);
}

.accessories {
  background-image: url("images/accessorie.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  height: 100vh;
  padding: 1.5rem 0;
}

.accessories h1 {
  color: var(--second);
  text-shadow: 1px 3px 0px var(--main);
  font-weight: 900;
  font-size: 3rem;
  letter-spacing: 2%;
  margin-bottom: 1.5rem;
}

.chooseCategory {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 1rem 0;
}

.chooseCategory h1 {
  font-size: 22px;
  margin-bottom: 1rem;
  text-align: center;
}

.chooseCategory div {
  display: flex;
  flex: 1;
  justify-content: space-evenly;
}

.chooseCategory div > article {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 2rem;
}

.chooseCategory #man {
  background-image: url("/images/manBuy.jpg");
}

.chooseCategory #woman {
  background-image: url("/images/womanBuy.jpg");
}

.chooseCategory #man,
.chooseCategory #woman {
  width: 518px;
  background-size: cover;
}

#animatedStripe {
  color: var(--second);
  background-color: var(--main);
  overflow: hidden;
  white-space: nowrap;
  overflow-x: hidden;
}

.marquee {
  display: flex;
  width: max-content;
  animation: scroll 8s linear infinite;
}

.marquee span {
  flex-shrink: 0;
  padding-right: 6rem;
  font-size: 7.5rem;
  font-weight: 700;
  white-space: nowrap;
}

@keyframes scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>