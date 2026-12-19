import { Nodo } from './Nodo.js';

/**
 * Cola FIFO (First In, First Out) implementada con nodos enlazados.
 * Todas las operaciones son O(1), evitando el desplazamiento O(n) de Array.shift().
 */
export class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.frente === null;
  }

  obtenerLongitud() {
    return this.longitud;
  }

  /**
   * Agrega un turno al final de la cola en O(1).
   * @param {*} valor - Elemento a encolar
   */
  encolar(valor) {
    const nuevo = new Nodo(valor);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this.longitud += 1;
  }

  /**
   * Retira y devuelve el elemento al frente de la cola en O(1).
   * @returns {*|null}
   */
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }
    const valor = this.frente.valor;
    this.frente = this.frente.siguiente;
    this.longitud -= 1;

    if (this.estaVacia()) {
      this.final = null;
    }
    return valor;
  }

  verFrente() {
    return this.estaVacia() ? null : this.frente.valor;
  }
}
