<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
    <div class="container-fluid">
      <router-link class="navbar-brand fw-bold" to="/">
        <i class="bi bi-tv me-2"></i>Series App
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link class="nav-link" aria-current="page" to="/">
              <i class="bi bi-house-door me-1"></i>Home
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/createPersonaje">
              <i class="bi bi-person-plus me-1"></i>Crear Personaje
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/modificarPersonajes">
              <i class="bi bi-pencil-square me-1"></i>Modificar Personajes
            </router-link>
          </li>
          <li class="nav-item dropdown" v-if="series.length !== 0">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="bi bi-collection-play me-1"></i>Series
            </a>
            <ul class="dropdown-menu">
              <li v-for="serie in series" :key="serie.idSerie">
                <router-link
                  class="dropdown-item"
                  :to="'/detailsSerie/' + serie.idSerie"
                >
                  <i class="bi bi-play-circle me-2"></i>{{ serie.nombre }}
                </router-link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import ApiService from "@/services/ApiService";

const service = new ApiService();

export default {
  name: "MenuComponent",
  data() {
    return {
      series: [],
    };
  },
  mounted() {
    service.getSeries().then((data) => {
      this.series = data;
    });
  },
};
</script>

<style scoped>
.navbar-brand {
  font-size: 1.5rem;
}

.nav-link {
  transition: all 0.3s ease;
}

.nav-link:hover {
  transform: translateY(-2px);
}

.dropdown-item {
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background-color: #0d6efd;
  color: white;
  padding-left: 1.5rem;
}
</style>
