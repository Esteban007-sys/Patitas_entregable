# Bitácora Técnica — Patitas v1.0

**Autor:** Esteban Zapata (`Esteban007-sys`)  
**Fecha:** 2026-12-18

---

## 1. Comparativa: Lista enlazada vs. Arreglo (`Dia 1`)

| Operación | Lista Enlazada (`cabeza` + `cola`) | Arreglo JS (`Array`) | Comentario aplicado a Patitas |
| :--- | :---: | :---: | :--- |
| Insertar al inicio | **O(1)** | O(n) (`unshift`) | Útil para insertar registros históricos anteriores sin correr todo el arreglo. |
| Insertar al final | **O(1)** | O(1) amortizado (`push`) | Gracias al puntero `cola` no hay que recorrer toda la lista. |
| Acceso por índice `i` | O(n) | **O(1)** | En historiales médicos recorremos cronológicamente, no por posición fija. |
| Eliminar al inicio | **O(1)** | O(n) (`shift`) | Razón clave por la que `Cola` basada en nodos supera ampliamente a `Array.shift()`. |
| Buscar por condición | O(n) | O(n) | Recorrido secuencial hasta hallar la primera coincidencia. |
| Eliminar un nodo conocido el anterior | **O(1)** | O(n) (`splice`) | Solo se reenlaza `anterior.siguiente = actual.siguiente`. |

### Casos borde verificados en `ListaEnlazada.eliminar()`
1. **Lista vacía:** retorna `null` sin lanzar error.
2. **Único nodo:** `cabeza` y `cola` quedan en `null` y `longitud = 0`.
3. **Eliminar cabeza (con más nodos):** `cabeza` avanza a `cabeza.siguiente`.
4. **Eliminar nodo intermedio:** `anterior.siguiente` salta directamente a `actual.siguiente`.
5. **Eliminar cola:** `anterior.siguiente = null` y `cola` pasa a apuntar a `anterior`.

---

## 2. Traza de recepción y prioridad (`Dia 2`)

Reglas aplicadas en `simularJornadaRecepcion(TURNOS_SABADO, 20)`:
- Cada consulta dura **20 minutos**.
- Cuando termina una consulta, todas las mascotas que llegaron hasta ese minuto se encolan en `colaUrgencias` o `colaGenerales`.
- Siempre se atiende primero `colaUrgencias` en orden FIFO; solo cuando está vacía se atiende `colaGenerales`.

| # | Mascota | Tipo | Llegada | Inicio | Fin | Espera |
| :-: | :--- | :--- | :-: | :-: | :-: | :-: |
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 min |

- **Promedio de espera en Urgencias:** `(10 + 15 + 0) / 3 = 8.33 min`
- **Promedio de espera en Generales:** `(0 + 75 + 80 + 80) / 4 = 58.75 min`

### Traza de Deshacer / Rehacer (`ControlHistorial`)
1. Se registra `"Dificultad para respirar"` -> `pilaDeshacer: [A-09]`, `pilaRehacer: []`.
2. Se registra por error `"Error de digitacion (limpieza)"` -> `pilaDeshacer: [A-10, A-09]`, `pilaRehacer: []`.
3. `deshacer()` elimina `A-10` del historial y lo mueve a `pilaRehacer: [A-10]`.
4. Al registrar la atención correcta `"Refuerzo vacunal"`, `pilaRehacer` se reinicia a `[]` para evitar estados inconsistentes.

---

## 3. Traza de la pila de llamadas recursiva (`Dia 3`)

### Búsqueda DFS: `buscarRutaServicio(CATALOGO_SERVICIOS, "Refuerzo vacunal")`
1. Entra a `[Nivel 0] Clínica Veterinaria Patitas` (no tiene servicios directos; baja a `subcategorias`).
2. Entra a `[Nivel 1] Medicina Preventiva` (revisa `Vacunación anual`, `Desparasitación`; no coincide; baja a `subcategorias`).
3. Entra a `[Nivel 2] Paquete Cachorro` (revisa `Primera consulta cachorro`, luego encuentra **`Refuerzo vacunal`**).
4. **Caso base alcanzado:** retorna `{ ruta: ['Clínica Veterinaria Patitas', 'Medicina Preventiva', 'Paquete Cachorro'], servicio }` y desenrolla la pila sin recorrer las demás ramas.

### ¿Cuándo preferir recursión vs. iteración?
- **Catálogo anidado de servicios (árbol de profundidad arbitraria):** la recursión es mucho más clara y natural porque la profundidad de las subcategorías no es fija (`O(h)` en pila de llamadas, donde `h` es la profundidad del árbol, típicamente pequeña).
- **Lista enlazada muy larga (`n` miles de nodos):** aunque `contarRecursivo` y `sumarCostosRecursivo` son útiles para practicar el pensamiento recursivo, en producción conviene la versión iterativa (`while`) porque usa **O(1)** de espacio y evita un posible `Maximum call stack size exceeded` (`O(n)` en pila).
