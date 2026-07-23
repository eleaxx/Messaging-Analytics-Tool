import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import StatisticsView from '../views/StatisticsView.vue'
import ChannelsView from '../views/ChannelsView.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/statistics',
        name: 'Statistics',
        component: StatisticsView
    },
    {
        path: '/channels',
        name: 'Channels',
        component: ChannelsView
    }
]

export default createRouter({
    history: createWebHistory(),
    routes
})