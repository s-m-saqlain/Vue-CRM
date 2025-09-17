// import { createRouter, createWebHistory } from "vue-router";
// import EmployeeDashboard from "../components/EmployeeDashboard.vue";
// import ManagementDetails from "../components/ManagementDetails.vue";

// const routes = [
//   {
//     path: "/dashboard",
//     name: "EmployeeDashboard",
//     component: EmployeeDashboard,
//   },
//   {
//     path: "/management",
//     name: "ManagementDetails",
//     component: ManagementDetails,
//   },
//   {
//     path: "/",
//     redirect: "/dashboard",
//   },
// ];

// const router = createRouter({
//   history: createWebHistory(),
//   routes,
// });

// export default router;

import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Management from "../views/Management.vue";
import Login from "../views/Login.vue";

const routes = [
  {
    path: "/",
    name: "Dashboard",
    component: Dashboard,
  },
  {
    path: "/management",
    name: "Management",
    component: Management,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
