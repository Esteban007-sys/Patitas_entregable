/**
 * Funciones recursivas para recorrer el catalogo anidado de servicios veterinarios (Dia 3).
 */

/**
 * Cuenta recursivamente todos los servicios disponibles dentro de una categoria y sus subcategorias.
 * Caso base: nodo sin servicios ni subcategorias -> 0.
 * @param {Object} categoria - Nodo del catalogo
 * @returns {number}
 */
export function contarServicios(categoria) {
  if (!categoria) {
    return 0;
  }

  let total = Array.isArray(categoria.servicios) ? categoria.servicios.length : 0;

  if (Array.isArray(categoria.subcategorias)) {
    for (const sub of categoria.subcategorias) {
      total += contarServicios(sub);
    }
  }

  return total;
}

/**
 * Calcula recursivamente el costo total de un paquete o rama completa del catalogo.
 * @param {Object} categoria - Nodo del catalogo
 * @returns {number}
 */
export function calcularCostoRama(categoria) {
  if (!categoria) {
    return 0;
  }

  let suma = 0;
  if (Array.isArray(categoria.servicios)) {
    for (const servicio of categoria.servicios) {
      suma += Number(servicio.precio || 0);
    }
  }

  if (Array.isArray(categoria.subcategorias)) {
    for (const sub of categoria.subcategorias) {
      suma += calcularCostoRama(sub);
    }
  }

  return suma;
}

/**
 * Busca en profundidad (DFS recursivo) un servicio por nombre y retorna la ruta completa de categorias.
 * @param {Object} categoria - Nodo actual del catalogo
 * @param {string} nombreBuscado - Nombre exacto o parcial del servicio
 * @param {Array<string>} rutaActual - Camino recorrido en la pila de llamadas
 * @returns {{ruta: Array<string>, servicio: Object}|null}
 */
export function buscarRutaServicio(categoria, nombreBuscado, rutaActual = []) {
  if (!categoria || typeof nombreBuscado !== 'string') {
    return null;
  }

  // Paso 1: Construimos la ruta incluyendo la categoria actual
  const nuevaRuta = [...rutaActual, categoria.nombre];
  const objetivo = nombreBuscado.trim().toLowerCase();

  // Paso 2: Caso base - buscamos en los servicios directos de esta categoria
  if (Array.isArray(categoria.servicios)) {
    for (const servicio of categoria.servicios) {
      if (servicio.nombre.toLowerCase().includes(objetivo)) {
        return { ruta: nuevaRuta, servicio };
      }
    }
  }

  // Paso 3: Caso recursivo - exploramos cada subcategoria en profundidad
  if (Array.isArray(categoria.subcategorias)) {
    for (const sub of categoria.subcategorias) {
      const encontrado = buscarRutaServicio(sub, nombreBuscado, nuevaRuta);
      if (encontrado) {
        return encontrado;
      }
    }
  }

  return null;
}

/**
 * Recorre el catalogo registrando una traza legible de la pila de llamadas (nivel de profundidad).
 * @param {Object} categoria - Nodo actual
 * @param {number} nivel - Profundidad actual de recursion
 * @param {Array<string>} traza - Lineas de salida acumuladas
 * @returns {Array<string>}
 */
export function construirTrazaCatalogo(categoria, nivel = 0, traza = []) {
  if (!categoria) {
    return traza;
  }

  const sangria = '  '.repeat(nivel);
  traza.push(`${sangria}[Nivel ${nivel}] ${categoria.nombre}`);

  if (Array.isArray(categoria.servicios)) {
    for (const s of categoria.servicios) {
      traza.push(`${sangria}  - ${s.nombre} ($${s.precio.toLocaleString('es-CO')})`);
    }
  }

  if (Array.isArray(categoria.subcategorias)) {
    for (const sub of categoria.subcategorias) {
      construirTrazaCatalogo(sub, nivel + 1, traza);
    }
  }

  return traza;
}
