<template>
  <main class="row w-100">
    <section class="col-md-5" id="login-image-container">
      <NuxtImg src="/images/dantesStore.png" format="webp" alt="Dantès Store Image"  />
    </section>
    <section class="col-md-7 d-flex flex-column login-section">
      <div class="d-flex flex-column align-items-center">
        <Logo class="logo mb-5" />
        <h1 class="text-center mb-3 fs-2">Realize o seu login</h1>
      </div>
      <form class="d-flex flex-column gap-2">
        <input type="email" name="email" id="email">
        <input type="password" name="password" id="password">
        <div class="my-3">
        <SubmitButton>Entrar</SubmitButton>
        </div>
      </form>
    </section>
  </main>
</template>

<script setup>
definePageMeta({
  layout: 'none',
})
</script>

<style scoped>
main {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--main);
  background-image: radial-gradient(var(--main), rgba(0,0,0,0.35));
}

h1 {
  color: var(--white);
}

#login-image-container img {
  height: 100vh;
  width: 100%;
  object-fit: cover;
}

.logo {
  color: var(--second);
  width: 16rem;
}

input {
  padding: 0.5rem;
  width: 100%;
  margin: 0 auto;
}

.login-section {
  padding: 7rem;
}
</style>