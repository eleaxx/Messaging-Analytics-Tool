<template>
  <div>
    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold text-white">Analytics & Metrics</h1>
      <p class="text-subtitle-1 text-grey-lighten-1">Real-time performance and usage statistics</p>
    </div>

    <v-row class="mb-4">
      <v-col cols="12" md="3">
        <v-card variant="outlined" class="pa-4">
          <div class="text-caption text-uppercase text-grey font-weight-bold mb-1">Avg Latency</div>
          <div class="text-h3 font-weight-bold text-white metric-value">42 ms</div>
          <div class="text-caption text-success mt-1">Optimal response time</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card variant="outlined" class="pa-4">
          <div class="text-caption text-uppercase text-grey font-weight-bold mb-1">Error Rate</div>
          <div class="text-h3 font-weight-bold text-error metric-value">0.02%</div>
          <div class="text-caption text-grey mt-1">Within SLA limits</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card variant="outlined" class="pa-4">
          <div class="text-caption text-uppercase text-grey font-weight-bold mb-1">Throughput</div>
          <div class="text-h3 font-weight-bold text-accent metric-value">1,240/s</div>
          <div class="text-caption text-grey mt-1">Peak messages/sec</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="3">
        <v-card variant="outlined" class="pa-4">
          <div class="text-caption text-uppercase text-grey font-weight-bold mb-1">Payload Volume</div>
          <div class="text-h3 font-weight-bold text-white metric-value">3.4 GB</div>
          <div class="text-caption text-grey mt-1">Transferred today</div>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="8">
        <v-card variant="outlined" class="pa-4" min-height="300">
          <div class="d-flex justify-space-between align-center mb-4">
            <span class="text-subtitle-1 font-weight-bold text-white">Message Traffic Distribution</span>
            <v-chip size="x-small" color="primary" variant="tonal">Live Stream</v-chip>
          </div>

          <div class="d-flex align-center justify-center fill-height py-12 text-grey">
            <div class="text-center">
              <v-icon icon="mdi-chart-timeline-variant" size="x-large" class="mb-2"></v-icon>
              <p class="text-body-2">Chart renderer module ready for Chart.js / ECharts integration</p>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card variant="outlined" class="pa-4" min-height="300">
          <div class="text-subtitle-1 font-weight-bold text-white mb-4">Traffic by Provider</div>
          <v-list bg-color="transparent">
            <v-list-item title="Telegram API" subtitle="62% total traffic">
              <template v-slot:append>
                <span class="metric-value font-weight-bold text-white">62%</span>
              </template>
            </v-list-item>
            <v-divider class="my-2" color="grey-darken-3"></v-divider>
            <v-list-item title="WhatsApp Business" subtitle="28% total traffic">
              <template v-slot:append>
                <span class="metric-value font-weight-bold text-white">28%</span>
              </template>
            </v-list-item>
            <v-divider class="my-2" color="grey-darken-3"></v-divider>
            <v-list-item title="Custom Webhooks" subtitle="10% total traffic">
              <template v-slot:append>
                <span class="metric-value font-weight-bold text-white">10%</span>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
// Aquí podrás conectar librerías como Chart.js o vue-chartjs en el futuro
</script>