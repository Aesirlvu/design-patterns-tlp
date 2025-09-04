interface Observador {
  actualizar(estado: string): void;
}

class Soporte implements Observador {
  public actualizar(estado: string): void {
    console.log(`Soporte notificado ha cambiado su estado a ${estado}.`);
  }
}

class Equipo {
  private nombre: string;
  private tipo: string;
  private estado: string;
  private observadores: Observador[] = [];

  constructor(nombre: string, tipo: string, estado: string) {
    this.nombre = nombre;
    this.tipo = tipo;
    this.estado = estado;
    this.tipo = tipo;
  }

  public cambiarEstado(nuevoEstado: string): void {
    this.estado = nuevoEstado;
    this.notificarObservadores();
  }

  public agregarObservador(observador: Observador): void {
    this.observadores.push(observador);
  }

  private notificarObservadores(): void {
    this.observadores.forEach((observador) =>
      observador.actualizar(this.estado)
    );
  }
}

const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portátil", "disponible");
equipo.agregarObservador(soporte);
equipo.cambiarEstado("en reparación");
// Soporte notificado: Notebook HP ha cambiado su estado a en reparación.
