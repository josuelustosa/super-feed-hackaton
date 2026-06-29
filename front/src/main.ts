import { createPinia } from "pinia";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import { createApp } from "vue";

import App from "./App.vue";
import router from "./router";

import "./styles/main.css";

createApp(App)
  .use(createPinia())
  .use(router)
  .use(PrimeVue, {
    ripple: true,
    theme: {
      preset: Aura,
      options: {
        cssLayer: false,
      },
    },
  })
  .mount("#app");
