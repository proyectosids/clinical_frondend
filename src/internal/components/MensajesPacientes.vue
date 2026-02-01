<template>
  <section class="appointments-section">
    <h2 class="section-title">Mensajes: Pendientes</h2>
    <input
      v-model="searchTermLocal"
      type="text"
      placeholder="Buscar por nombre, descripción, etc."
      class="search-input"
    />
    <div class="appointments-list">
      <div
        class="appointment-item"
        v-for="(appointment, index) in filteredAppointments"
        :key="index"
      >
        <div class="appointment-number">{{ index + 1 }}</div>
        <div class="appointment-details">
          <h3>{{ appointment.title }}</h3>
          <p>{{ appointment.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  appointments: {
    type: Array,
    default: () => [],
  },
  searchTerm: {
    type: String,
    default: '',
  },
});

const searchTermLocal = ref(props.searchTerm);

watch(
  () => props.searchTerm,
  (val) => {
    searchTermLocal.value = val;
  }
);

const filteredAppointments = computed(() => {
  if (!searchTermLocal.value) return props.appointments;
  const term = searchTermLocal.value.toLowerCase();
  return props.appointments.filter(
    (a) =>
      a.title.toLowerCase().includes(term) ||
      a.description.toLowerCase().includes(term)
  );
});
</script>

<style scoped>
@import '../pages/HomeCitasView.vue';
</style>
