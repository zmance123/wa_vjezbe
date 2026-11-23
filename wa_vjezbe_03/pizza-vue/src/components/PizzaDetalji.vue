<template>
  <div class="p-8">
    <div v-if="pizza">
      <h2 class="text-2xl font-bold text-orange-500">{{ pizza.naziv }}</h2>
      <img :src="pizza.slika_url" :alt="pizza.naziv" class="w-64 rounded-lg my-4" />
      <p>Sastojci: {{ pizza.sastojci.join(', ') }}</p>
      <p>Mala: €{{ pizza.cijene.mala }}</p>
      <p>Srednja: €{{ pizza.cijene.srednja }}</p>
      <p>Jumbo: €{{ pizza.cijene.jumbo }}</p>
    </div>

    <button
      @click="router.push('/')"
      class="mt-4 px-4 py-2 rounded bg-orange-500 text-white cursor-pointer"
    >
      Natrag na popis
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const pizza = ref(null)

async function fetchPizza() {
  try {
    const response = await axios.get(`http://localhost:3000/pizze/${route.params.naziv}`)
    pizza.value = response.data
  } catch (error) {
    console.error('Greška pri dohvaćanju pizze:', error)
  }
}

onMounted(() => {
  fetchPizza()
})
</script>
