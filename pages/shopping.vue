<template>
  <main style="padding-top: 20px">
    <nav aria-label="breadcrumb">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><NuxtLink to="/">Home</NuxtLink></li>
        <li class="breadcrumb-item">
          <NuxtLink to="/shopping">Carrinho de Compras</NuxtLink>
        </li>
      </ol>
    </nav>

    <div class="row">
      <section class="col-md-8">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Produto</th>
              <th scope="col">Quantidade</th>
              <th scope="col">Preço</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="d-flex">
                <NuxtImg
                  src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                  alt="Produto"
                  class="productImage"
                />
                <div class="d-flex flex-column mx-3">
                  <h2>Nome do Produto</h2>
                  <p>Tamanho: G</p>
                  <p>Cor: Bege</p>
                </div>
              </td>
              <td><input type="number" id="quantityProducts" value=1 /></td>
              <td>R$ 00,00</td>
            </tr>
            <tr>
              <td class="d-flex">
                <NuxtImg
                  src="https://static.sessionstore.com.br/public/session/imagens/produtos/media/tenis-feminino-vans-old-skool-color-theory-rhododenron-681bb9c30d5b9.jpg"
                  alt="Produto"
                  class="productImage"
                />
                <div class="d-flex flex-column mx-3">
                  <h2>Nome do Produto</h2>
                  <p>Tamanho: G</p>
                  <p>Cor: Bege</p>
                </div>
              </td>
              <td><input type="number" id="quantityProducts" value=1 /></td>
              <td>R$ 00,00</td>
            </tr>
          </tbody>
        </table>
        <button @click="backPage" class="border-0">Voltar</button>
      </section>

      <section class="col-md-4 d-flex flex-column align-items-center finalDatas">
        <article class="couponAndTransport">
          <label for="coupon">Tem um cupom?</label>
          <div class="input-group">
            <input type="text" id="coupon" placeholder="Cupom de desconto" />
            <button>
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
        </article>
        <article class="couponAndTransport">
          <div class="transportTitle d-flex">
            <label for="transport">
              <i class="bi bi-truck"></i>
              Calcular frete <span>*</span>
            </label>
          </div>
          <div class="input-group">
            <input type="text" id="transport" placeholder="Digite seu CEP" />
            <button>
              <i class="bi bi-arrow-right"></i>
            </button>
          </div>
          <p>Valor do Frete: R$ 00,00</p>
          <p>Prazo de Entrega: 0 dias</p>
        </article>

        <article class="d-flex flex-column">
          <div class="d-flex justify-content-between">
            <p>Produtos:</p>
            <p>R$ 00,00</p>
          </div>
          <div class="d-flex justify-content-between">
            <p>Frete:</p>
            <p>R$ 00,00</p>
          </div>
          <div class="d-flex justify-content-between">
            <p>Desconto:</p>
            <p>R$ 00,00</p>
          </div>
          <div id="totalPrice" class="d-flex justify-content-between fw-bold">
            <p>Total:</p>
            <p>R$ 00,00</p>
          </div>
        </article>

        <section class="w-100 d-flex justify-content-end align-items-center">
          <SecondButton class="finishShopping"> Finalizar compra </SecondButton>
        </section>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
const router = useRouter()

const backPage = () => {
  router.back()
}
</script>

<style scoped>
main {
  min-height: 80vh;
  padding: 0 3rem;
}

.productImage {
  width: 120px;
  aspect-ratio: 1 / 1;
  object-fit: contain;
}

h2,
label,
p {
  width: fit-content;
}

p {
  margin-bottom: 0;
}

h2 {
  font-size: 1.375rem;
}

h3 {
  font-size: 1.125rem;
}

input[type="number"] {
  width: 50%;
}

input {
  border: 1px solid var(--black);
  padding: 0.5rem;
}

button {
  background-color: transparent;
  color: var(--black);
  border: 1px solid var(--black);
}

.input-group button:hover {
  background-color: var(--black);
  color: var(--white);
}

.transportTitle span {
  color: var(--red);
}

article {
  background-color: white;
  padding: 1.5rem;
  margin-bottom: 0.5rem;
}

.input-group button {
  padding: 0 0.5rem;
}

.couponAndTransport {
  display: flex ;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.couponAndTransport div {
  display: flex;
  justify-content: center;
  margin-bottom: 0.25rem;
}

.finalDatas article {
  width: 100%;
}
</style>
