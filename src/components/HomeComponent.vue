<template>
  <div class="home-container">
    <div class="hero-section">
      <div class="container">
        <div class="row align-items-center min-vh-100">
          <div class="col-lg-6 text-center text-lg-start">
            <h1 class="display-1 fw-bold mb-4 animate-fade-in">
              <span class="text-gradient">Series</span> App
            </h1>
            <p class="lead fs-3 mb-5 text-muted">
              Gestiona tus series favoritas y personajes de manera fácil y
              divertida
            </p>
          </div>
          <div class="col-lg-6 text-center mt-5 mt-lg-0">
            <div class="hero-icon">
              <i class="bi bi-tv-fill"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="features-section py-5 bg-light">
      <div class="container">
        <h2 class="text-center display-5 fw-bold mb-5">Características</h2>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="feature-card text-center p-4">
              <div class="feature-icon mb-3">
                <i class="bi bi-collection-play"></i>
              </div>
              <h3 class="h4 fw-bold mb-3">Explora Series</h3>
              <p class="text-muted">
                Navega por todas tus series favoritas en un solo lugar
              </p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card text-center p-4">
              <div class="feature-icon mb-3">
                <i class="bi bi-people"></i>
              </div>
              <h3 class="h4 fw-bold mb-3">Gestiona Personajes</h3>
              <p class="text-muted">
                Crea y modifica personajes de forma sencilla
              </p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="feature-card text-center p-4">
              <div class="feature-icon mb-3">
                <i class="bi bi-star-fill"></i>
              </div>
              <h3 class="h4 fw-bold mb-3">Calificaciones IMDB</h3>
              <p class="text-muted">Consulta las puntuaciones de cada serie</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HomeComponent",
};
</script>

<style scoped>
.home-container {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.text-gradient {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.animate-fade-in {
  animation: fadeIn 1s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-icon {
  font-size: 15rem;
  color: rgba(255, 255, 255, 0.2);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

.btn-primary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border: none;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(245, 87, 108, 0.4);
}

.btn-outline-primary {
  border: 2px solid white;
  color: white;
  transition: all 0.3s ease;
}

.btn-outline-primary:hover {
  background: white;
  color: #764ba2;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(255, 255, 255, 0.3);
}

.feature-card {
  background: white;
  border-radius: 15px;
  transition: all 0.3s ease;
  height: 100%;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

.feature-icon {
  font-size: 4rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
