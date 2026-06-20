// import { createApp } from 'vue'
// import './style.css'
// import App from './App.vue'

// createApp(App).mount('#app')

import { createApp } from 'vue';
import App from './App.vue';
import router from './router' // Tu archivo de rutas
import './style.css'
import PrimeVue from 'primevue/config';

// 🌟 La nueva forma oficial de importar el tema desde PrimeUIX
import Aura from '@primeuix/themes/aura';

// Importar el CSS moderno que acabamos de configurar
import 'primeicons/primeicons.css';

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            // Le dice a PrimeVue que use la capa CSS 'primevue' que declaramos en el main.css
            cssLayer: {
                name: 'primevue',
                order: 'theme, base, primevue'
            }
        }
    }
});
app.use(router)
app.mount('#app');