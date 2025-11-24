<template>
  <main id="wrapper">
    <section class="glass-card">
      <form class="d-flex flex-column align-items-center">
        <h1 id="title">Cadastre-se</h1>
        <div class="input-group flex-column">
          <label for="name">Nome</label>
          <input
            type="text"
            id="name"
            placeholder="Digite seu nome"
            autofocus
            v-model="state.name"
          />
        </div>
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
          <div class="d-flex justify-content-end">
            <p class="mb-0" v-show="state.password.length > 0">
              Força da senha:
              <span
                class="fw-bold"
                :class="{
                  'text-danger': passwordLevel === 'Fraca',
                  'text-warning': passwordLevel === 'Média',
                  'text-success': passwordLevel === 'Forte',
                }"
                >{{ passwordLevel }}</span
              >
            </p>
          </div>

          <ul v-show="state.password.length > 0" class="rules mb-2">
            <li
              v-for="(label, key) in rulesLabels"
              :key="key"
              :class="{
                'text-success': passwordRules[key],
                'text-danger': !passwordRules[key],
              }"
            >
              {{ label }}
            </li>
          </ul>
        </div>
        <div class="input-group flex-column">
          <label for="confirmPassword">Confirmar senha</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirme sua senha"
            v-model="state.confirmPassword"
          />
        </div>

        <label class="input-group mt-3">
          <input type="checkbox" class="mb-0" v-model="state.acceptedPolitic" />
          <p class="mb-0 px-2">
            Li e aceito os <NuxtLink to="#">Termos de Uso</NuxtLink> e a
            <NuxtLink to="#">Política de Privacidade</NuxtLink>.
          </p>
        </label>

        <button type="submit" :disabled="!state.acceptedPolitic">
          Cadastrar
        </button>

        <p class="mt-2 mb-0">
          Já tem conta? Faça <NuxtLink to="/login">Login</NuxtLink>
        </p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
const state = reactive({
  name: "",
  email: "",
  acceptedPolitic: false,
  password: "",
  confirmPassword: "",
});

const passwordRules = computed(() => {
  const pwd = state.password;
  return {
    length: pwd.length >= 8,
    letter: /[a-zA-Z]/.test(pwd),
    number: /[0-9]/.test(pwd),
    special: /[^a-zA-Z0-9]/.test(pwd),
  };
});

const rulesLabels = {
  length: "Mínimo de 8 caracteres",
  letter: "Contém letras",
  number: "Contém números",
  special: "Contém símbolos",
};

const passwordLevel = computed(() => {
  const { length, letter, number, special } = passwordRules.value;
  if (!length || !(letter && number)) return "Fraca";
  if (length && letter && number && !special) return "Média";
  if (length && letter && number && special) return "Forte";
  return "Fraca";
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

button[type="submit"]:disabled {
  transform: none;
  filter: grayscale();
  cursor: not-allowed;
}

.rules {
  font-size: 14px;
  display: flex
;
    justify-content: end;
    gap: 1rem;
}
</style>
