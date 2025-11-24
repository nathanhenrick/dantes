<template>
  <div class="row w-100 wrapper">
    <aside
      class="justify-content-center align-items-center pe-3 p-4 d-flex flex-column justify-content-between"
      :class="[state.isCollapsed ? 'col-md-1' : 'col-md-2']"
      style="transition: width 0.1s"
    >
      <div class="d-flex flex-column w-100">
        <button class="btn btn-outline-light mb-2" @click="toggleSidebar">
          <i class="bi bi-list"></i>
        </button>

        <Logo style="color: var(--second);" class="py-3" />

        <nav>
          <ul class="nav flex-column">
            <li class="nav-item">
              <NuxtLink
                :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
                to="/admin/dashboard"
                class="nav-link"
              >
                <i class="bi bi-bar-chart"></i>
                <span v-if="!state.isCollapsed">Dashboard</span>
              </NuxtLink>
            </li>

            <li class="nav-item">
              <NuxtLink
                :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
                to="/admin/produtos"
                class="nav-link"
              >
                <i class="bi bi-bag"></i>
                <span v-if="!state.isCollapsed">Produtos</span>
              </NuxtLink>
            </li>

            <li class="nav-item">
              <NuxtLink
                :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
                to="/admin/posts"
                class="nav-link"
              >
                <i class="bi bi-card-text"></i>
                <span v-if="!state.isCollapsed">Posts</span>
              </NuxtLink>
            </li>

            <li class="nav-item">
              <NuxtLink
                :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
                to="/admin/posts/categorias"
                class="nav-link"
              >
                <i class="bi bi-tags"></i>
                <span v-if="!state.isCollapsed">Categorias de Post</span>
              </NuxtLink>
            </li>

            <li class="nav-item">
              <NuxtLink
                :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
                to="/admin/newsletter"
                class="nav-link"
              >
                <i class="bi bi-newspaper"></i>
                <span v-if="!state.isCollapsed">Newsletter</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="mt-5">
        <ul class="nav place-center">
          <li class="nav-item w-100">
            <NuxtLink
              :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
              to="/admin/conta"
              class="nav-link d-flex column-gap-2"
            >
              <i class="bi bi-person"></i>
              <span v-if="!state.isCollapsed">Minha Conta</span>
            </NuxtLink>
          </li>
          <li class="nav-item w-100">
            <NuxtLink
              :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
              to="/admin/configuracoes"
              class="nav-link d-flex column-gap-2"
            >
              <i class="bi bi-gear"></i>
              <span v-if="!state.isCollapsed">Configurações</span>
            </NuxtLink>
          </li>
          <li class="nav-item w-100">
            <NuxtLink
              :class="state.isCollapsed ? 'justify-content-center fs-5' : ''"
              to="/"
              class="nav-link d-flex column-gap-2"
            >
              <i class="bi bi-box-arrow-right"></i>
              <span v-if="!state.isCollapsed">Sair</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </aside>

    <main
      class="content"
      :class="[
        state.isCollapsed ? 'offset-md-1 col-md-11' : 'offset-md-2 col-md-10',
      ]"
    >
      <NuxtPage />
    </main>
  </div>
</template>

<script setup>
const state = reactive({
  isCollapsed: false,
});

const toggleSidebar = () => {
  state.isCollapsed = !state.isCollapsed;
};
</script>

<style scoped>
body {
  overflow-x: hidden;
}

aside {
  background-color: var(--black);
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;

  height: 100vh;
  overflow-y: auto;
}

.router-link-active {
  color: var(--white) !important;
  background-color: var(--main) !important;
  font-weight: bold !important;
}

.router-link-exact-active {
  color: var(--white) !important;
  background-color: var(--main) !important;
  font-weight: bold !important;
}

aside::-webkit-scrollbar {
  width: 6px;
}

aside::-webkit-scrollbar-track {
  background-color: var(--lightGray);
}

aside::-webkit-scrollbar-thumb {
  background-color: var(--main);
}

.btn-outline-light {
  padding: 4px;
}

.nav-link {
  display: flex;
  column-gap: 0.5rem;
  color: #ebebeb;
  font-weight: 500;
  border-radius: 0.5rem;
}

.nav-link {
  font-size: 14px;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.176);
  color: #ebebeb;
}

.content {
  padding: 2rem;
  background-color: var(--white);
}

.logo {
  background-color: var(--white);
}

.logo img {
  max-width: 60%;
  user-select: none;
}
</style>
