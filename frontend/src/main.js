import { createApp } from 'vue'
import App from './App.vue'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import './assets/main.css'

// Definición del tema estilo Grafana
const grafanaDarkTheme = {
    dark: true,
    colors: {
        background: '#111217',
        surface: '#181b1f',
        'surface-bright': '#22252b',
        primary: '#3274D9',    // Azul Grafana
        accent: '#FF9838',     // Naranja Grafana
        secondary: '#6E9FFF',
        error: '#F2495C',
        info: '#5794F2',
        success: '#73BF69',
        warning: '#FF9900',
        'on-background': '#CCCCDC',
        'on-surface': '#D8D9DA',
    },
}

const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: 'grafanaDarkTheme',
        themes: {
            grafanaDarkTheme,
        },
    },
})

const app = createApp(App)
app.use(vuetify)
app.mount('#app')