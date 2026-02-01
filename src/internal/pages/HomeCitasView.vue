<template>
  <div class="container">
    <main>
      <section class="calendar-section">
        <CalendarioCitas />
      </section>
      <PacientesMensajes />
    </main>
  </div>
</template>

<script setup>
import CalendarioCitas from "../components/CalendarioCitas.vue";
import PacientesMensajes from "../components/PacientesMensajes.vue";
import { useUserStore } from "../../store/user";
import { storeToRefs } from "pinia";

const userStore = useUserStore();
const { user } = storeToRefs(userStore);
</script>

<style scoped>
.welcome-title {
  color: #1c9a82;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background-color: #1c9a82;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 18px;
}

.user-email {
  font-size: 12px;
  color: #6b7280;
}

.welcome-section,
.appointments-section {
  background-color: white;
  border-radius: 12px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.welcome-title {
  font-size: 24px;
  color: #18426a;
  margin-bottom: 15px;
}

.patient-info {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.info-card {
  background-color: #f8fcfb;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #1c9a82;
}

.info-label {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 5px;
}

.info-value {
  font-size: 16px;
  font-weight: 500;
}

.section-title {
  font-size: 22px;
  color: #18426a;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e5f0ee;
}

.appointments-list {
  display: grid;
  gap: 15px;
}

.appointment-item {
  display: grid;
  grid-template-columns: 50px 1fr;
  gap: 15px;
  padding: 15px;
  background-color: #f8fcfb;
  border-radius: 8px;
  transition: transform 0.2s;
}

.appointment-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.appointment-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #1c9a82;
  color: white;
  border-radius: 50%;
  font-weight: 600;
}

.appointment-details h3 {
  font-size: 16px;
  margin-bottom: 5px;
  color: #18426a;
}

.appointment-details p {
  font-size: 14px;
  color: #6b7280;
}

.search-input {
  width: 100%;
  max-width: 400px;
  margin-bottom: 18px;
  padding: 8px 14px;
  border: 1px solid #d1e7e3;
  border-radius: 6px;
  font-size: 16px;
  outline: none;
  transition: border 0.2s;
}
.search-input:focus {
  border: 1.5px solid #1c9a82;
}

@media (max-width: 768px) {
  .patient-info {
    grid-template-columns: 1fr;
  }

  header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }

  .user-info {
    justify-content: center;
  }
}
</style>
