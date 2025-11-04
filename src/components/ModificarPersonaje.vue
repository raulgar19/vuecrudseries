<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="text-center mb-4">
          <h1 class="display-4 fw-bold text-warning">
            <i class="bi bi-pencil-square me-3"></i>Modificar Personaje
          </h1>
          <p class="lead text-muted">Cambia el personaje de serie</p>
        </div>

        <div class="card shadow-lg border-0">
          <div class="card-body p-5">
            <form @submit.prevent="modificarPersonaje">
              <div class="mb-4">
                <label for="personaje" class="form-label fw-bold">
                  <i class="bi bi-person me-2 text-warning"></i>Selecciona un
                  Personaje
                </label>
                <select
                  class="form-select form-select-lg"
                  id="personaje"
                  v-model="idPersonaje"
                  required
                >
                  <option value="" disabled>👤 Selecciona un personaje</option>
                  <option
                    v-for="personaje in personajes"
                    :key="personaje.idPersonaje"
                    :value="personaje.idPersonaje"
                  >
                    {{ personaje.nombre }}
                  </option>
                </select>
              </div>

              <div class="mb-4">
                <label for="serie" class="form-label fw-bold">
                  <i class="bi bi-arrow-right-circle me-2 text-warning"></i
                  >Nueva Serie
                </label>
                <select
                  class="form-select form-select-lg"
                  id="serie"
                  v-model="idSerie"
                  required
                >
                  <option value="" disabled>🎬 Selecciona una serie</option>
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
                <button type="submit" class="btn btn-warning btn-lg text-white">
                  <i class="bi bi-check-circle me-2"></i>Modificar Personaje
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
import Swal from "sweetalert2";

const service = new ApiService();

export default {
  name: "ModificarPersonaje",
  data() {
    return {
      series: [],
      personajes: [],
      idSerie: "",
      idPersonaje: "",
    };
  },
  mounted() {
    this.loadSeries();
    this.loadPersonajes();
  },
  methods: {
    loadSeries() {
      service.getSeries().then((data) => {
        this.series = data;
      });
    },
    loadPersonajes() {
      service.getPersonajes().then((data) => {
        this.personajes = data;
      });
    },
    modificarPersonaje() {
      const personajeSeleccionado = this.personajes.find(
        (p) => p.idPersonaje === this.idPersonaje
      );
      const serieSeleccionada = this.series.find(
        (s) => s.idSerie === this.idSerie
      );

      Swal.fire({
        title: "¿Estás seguro?",
        html: `
          <div class="text-start">
            <p class="mb-2">Vas a cambiar:</p>
            <p class="mb-1"><strong>👤 Personaje:</strong> ${
              personajeSeleccionado?.nombre || "Seleccionado"
            }</p>
            <p class="mb-0"><strong>📺 A la serie:</strong> ${
              serieSeleccionada?.nombre || "Seleccionada"
            }</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#f5576c",
        cancelButtonColor: "#6c757d",
        confirmButtonText:
          '<i class="bi bi-check-circle me-2"></i>Sí, modificar',
        cancelButtonText: '<i class="bi bi-x-circle me-2"></i>Cancelar',
        background: "#fff",
        backdrop: `
          rgba(0,0,123,0.4)
          left top
          no-repeat
        `,
        customClass: {
          popup: "animated-popup",
          confirmButton: "btn-custom-confirm",
          cancelButton: "btn-custom-cancel",
        },
      }).then((result) => {
        if (result.isConfirmed) {
          service.modificarPersonaje(this.idSerie, this.idPersonaje);

          Swal.fire({
            title: "¡Modificado!",
            html: `<p>El personaje <strong>${personajeSeleccionado?.nombre}</strong> ahora pertenece a <strong>${serieSeleccionada?.nombre}</strong></p>`,
            icon: "success",
            confirmButtonColor: "#f5576c",
            confirmButtonText:
              '<i class="bi bi-check-circle me-2"></i>¡Genial!',
            timer: 3000,
            timerProgressBar: true,
            allowOutsideClick: false,
            showClass: {
              popup: "animate__animated animate__bounceIn",
            },
            hideClass: {
              popup: "animate__animated animate__fadeOut",
            },
          }).then(() => {
            this.$router.push("/personajesSerie/" + this.idSerie);
          });
        }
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

.form-select:focus {
  border-color: #ffc107;
  box-shadow: 0 0 0 0.25rem rgba(255, 193, 7, 0.25);
}

.btn-warning {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: none;
  transition: all 0.3s ease;
}

.btn-warning:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.4);
}
</style>

<style>
/* Estilos globales para SweetAlert2 */
.animated-popup {
  border-radius: 20px !important;
  padding: 2rem !important;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important;
}

.btn-custom-confirm {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%) !important;
  border: none !important;
  padding: 12px 30px !important;
  font-weight: bold !important;
  border-radius: 10px !important;
  transition: all 0.3s ease !important;
}

.btn-custom-confirm:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 5px 15px rgba(245, 87, 108, 0.5) !important;
}

.btn-custom-cancel {
  padding: 12px 30px !important;
  border-radius: 10px !important;
  font-weight: bold !important;
}

.swal2-icon.swal2-success {
  border-color: #f5576c !important;
}

.swal2-icon.swal2-success [class^="swal2-success-line"] {
  background-color: #f5576c !important;
}

.swal2-icon.swal2-success .swal2-success-ring {
  border-color: rgba(245, 87, 108, 0.3) !important;
}
</style>
