export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: true,
  plugins: ["~/plugins/bootstrap.client.ts"],
  css: [
    "@/assets/css/main.css",
    "bootstrap/dist/css/bootstrap.min.css",
    "bootstrap-icons/font/bootstrap-icons.css",
  ],
  app: {
    head: {
      title: "Dantès",
      htmlAttrs: {
        lang: "pt-br",
      },
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
    pageTransition: {
      name: "page",
      mode: "out-in",
    },
  },
  modules: ["@nuxt/image"],
});
