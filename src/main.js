import { createApp } from "vue";
import App from "./App.vue";
import "./main.css";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import router from "./router";

const app = createApp(App);
app.use(router);
app.mount("#app");
