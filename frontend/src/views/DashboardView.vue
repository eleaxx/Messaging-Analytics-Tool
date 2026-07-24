<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-white">System Dashboard</h1>
      <p class="text-subtitle-1 text-grey-lighten-1">General overview and service status</p>
    </div>

    <v-row class="mb-4">
      <v-col cols="12" md="4">
        <v-card class="pa-4" variant="outlined">
          <div class="d-flex justify-space-between align-center mb-2">
            <span class="text-caption text-uppercase font-weight-bold text-grey">Total Messages</span>
            <v-icon color="primary" icon="mdi-message-processing-outline"></v-icon>
          </div>
          <div class="text-h3 font-weight-bold text-white metric-value">128.4K</div>
          <div class="text-caption text-success mt-1">
            <v-icon icon="mdi-arrow-up" size="x-small"></v-icon> +12.5% vs last hour
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4" variant="outlined">
          <div class="d-flex justify-space-between align-center mb-2">
            <span class="text-caption text-uppercase font-weight-bold text-grey">Active Channels</span>
            <v-icon color="accent" icon="mdi-view-grid-outline"></v-icon>
          </div>
          <div class="text-h3 font-weight-bold text-white metric-value">8</div>
          <div class="text-caption text-grey mt-1">100% operational</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="pa-4" variant="outlined">
          <div class="d-flex justify-space-between align-center mb-2">
            <span class="text-caption text-uppercase font-weight-bold text-grey">System Health</span>
            <v-icon color="success" icon="mdi-heart-pulse"></v-icon>
          </div>
          <div class="text-h3 font-weight-bold text-success metric-value">99.9%</div>
          <div class="text-caption text-grey mt-1">Uptime past 30 days</div>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="outlined" class="pa-4">
          <v-card-item title="Backend Status">
            <template v-slot:subtitle>
              Spring Boot Integration Check
            </template>
          </v-card-item>

          <v-card-text class="py-6 text-center">
            <v-chip color="primary" variant="tonal" size="large" class="pa-4">
              <span class="text-subtitle-1 metric-value">{{ message }}</span>
            </v-chip>
          </v-card-text>

          <v-card-actions class="justify-center">
            <v-btn
                color="primary"
                variant="flat"
                prepend-icon="mdi-rocket-launch"
                @click="getHelloWorld"
            >
              Test Connection
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card variant="outlined" class="pa-4">
          <v-card-title class="text-subtitle-1 font-weight-bold text-uppercase text-grey">
            Recent Activity Log
          </v-card-title>
          <v-list bg-color="transparent" density="compact">
            <v-list-item prepend-icon="mdi-check-circle" title="Channel 'Marketing-Prod' synchronized" subtitle="2 mins ago" color="success"></v-list-item>
            <v-list-item prepend-icon="mdi-alert-circle" title="High traffic detected on 'Support-Live'" subtitle="15 mins ago" color="warning"></v-list-item>
            <v-list-item prepend-icon="mdi-server" title="Backend connection re-established" subtitle="1 hour ago" color="info"></v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Waiting for backend...')

const getHelloWorld = async () => {
  try {
    message.value = 'Connecting...'
    const response = await fetch('http://localhost:8080/api/hello')
    const data = await response.text()
    message.value = data
  } catch (error) {
    console.error('Error connecting to backend:', error)
    message.value = 'Error: Backend unavailable'
  }
}
</script>