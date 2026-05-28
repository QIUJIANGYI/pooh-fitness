import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import WorkoutsView from '../views/WorkoutsView.vue'
import MealsView from '../views/MealsView.vue'
import StatisticsView from '../views/StatisticsView.vue'
import WaterTrackerView from '../views/WaterTrackerView.vue'
import ProfileView from '../views/ProfileView.vue'

const routes = [

  {
    path:'/',
    redirect:'/dashboard'
  },

  {
    path:'/dashboard',
    component:DashboardView
  },

  {
    path:'/workouts',
    component:WorkoutsView
  },

  {
    path:'/meals',
    component:MealsView
  },

  {
    path:'/statistics',
    component:StatisticsView
  },

  {
    path:'/water-tracker',
    component:WaterTrackerView
  },

  {
    path:'/profile',
    component:ProfileView
  },

]

const router = createRouter({

  history:createWebHistory(),
  routes

})

export default router
