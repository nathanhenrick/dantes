<template>
  <footer class="row" >
    <section id="newsletter">
        <h1>Fique por dentro</h1>
        <div id="subtitle">
          <h2>
            Quer ser o <span>primeiro</span> a saber sobre
            <span>novidades</span>? Assine nosso <span>newsletter</span>
          </h2>
        </div>
        <div class="d-flex gap-3 my-3">
          <label>
            <input type="radio" name="gender" value="man" /> Homem
          </label>
          <label>
            <input type="radio" name="gender" value="woman" /> Mulher
          </label>
          <label>
            <input type="radio" name="gender" value="both" /> Ambos
          </label>
        </div>
        <div class="d-flex flex-nowrap">
          <div class="form-floating mb-3">
            <input
              type="email"
              class="form-control"
              id="floatingInput"
              placeholder="name@example.com"
            />
            <label for="floatingInput">Email address</label>
          </div>
          <button id="sendNewsletter">
            <i class="bi bi-arrow-right"></i>
          </button>
        </div>
    </section>

    <section id="pagination" class="row">
      <article class="col-4">
        <h3>Seções</h3>

        <NuxtLink to="/">Início</NuxtLink>
        <NuxtLink to="/products">Vitrine</NuxtLink>
        <NuxtLink to="/products">Categorias</NuxtLink>
      </article>

      <article class="col-4">
        <h3>Contato</h3>

        <p to="#">(44) 91234-5678</p>
        <p to="#">dantesmoda@contato.com</p>
        <a href="#" target="_blank" id="addressFooter">
          <button>
            Endereço
          </button>
        </a>
      </article>

      <article class="col-4">
        <h3>Redes Sociais</h3>

        <div class="d-flex justify-content-evenly flex-wrap socials">
          <a href="www.instagram.com" target="_blank"><i class="bi bi-instagram"></i></a>
          <a href="www.tiktok.com" target="_blank"><i class="bi bi-tiktok"></i></a>
          <a href="www.facebook.com" target="_blank"><i class="bi bi-facebook"></i></a>
          <a href="www.twitter.com" target="_blank"><i class="bi bi-twitter-x"></i></a>
        </div>
      </article>
    </section>
  </footer>
</template>

<script setup lang="ts"></script>

<style scoped>
footer {
  background-color: var(--black);
  margin-top: 1rem;
  padding: 2rem 0;
  justify-content: center;
  align-content: center;
  width: 100vw;
}

#newsletter {
  background-color: var(--white);
  padding: 2rem;
  width: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
}

#newsletter h1 {
  font-size: 6.125rem;
  font-weight: 900;
  color: var(--main);
  text-transform: uppercase;
}

#subtitle {
  background-color: var(--black);
  color: var(--white);
  text-transform: uppercase;
  width: fit-content;
  display: flex;
  align-items: center;
}

#subtitle h2 {
  font-size: 1.25rem;
  padding: 0.25rem 1rem;
}

#subtitle span {
  color: var(--second);
}

#floatingInput {
  width: 20rem;
}

.form-floating {
  width: auto !important;
  flex: inherit;
  margin-bottom: 0 !important;
}

#sendNewsletter {
  background-color: var(--main);
  color: var(--second);
  border: none;
  padding: 0.75rem;
}

.form-control {
  border-radius: 0 !important;
}

#pagination {
  padding: 2rem 2rem;
  width: 100vw;
  justify-content: space-evenly;
}

#pagination article {
  display: flex;
  flex-direction: column;
  text-transform: uppercase;
  letter-spacing: 1px;
  width: fit-content;
}

#pagination h3 {
  color: var(--second);
  font-size: 18px;
  margin-bottom: 0.5rem;
}

#pagination a,
#pagination p {
  color: var(--white);
  font-size: 14px;
  width: fit-content;
}

#pagination p {
  text-transform: none;
  line-height: 0.25rem;
}

article #addressFooter {
  width: 100%;
}

#addressFooter button {
  border: 1px solid var(--white);
  background-color: transparent;
  padding: 1rem auto;
  color: var(--white);
  width: 100%;
  padding: 0.25rem 0;
}

.socials i {
  font-size: 1.2rem;
  aspect-ratio: 1 / 1;
}
</style>
