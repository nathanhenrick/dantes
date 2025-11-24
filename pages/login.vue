<template>
  <main id="wrapper">
    <section class="glass-card">
      <form class="d-flex flex-column align-items-center">
        <h1 id="title">Acessar conta</h1>
        <div class="input-group flex-column">
          <label for="email">E-mail</label>
          <input
            type="email"
            id="email"
            placeholder="example@example.com"
            v-model="state.email"
          />
        </div>
        <div class="input-group flex-column">
          <label for="password">Senha</label>
          <input
            type="password"
            id="password"
            placeholder="Mínimo de 8 caracteres"
            v-model="state.password"
            minlength="8"
          />
        </div>
        <button type="submit">
          Entrar
        </button>
        <p class="mt-2 mb-0">
          Nâo possui uma conta? Faça seu <NuxtLink to="/register">Cadastro</NuxtLink>
        </p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
const state = reactive({
  email: "",
  password: "",
});

definePageMeta({
  layout: "none",
});
</script>

<style scoped>
#wrapper {
  background-color: var(--lightGray);
  background-image: radial-gradient(var(--main), var(--black));
  width: 100vw;
  height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--black);
}

#title {
  color: var(--main);
  font-weight: 800;
  letter-spacing: 1px;
}

form {
  width: 50vw;
  background-color: var(--white);
  padding: 1rem 2rem;
  box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.192);
}

input {
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  background-color: transparent;
}

button[type="submit"] {
  border: 0;
  background-color: var(--main);
  color: var(--second);
  padding: 1rem;
  width: 100%;
  margin-top: 0.25rem;

  transition: 0.15s ease-in-out;
}

button[type="submit"]:hover {
  transform: scale(0.97);
}
</style>
