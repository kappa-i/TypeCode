import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("../pages/home.vue"),
  },

  {
    path: "/lesson/:id",
    name: "lesson",
    component: () => import("../pages/lesson.vue"),
  },

  {
    path: "/quiz/:chapterId",
    name: "quiz",
    component: () => import("../pages/quiz.vue"),
  },

  {
    path: "/results",
    name: "results",
    component: () => import("../pages/results.vue"),
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
   
});

export default router;