import { ListaEnlazada } from '../structures/ListaEnlazada.js';
import { Cola } from '../structures/Cola.js';
import { Pila } from '../structures/Pila.js';

/**
 * Mantiene el registro de historiales clinicos por mascota usando un Map<string, ListaEnlazada>.
 */
export class RegistroVeterinario {
  constructor() {
    this.historiales = new Map();
  }

  registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).insertarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  obtenerMascotas() {
    return Array.from(this.historiales.keys());
  }
}

/**
 * Gestor de recepcion con dos colas FIFO independientes: Urgencias tiene prioridad sobre Generales.
 */
export class GestorRecepcion {
  constructor() {
    this.colaUrgencias = new Cola();
    this.colaGenerales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') {
      this.colaUrgencias.encolar(turno);
    } else {
      this.colaGenerales.encolar(turno);
    }
  }

  llamarSiguiente() {
    if (!this.colaUrgencias.estaVacia()) {
      return this.colaUrgencias.desencolar();
    }
    if (!this.colaGenerales.estaVacia()) {
      return this.colaGenerales.desencolar();
    }
    return null;
  }

  hayPendientes() {
    return !this.colaUrgencias.estaVacia() || !this.colaGenerales.estaVacia();
  }
}

/**
 * Control transaccional del registro clinico con soporte de Deshacer y Rehacer mediante dos pilas.
 */
export class ControlHistorial {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  /**
   * Registra una atencion, guarda el comando en pilaDeshacer y limpia pilaRehacer.
   */
  agregarAtencion(mascota, atencion) {
    // Paso 1: Aplicamos el cambio en el historial
    this.registro.registrarAtencion(mascota, atencion);

    // Paso 2: Guardamos la accion para poder revertirla luego
    this.pilaDeshacer.apilar({ tipo: 'AGREGAR', mascota, atencion });

    // Paso 3: Toda nueva accion invalida la rama previa de rehacer
    this.pilaRehacer = new Pila();
  }

  /**
   * Revierte la ultima accion registrada y la mueve a la pila de rehacer.
   */
  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (!accion) {
      return null;
    }

    if (accion.tipo === 'AGREGAR') {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar((item) => item === accion.atencion);
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  /**
   * Reaplica la ultima accion deshecha y la devuelve a la pila de deshacer.
   */
  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (!accion) {
      return null;
    }

    if (accion.tipo === 'AGREGAR') {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

/**
 * Simula la atencion de una jornada completa procesando llegadas por orden cronologico
 * y despachando turnos de 20 minutos con prioridad de urgencias.
 * @param {Array<Object>} turnos - Lista de turnos con horaLlegada en minutos
 * @param {number} duracionMinutos - Duracion fija por consulta
 * @returns {{atendidos: Array<Object>, promedioUrgencias: number, promedioGenerales: number}}
 */
export function simularJornadaRecepcion(turnos, duracionMinutos = 20) {
  // Paso 1: Ordenamos una copia de los turnos por hora de llegada
  const pendientes = [...turnos].sort((a, b) => a.horaLlegada - b.horaLlegada);
  const recepcion = new GestorRecepcion();
  const atendidos = [];

  let indice = 0;
  let reloj = pendientes.length > 0 ? pendientes[0].horaLlegada : 0;

  // Paso 2: Avanzamos evento a evento encolando llegadas y atendiendo segun prioridad
  while (indice < pendientes.length || recepcion.hayPendientes()) {
    while (indice < pendientes.length && pendientes[indice].horaLlegada <= reloj) {
      recepcion.registrarLlegada(pendientes[indice]);
      indice += 1;
    }

    if (!recepcion.hayPendientes()) {
      reloj = pendientes[indice].horaLlegada;
      continue;
    }

    const turno = recepcion.llamarSiguiente();
    const inicio = Math.max(reloj, turno.horaLlegada);
    const fin = inicio + duracionMinutos;
    const espera = inicio - turno.horaLlegada;

    atendidos.push({
      orden: atendidos.length + 1,
      mascota: turno.mascota,
      tipo: turno.tipo,
      motivo: turno.motivo,
      llegada: formatearHora(turno.horaLlegada),
      inicio: formatearHora(inicio),
      fin: formatearHora(fin),
      esperaMin: espera,
    });

    reloj = fin;
  }

  // Paso 3: Calculamos promedios de espera separados por tipo
  const urgencias = atendidos.filter((t) => t.tipo === 'Urgencia');
  const generales = atendidos.filter((t) => t.tipo !== 'Urgencia');
  const promedio = (lista) =>
    lista.length === 0 ? 0 : Number((lista.reduce((s, t) => s + t.esperaMin, 0) / lista.length).toFixed(2));

  return {
    atendidos,
    promedioUrgencias: promedio(urgencias),
    promedioGenerales: promedio(generales),
  };
}

export function formatearHora(minutosTotales) {
  const horas = String(Math.floor(minutosTotales / 60)).padStart(2, '0');
  const minutos = String(minutosTotales % 60).padStart(2, '0');
  return `${horas}:${minutos}`;
}
