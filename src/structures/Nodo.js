/**
 * Nodo base utilizado por las estructuras enlazadas (lista, cola y pila).
 */
export class Nodo {
  /**
   * @param {*} valor - Informacion guardada en el nodo
   */
  constructor(valor) {
    this.valor = valor;
    this.siguiente = null;
  }
}
