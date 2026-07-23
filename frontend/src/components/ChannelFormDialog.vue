<template>
  <v-dialog v-model="dialogVisible" max-width="500px">
    <v-card variant="outlined" class="pa-2">
      <v-card-title class="text-h6 font-weight-bold text-white pa-4">
        Add New Channel
      </v-card-title>

      <v-card-text class="pa-4">
        <v-text-field
            v-model="channelName"
            label="Channel Name"
            placeholder="e.g. Telegram-Alerts"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            class="mb-4"
        ></v-text-field>
      </v-card-text>

      <v-card-actions class="pa-4 justify-end">
        <v-btn color="grey" variant="text" @click="closeDialog">
          Cancel
        </v-btn>
        <v-btn color="primary" variant="flat" @click="saveChannel">
          Save Channel
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'save'])

const dialogVisible = ref(props.modelValue)
const channelName = ref('')

watch(() => props.modelValue, (val) => {
  dialogVisible.value = val
})

watch(dialogVisible, (val) => {
  emit('update:modelValue', val)
})

const closeDialog = () => {
  dialogVisible.value = false
  channelName.value = ''
}

const saveChannel = () => {
  if (channelName.value.trim()) {
    emit('save', channelName.value)
    closeDialog()
  }
}
</script>