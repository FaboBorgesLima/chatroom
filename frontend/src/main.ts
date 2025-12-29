import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./router";
import * as IoIcons from "oh-vue-icons/icons/io";
import { addIcons, OhVueIcon } from "oh-vue-icons";

const app = createApp(App);

addIcons(...Object.values(IoIcons));

app.use(router);

app.component("v-icon", OhVueIcon);

app.mount("#app");
