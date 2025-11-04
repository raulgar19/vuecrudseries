import Global from "@/Global";
import axios from "axios";

export default class ApiService {
  getSeries() {
    return new Promise(function (resolve) {
      var url = Global.apiSeries;
      var request = "api/series";

      fetch(url + request)
        .then((response) => response.json())
        .then((data) => {
          console.log("Obteniendo series...");
          resolve(data);
        });
    });
  }

  getPersonajes() {
    return new Promise(function (resolve) {
      var url = Global.apiSeries;
      var request = "api/personajes";

      axios.get(url + request).then((response) => {
        resolve(response.data);
      });
    });
  }

  getSerie(id) {
    return new Promise(function (resolve) {
      var url = Global.apiSeries;
      var request = "api/series/" + id;

      axios.get(url + request).then((response) => {
        console.log("Obteniendo detalles de la serie...");
        resolve(response.data);
      });
    });
  }

  getPersonajesSerie(id) {
    return new Promise(function (resolve) {
      var url = Global.apiSeries;
      var request = "api/series/personajesserie/" + id;

      axios.get(url + request).then((response) => {
        console.log("Obteniendo personajes de la serie...");
        resolve(response.data);
      });
    });
  }

  createPersonaje(personaje) {
    return new Promise(function (resolve) {
      var url = Global.apiSeries;
      var request = "api/personajes/";

      axios.post(url + request, personaje).then((response) => {
        console.log("Creando personaje...");
        resolve(response.data);
      });
    });
  }

  modificarPersonaje(idSerie, idPersonaje) {
    return new Promise(function () {
      var url = Global.apiSeries;
      var request = "/api/personajes/" + idPersonaje + "/" + idSerie;

      axios.put(url + request).then(() => {
        console.log("Modificando personaje...");
      });
    });
  }
}
