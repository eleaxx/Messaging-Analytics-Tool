<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold text-white">Channels Overview</h1>
        <p class="text-subtitle-1 text-grey-lighten-1">Manage messaging pipelines and integrations</p>
      </div>

      <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          size="large"
          variant="flat"
          @click="formDialog = true"
      >
        New Channel
        </v-btn>
    </div>

    <v-card variant="outlined">
      <v-table theme="dark" class="bg-transparent">
        <thead>
        <tr>
          <th class="text-left text-grey text-uppercase">Channel Name</th>
          <th class="text-left text-grey text-uppercase">Type</th>
          <th class="text-left text-grey text-uppercase">Status</th>
          <th class="text-left text-grey text-uppercase">Messages (24h)</th>
          <th class="text-right text-grey text-uppercase">Actions</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="channel in channelsList" :key="channel.id">
          <td class="font-weight-bold text-white">{{ channel.name }}</td>
          <td>
            <v-chip size="x-small" color="info" variant="outlined">{{ channel.type }}</v-chip>
          </td>
          <td>
            <v-chip size="x-small" :color="channel.status === 'Active' ? 'success' : 'error'" variant="flat">
              {{ channel.status }}
            </v-chip>
          </td>
          <td class="metric-value">{{ channel.messageCount }}</td>
          <td class="text-right">
            <v-btn icon="mdi-cog-outline" variant="text" size="small" color="grey"></v-btn>
            <v-btn icon="mdi-delete-outline" variant="text" size="small" color="error"></v-btn>
          </td>
        </tr>
        </tbody>
      </v-table>
    </v-card>

    <ChannelFormDialog
        v-model="formDialog"
        @save="handleSaveChannel"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChannelFormDialog from '../components/ChannelFormDialog.vue'

const formDialog = ref(false)

const channelsList = ref([
  { id: 1, name: 'Telegram-Prod-Bot', type: 'Telegram', status: 'Active', messageCount: '45,210' },
  { id: 2, name: 'WhatsApp-Support', type: 'WhatsApp', status: 'Active', messageCount: '12,890' },
  { id: 3, name: 'Slack-Internal-Alerts', type: 'Slack', status: 'Inactive', messageCount: '0' }
])

const handleSaveChannel = (channelName) => {
  channelsList.value.push({
    id: Date.now(),
    name: channelName,
    type: 'Custom',
    status: 'Active',
    messageCount: '0'
  })
}
</script>