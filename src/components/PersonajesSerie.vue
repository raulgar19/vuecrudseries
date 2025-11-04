<template>
  <div class="container mt-5">
    <div class="text-center mb-5">
      <h1 class="display-4 fw-bold text-success">
        <i class="bi bi-people-fill me-3"></i>Personajes de la Serie
      </h1>
      <p class="lead text-muted">Conoce a todos los personajes</p>
    </div>

    <div
      v-if="personajes.length === 0"
      class="alert alert-info shadow-sm text-center"
    >
      <div class="spinner-border text-info me-3" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <strong>Cargando personajes...</strong>
    </div>

    <div v-else class="card shadow-lg border-0">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead class="table-success">
              <tr>
                <th class="py-3 px-4">
                  <i class="bi bi-person-badge me-2"></i>Nombre
                </th>
                <th class="py-3 px-4">
                  <i class="bi bi-image me-2"></i>Imagen
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="personaje in personajes"
                :key="personaje.idPersonaje"
                class="personaje-row"
              >
                <td class="align-middle px-4 py-3">
                  <h5 class="mb-0 fw-bold">{{ personaje.nombre }}</h5>
                </td>
                <td class="align-middle px-4 py-3">
                  <img
                    :src="personaje.imagen"
                    :alt="personaje.nombre"
                    class="img-thumbnail rounded-3 personaje-img"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ApiService from "@/services/ApiService";

const service = new ApiService();

export default {
  name: "PersonajesSerie",
  data() {
    return {
      personajes: [],
    };
  },
  mounted() {
    this.loadPersonajes();
  },
  methods: {
    loadPersonajes() {
      service.getPersonajesSerie(this.$route.params.id).then((data) => {
        this.personajes = data;
      });
    },
  },
};
</script>

<style scoped>
.card {
  border-radius: 15px;
  overflow: hidden;
}

.personaje-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  transition: transform 0.3s ease;
  border: 3px solid #198754;
}

.personaje-img:hover {
  transform: scale(1.1);
}

.personaje-row {
  transition: all 0.3s ease;
}

.personaje-row:hover {
  background-color: #d1e7dd;
  transform: translateX(5px);
}

.table-success {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  color: white;
}
</style>
