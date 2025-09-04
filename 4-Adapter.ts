class InventarioViejo {
  private items: string[] = [];

  public agregarItem(item: string) {
    this.items.push(item);
  }

  public listarItems() {
    return this.items;
  }
}

interface Equipo {
  nombre: string;
  tipo: string;
  estado: string;
}

class AdaptadorInventario {
  private inventarioViejo: InventarioViejo;

  constructor(inventarioViejo: InventarioViejo) {
    this.inventarioViejo = inventarioViejo;
  }

  public agregarEquipo(nombre: string, tipo: string, estado: string) {
    const item = JSON.stringify({ nombre, tipo, estado });
    this.inventarioViejo.agregarItem(item);
  }

  public listarEquipos(): Equipo[] {
    return this.inventarioViejo.listarItems().map((item) => JSON.parse(item));
  }
}
const inventarioViejo = new InventarioViejo();
const adaptador = new AdaptadorInventario(inventarioViejo);

adaptador.agregarEquipo("Notebook HP", "Notebook", "en reparación");

console.log(adaptador.listarEquipos());
