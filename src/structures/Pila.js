import { Nodo } from './Nodo.js';

/**
 * Pila LIFO (Last In, First Out) implementada con nodos enlazados en O(1).
 */
export class Pila {
  constructor() {
    this.tope = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.tope === null;
  }

  obtenerLongitud() {
    return this.longitud;
  }

  /**
   * Inserta un elemento sobre el tope actual en O(1).
   * @param {*} valor - Dato o comando a apilar
   */
  apilar(valor) {
    const nuevo = new Nodo(valor);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.longitud += 1;
  }

  /**
   * Extrae y devuelve el elemento del tope en O(1).
   * @returns {*|null}
   */
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const valor = this.tope.valor;
    this.tope = this.tope.siguiente;
    this.longitud -= 1;
    return valor;
  }

  verTope() {
    return this.estaVacia() ? null : this.tope.valor;
  }

  aArreglo() {
    const items = [];
    let actual = this.tope;
    while (actual !== null) {
      items.push(actual.valor);
      actual = actual.siguiente;
    }
    return items;
  }
}
