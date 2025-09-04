// patrón Singleton para el inventario

// objetivo: implementar un patrón Singleton
// para gestionar el inventario de equipos informaticos

interface Producto {
  nombre: string;
  tipo: "Portatil" | "Escritorio" | "Hardware";
  status: "Disponible" | "No disponible" | "En reparacion";
}

class Inventario {
  private static instancia: Inventario;
  private productos: Producto[] = [];

  private constructor() {}

  public static obtenerInstancia(): Inventario {
    if (!Inventario.instancia) {
      Inventario.instancia = new Inventario();
    }
    return Inventario.instancia;
  }

  public agregarEquipo(
    nombre: Producto["nombre"],
    tipo: Producto["tipo"],
    status: Producto["status"]
  ) {
    this.productos.push({
      nombre,
      tipo,
      status,
    });
  }
  public listarEquipo(): Producto[] {
    return this.productos;
  }
}

const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo(
  "Notebook Lenovo ideaPad",
  "Portatil",
  "No disponible"
);
console.log(inventario.listarEquipo());
