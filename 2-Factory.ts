interface Equipo {
  detalles(): string;
}

enum TipoEquipo {
  notebook = "Notebook",
  desktop = "Desktop",
  servidor = "Servidor",
}

interface BaseEquipo {
  nombre: string;
  ram: string;
  procesador: string;
}

class Notebook implements Equipo {
  private readonly tipo = TipoEquipo.notebook;

  constructor(private props: BaseEquipo) {}

  public detalles(): string {
    return `Tipo: ${this.tipo}, Nombre: ${this.props.nombre}, RAM: ${this.props.ram}, Procesador: ${this.props.procesador}`;
  }
}

class Desktop implements Equipo {
  private readonly tipo = TipoEquipo.desktop;

  constructor(private props: BaseEquipo) {}

  public detalles(): string {
    return `Tipo: ${this.tipo}, Nombre: ${this.props.nombre}, RAM: ${this.props.ram}, Procesador: ${this.props.procesador}`;
  }
}

class Servidor implements Equipo {
  private readonly tipo = TipoEquipo.servidor;

  constructor(private props: BaseEquipo) {}

  public detalles(): string {
    return `Tipo: ${this.tipo}, Nombre: ${this.props.nombre}, RAM: ${this.props.ram}, Procesador: ${this.props.procesador}`;
  }
}

class EquipoFactory {
  public crearEquipo(
    tipo: TipoEquipo,
    nombre: string,
    ram: string,
    procesador: string
  ): Equipo {
    const props: BaseEquipo = { nombre, ram, procesador };

    switch (tipo) {
      case TipoEquipo.notebook:
        return new Notebook(props);
      case TipoEquipo.desktop:
        return new Desktop(props);
      case TipoEquipo.servidor:
        return new Servidor(props);
      default:
        throw new Error(`Tipo de equipo no soportado: ${tipo}`);
    }
  }
}

const factory = new EquipoFactory();

const notebook = factory.crearEquipo(
  TipoEquipo.notebook,
  "Dell XPS",
  "16GB",
  "i7"
);
console.log(notebook.detalles());

const desktop = factory.crearEquipo(
  TipoEquipo.desktop,
  "Workstation Pro",
  "32GB",
  "Ryzen 9"
);
console.log(desktop.detalles());

const servidor = factory.crearEquipo(
  TipoEquipo.servidor,
  "Dell PowerEdge",
  "128GB",
  "Xeon Platinum"
);
console.log(servidor.detalles());
