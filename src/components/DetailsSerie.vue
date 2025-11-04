<template>
  <div class="container mt-5">
    <div v-if="serie !== null" class="row justify-content-center">
      <div class="col-lg-10">
        <div class="card shadow-lg border-0">
          <div class="row g-0">
            <div class="col-md-5">
              <img
                :src="serie.imagen"
                :alt="serie.nombre"
                class="img-fluid serie-img"
              />
            </div>
            <div class="col-md-7">
              <div class="card-body p-5">
                <div class="mb-4">
                  <span class="badge bg-danger mb-3">Serie</span>
                  <h1 class="display-4 fw-bold mb-3">{{ serie.nombre }}</h1>
                </div>

                <div class="mb-4">
                  <div class="d-flex align-items-center mb-3">
                    <i class="bi bi-star-fill text-warning fs-3 me-2"></i>
                    <h3 class="mb-0 fw-bold">{{ serie.puntuacion }}</h3>
                    <span class="text-muted ms-2">/ 10 IMDB</span>
                  </div>
                </div>

                <div class="d-grid gap-2">
                  <router-link
                    class="btn btn-success btn-lg"
                    :to="'/personajesSerie/' + this.$route.params.id"
                  >
                    <i class="bi bi-people-fill me-2"></i>Ver Personajes
                  </router-link>
                  <router-link class="btn btn-outline-primary btn-lg" to="/">
                    <i class="bi bi-arrow-left me-2"></i>Volver al inicio
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center mt-5">
      <div
        class="spinner-border text-primary"
        style="width: 3rem; height: 3rem"
        role="status"
      >
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-3 text-muted">Cargando detalles de la serie...</p>
    </div>
  </div>
</template>

<script>
import ApiService from "@/services/ApiService";

const service = new ApiService();

export default {
  name: "DetailsSerie",
  data() {
    return {
      serie: null,
    };
  },
  mounted() {
    service.getSerie(this.$route.params.id).then((data) => {
      this.serie = data;
    });
  },
};
</script>

<style scoped>
.card {
  border-radius: 15px;
  overflow: hidden;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.serie-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  max-height: 500px;
}

.btn {
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-success {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
  border: none;
}

.btn-success:hover {
  box-shadow: 0 5px 15px rgba(56, 239, 125, 0.4);
}

.btn-outline-primary:hover {
  box-shadow: 0 5px 15px rgba(13, 110, 253, 0.3);
}
</style>
