<template>
  <header>
    <nav class="d-flex w-100 justify-content-evenly align-items-center py-3">
      <div class="logo">
        <NuxtLink to="/">
          <Logo class="logo" />
        </NuxtLink>
      </div>
      <ul class="d-flex gap-3">
        <li><NuxtLink to="/products">Homens</NuxtLink></li>
        <li><NuxtLink to="/products">Mulheres</NuxtLink></li>
        <li><NuxtLink to="/products">Acessórios</NuxtLink></li>
      </ul>
      <ul class="d-flex gap-4">
        <li class="search d-flex align-items-center">
          <input type="text" />
          <button>
            <i class="bi bi-search"></i>
          </button>
        </li>
        <li>
          <NuxtLink to="#"><i class="bi bi-person-fill"></i></NuxtLink>
        </li>
        <li>
          <NuxtLink to="/shopping"><i class="bi bi-cart4"></i></NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts"></script>

<style scoped>
nav {
  color: var(--white);
  z-index: 999;
  background-color: transparent;
  position: absolute;
  top: 0;
}

i {
  font-size: 1.25rem;
}

.search button {
  border: none;
  background-color: transparent;
  border: 1px solid var(--white);
  color: var(--white);
  padding: 0 6px !important;
}

.search input {
  border: 1px solid var(--white);
  border-right: 0;
  padding: 0 4px !important;
  height: 100%;
  color: var(--white);
  background-color: transparent;
}

a {
  color: inherit !important;
}

.logo {
  color: var(--white);
  width: 7rem;
}
</style>
