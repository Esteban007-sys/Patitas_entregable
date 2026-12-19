# Patitas v1.0 — Motor de Turnos e Historiales Clínicos

**Autor:** Esteban Zapata (`Esteban007-sys`)  
**Módulo:** Trayecto 2 · Algoritmia 2 — Semana 2 (Listas enlazadas, Pilas, Colas y Recursión)

Sistema en **JavaScript (Node.js con ES Modules)** para una clínica veterinaria que modela historiales clínicos con listas enlazadas, administra turnos de recepción con colas FIFO priorizadas, controla correcciones con pilas de deshacer/rehacer y consulta un catálogo anidado de servicios de forma recursiva.

## Estructura del repositorio

```text
Patitas/
├── src/
│   ├── structures/
│   │   ├── Nodo.js              # Nodo base (valor + siguiente)
│   │   ├── ListaEnlazada.js     # Lista simple O(1) en extremos + métodos recursivos
│   │   ├── Cola.js              # Cola FIFO en O(1) sin Array.shift()
│   │   └── Pila.js              # Pila LIFO en O(1) para deshacer/rehacer
│   ├── services/
│   │   ├── clinica.service.js   # RegistroVeterinario, GestorRecepcion, ControlHistorial y simulación
│   │   └── catalogo.service.js  # Recorrido, conteo, costos y búsqueda DFS recursiva del catálogo
│   ├── data/
│   │   └── clinica.data.js      # Historiales iniciales, turnos del sábado y catálogo anidado
│   └── index.js                 # Demostración completa v1.0 en consola
├── tests/
│   └── patitas.test.js          # Pruebas de casos borde, simulación, recursión y benchmark Cola vs Array
├── BITACORA.md                  # Tabla Lista vs. Arreglo, trazas FIFO/LIFO y pila de llamadas recursiva
└── package.json
```

## Cómo ejecutarlo

Requisitos: Node.js 18 o superior (sin dependencias externas).

```bash
# Ejecutar simulación completa (v0.1 + v0.2 + v1.0)
npm start

# Ejecutar todas las pruebas unitarias, casos borde y comparativa Cola vs Array.shift()
npm test
```

## Evolución por jornadas

- **Día 1 (v0.1 · Listas enlazadas):** `Nodo` y `ListaEnlazada` con punteros `cabeza`, `cola` y `longitud`, cubriendo inserción O(1) en extremos, búsqueda, inserción intermedia y eliminación en los 5 casos borde (vacía, único nodo, cabeza, medio y cola).
- **Día 2 (v0.2 · Pilas y colas):** `Cola` FIFO en O(1), `GestorRecepcion` con prioridad Urgencia > General, simulación del sábado con tiempos de espera promedio y `ControlHistorial` con dos pilas (`deshacer` / `rehacer`).
- **Día 3 (v1.0 · Recursión):** recorrido en profundidad del catálogo jerárquico (`contarServicios`, `calcularCostoRama`, `buscarRutaServicio`, `construirTrazaCatalogo`) y operaciones recursivas sobre `ListaEnlazada` (`contarRecursivo`, `sumarCostosRecursivo`, `buscarRecursivo`, `listarInversoRecursivo`).
