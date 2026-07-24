<template>
  <v-app>
    <v-app-bar color="indigo-darken-3" elevation="2">
      <v-app-bar-title>Messaging Analytics Tool</v-app-bar-title>
    </v-app-bar>

    <v-navigation-drawer permanent location="left">
      <v-list color="indigo" nav>
        <v-list-item
            prepend-icon="mdi-view-dashboard"
            title="Dashboard"
            @click="currentView = 'dashboard'"
            :active="currentView === 'dashboard'"
        ></v-list-item>
        <v-list-item
            prepend-icon="mdi-cog"
            title="Channels"
            @click="currentView = 'channels'"
            :active="currentView === 'channels'"
        ></v-list-item>
        <v-list-item
            prepend-icon="mdi-chart-bar"
            title="Statistics"
            @click="currentView = 'stats'"
            :active="currentView === 'stats'"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="bg-background">
      <v-container fluid class="pa-6">
        <DashboardView v-if="currentView === 'dashboard'" />
        <ChannelsView v-else-if="currentView === 'channels'" />
        <StatisticsView v-else-if="currentView === 'stats'" />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import DashboardView from './views/DashboardView.vue'
import ChannelsView from './views/ChannelsView.vue'
import StatisticsView from './views/StatisticsView.vue'

const currentView = ref('dashboard')
</script>