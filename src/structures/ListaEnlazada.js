import { Nodo } from './Nodo.js';

/**
 * Lista enlazada simple con punteros cabeza/cola e implementacion de operaciones
 * iterativas (Dia 1) y recursivas (Dia 3).
 */
export class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.longitud = 0;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerLongitud() {
    return this.longitud;
  }

  /**
   * Inserta un nodo al final de la lista en O(1).
   * @param {*} valor - Dato a guardar
   */
  insertarAlFinal(valor) {
    // Paso 1: Creamos el nodo nuevo
    const nuevo = new Nodo(valor);

    // Paso 2: Si la lista esta vacia, cabeza y cola apuntan al mismo nodo
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      // Paso 3: Enlazamos despues de la cola actual y movemos la cola
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.longitud += 1;
  }

  /**
   * Inserta un nodo al inicio de la lista en O(1).
   * @param {*} valor - Dato a guardar
   */
  insertarAlInicio(valor) {
    const nuevo = new Nodo(valor);

    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.longitud += 1;
  }

  /**
   * Busca el primer elemento que cumpla un predicado en O(n).
   * @param {Function} predicado - Funcion evaluadora (valor) => boolean
   * @returns {*|null} Primer valor coincidente o null
   */
  buscar(predicado) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (predicado(actual.valor)) {
        return actual.valor;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  /**
   * Inserta un nuevo valor inmediatamente despues del primer nodo que cumpla el predicado.
   * Complejidad: O(n).
   * @param {Function} predicado - Condicion del nodo de referencia
   * @param {*} valor - Nuevo dato a insertar
   * @returns {boolean} true si se inserto, false si no se encontro el nodo de referencia
   */
  insertarDespuesDe(predicado, valor) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (predicado(actual.valor)) {
        const nuevo = new Nodo(valor);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.longitud += 1;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  /**
   * Elimina el primer nodo que cumpla el predicado cuidando todos los casos borde
   * (lista vacia, unico nodo, cabeza, medio y cola). Complejidad: O(n).
   * @param {Function} predicado - Condicion de eliminacion
   * @returns {*|null} Valor eliminado o null si no existe coincidencia
   */
  eliminar(predicado) {
    if (this.estaVacia()) {
      return null;
    }

    // Paso 1: Caso especial cuando el nodo a eliminar es la cabeza
    if (predicado(this.cabeza.valor)) {
      const eliminado = this.cabeza.valor;
      this.cabeza = this.cabeza.siguiente;
      this.longitud -= 1;

      if (this.cabeza === null) {
        this.cola = null;
      }
      return eliminado;
    }

    // Paso 2: Recorremos conservando referencia al nodo anterior
    let anterior = this.cabeza;
    let actual = this.cabeza.siguiente;

    while (actual !== null) {
      if (predicado(actual.valor)) {
        const eliminado = actual.valor;
        anterior.siguiente = actual.siguiente;
        this.longitud -= 1;

        if (actual === this.cola) {
          this.cola = anterior;
        }
        return eliminado;
      }
      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.valor);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const items = [];
    this.recorrer((valor) => items.push(valor));
    return items;
  }

  // ================= OPERACIONES RECURSIVAS (DIA 3) =================

  /**
   * Cuenta nodos de forma recursiva (Caso base: nodo === null -> 0).
   * Complejidad: O(n) tiempo, O(n) espacio en pila de llamadas.
   */
  contarRecursivo(nodo = this.cabeza) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this.contarRecursivo(nodo.siguiente);
  }

  /**
   * Suma el costo total de las atenciones de forma recursiva.
   * Complejidad: O(n) tiempo, O(n) espacio en pila de llamadas.
   */
  sumarCostosRecursivo(nodo = this.cabeza) {
    if (nodo === null) {
      return 0;
    }
    return Number(nodo.valor?.costo || 0) + this.sumarCostosRecursivo(nodo.siguiente);
  }

  /**
   * Busca de forma recursiva el primer elemento que cumple el predicado.
   * @param {Function} predicado - Condicion de busqueda
   * @param {Nodo|null} nodo - Nodo actual
   * @returns {*|null}
   */
  buscarRecursivo(predicado, nodo = this.cabeza) {
    if (nodo === null) {
      return null;
    }
    if (predicado(nodo.valor)) {
      return nodo.valor;
    }
    return this.buscarRecursivo(predicado, nodo.siguiente);
  }

  /**
   * Retorna los valores de la lista en orden inverso aprovechando el retorno de la recursion.
   * @param {Nodo|null} nodo - Nodo actual
   * @param {Array} acumulador - Arreglo acumulado al desenrollar la pila
   * @returns {Array<*>}
   */
  listarInversoRecursivo(nodo = this.cabeza, acumulador = []) {
    if (nodo === null) {
      return acumulador;
    }
    this.listarInversoRecursivo(nodo.siguiente, acumulador);
    acumulador.push(nodo.valor);
    return acumulador;
  }
}
