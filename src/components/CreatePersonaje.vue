<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="text-center mb-4">
          <h1 class="display-4 fw-bold text-primary">
            <i class="bi bi-person-plus-fill me-3"></i>Crear Personaje
          </h1>
          <p class="lead text-muted">
            Añade un nuevo personaje a tu serie favorita
          </p>
        </div>

        <div class="card shadow-lg border-0">
          <div class="card-body p-5">
            <form @submit.prevent="createPersonaje()">
              <div class="mb-4">
                <label for="nombre" class="form-label fw-bold">
                  <i class="bi bi-person me-2 text-primary"></i>Nombre del
                  Personaje
                </label>
                <input
                  type="text"
                  class="form-control form-control-lg"
                  id="nombre"
                  v-model="personaje.nombre"
                  placeholder="Ej: Walter White"
                  required
                />
              </div>

              <div class="mb-4">
                <label for="imagen" class="form-label fw-bold">
                  <i class="bi bi-image me-2 text-primary"></i>URL de la Imagen
                </label>
                <input
                  type="url"
                  class="form-control form-control-lg"
                  id="imagen"
                  v-model="personaje.imagen"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  required
                />
                <div class="form-text">
                  <i class="bi bi-info-circle me-1"></i>Ingresa la URL completa
                  de la imagen
                </div>
              </div>

              <div class="mb-4">
                <label for="serie" class="form-label fw-bold">
                  <i class="bi bi-tv me-2 text-primary"></i>Serie
                </label>
                <select
                  class="form-select form-select-lg"
                  id="serie"
                  v-model.number="personaje.idSerie"
                  required
                >
                  <option :value="0" disabled>🎬 Selecciona una serie</option>
                  <option
                    v-for="serie in series"
                    :key="serie.idSerie"
                    :value="serie.idSerie"
                  >
                    {{ serie.nombre }}
                  </option>
                </select>
              </div>

              <div class="d-grid gap-2">
                <button type="submit" class="btn btn-primary btn-lg">
                  <i class="bi bi-check-circle me-2"></i>Crear Personaje
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ApiService from "@/services/ApiService";

const service = new ApiService();

export default {
  name: "CreatePersonaje",
  data() {
    return {
      personaje: {
        idPersonaje: 0,
        nombre: "",
        imagen: "",
        idSerie: 0,
      },
      series: [],
    };
  },
  mounted() {
    this.loadSeries();
  },
  methods: {
    loadSeries() {
      service.getSeries().then((data) => {
        this.series = data;
      });
    },
    createPersonaje() {
      console.log("Datos a enviar:", this.personaje);

      service.createPersonaje(this.personaje).then(() => {
        const idSerie = this.personaje.idSerie;

        // Limpiar el formulario
        this.personaje = {
          idPersonaje: 0,
          nombre: "",
          imagen: "",
          idSerie: 0,
        };

        this.$router.push("/personajesSerie/" + idSerie);
      });
    },
  },
};
</script>

<style scoped>
.card {
  border-radius: 15px;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.form-control:focus,
.form-select:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}
</style>
