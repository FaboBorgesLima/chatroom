import { createWebHistory, createRouter } from "vue-router";

import HomeView from "./Home.vue";

const routes = [
    { path: "/", component: HomeView },
    { path: "/create-room", component: () => import("./CreateRoom.vue") },
    {
        path: "/chat-room",
        component: () => import("./ChatRoom.vue"),
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});
