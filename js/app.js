const app = Vue.createApp({
    data() {
        return {
            busqueda: "",
            soloUrgentes: false,
            plantas: [
                { id: 1, nombre: "Cebolla Sector B", humedad: 15, ubicacion: "Sector B" },
                { id: 2, nombre: "Fresa Sector A", humedad: 30, ubicacion: "Sector A" },
                { id: 3, nombre: "Zanahoria Sector B", humedad: 18, ubicacion: "Sector B" },
                { id: 4, nombre: "Papa Sector C", humedad: 25, ubicacion: "Sector C" },
                { id: 5, nombre: "Maíz Sector A", humedad: 22, ubicacion: "Sector A" }
            ],
            seleccionados: []
        }
    },

    computed: {
        plantasFiltradas() {
            let resultado = this.plantas;

            resultado = resultado.filter(planta =>
                planta.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
            );

            if (this.soloUrgentes) {
                resultado = resultado.filter(planta => planta.humedad < 20);
            }

            return resultado;
        }
    },

    methods: {
  seleccionarPlanta(planta) {
    const existe = this.seleccionados.find(p => p.id === planta.id);

    if (!existe) {
      this.seleccionados.push(planta);
    }
  },

  generarReporte() {
    // Guardar en localStorage
    localStorage.setItem(
      "productosGranja",
      JSON.stringify(this.seleccionados)
    );

    // Abrir nueva ventana
    const ventana = window.open("", "_blank");

    const datos = JSON.parse(localStorage.getItem("productosGranja"));

    ventana.document.write(`
      <html>
      <head>
        <title>Reporte de Granja</title>
        <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css">
      </head>
      <body onload="window.print()" class="container mt-4">
        <h2 class="text-center mb-4">REPORTE DE PLANTAS SELECCIONADAS</h2>

        <table class="table table-bordered">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Humedad</th>
              <th>Ubicación</th>
            </tr>
          </thead>
          <tbody>
            ${
              datos.map(p => `
                <tr>
                  <td>${p.nombre}</td>
                  <td>${p.humedad}%</td>
                  <td>${p.ubicacion}</td>
                </tr>
              `).join("")
            }
          </tbody>
        </table>
      </body>
      </html>
    `);

    ventana.document.close();
  }
}

});

app.mount("#app");
