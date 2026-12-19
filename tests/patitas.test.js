import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { ListaEnlazada } from '../src/structures/ListaEnlazada.js';
import { Cola } from '../src/structures/Cola.js';
import { Pila } from '../src/structures/Pila.js';
import {
  RegistroVeterinario,
  GestorRecepcion,
  ControlHistorial,
  simularJornadaRecepcion,
} from '../src/services/clinica.service.js';
import {
  contarServicios,
  calcularCostoRama,
  buscarRutaServicio,
} from '../src/services/catalogo.service.js';
import { TURNOS_SABADO, CATALOGO_SERVICIOS } from '../src/data/clinica.data.js';

// Paso 1: Casos borde de ListaEnlazada (vacia, cabeza, medio, cola, unico elemento)
const lista = new ListaEnlazada();
assert.equal(lista.estaVacia(), true);
assert.equal(lista.eliminar(() => true), null);

lista.insertarAlFinal({ id: 1, motivo: 'Vacuna', costo: 85000 });
assert.equal(lista.cabeza, lista.cola);
assert.equal(lista.eliminar((x) => x.id === 1).id, 1);
assert.equal(lista.estaVacia(), true);
assert.equal(lista.cola, null);

lista.insertarAlFinal({ id: 1, motivo: 'Control', costo: 40000 });
lista.insertarAlInicio({ id: 0, motivo: 'Ingreso', costo: 30000 });
assert.equal(lista.insertarDespuesDe((x) => x.id === 1, { id: 2, motivo: 'Dental', costo: 150000 }), true);
assert.deepEqual(lista.aArreglo().map((x) => x.id), [0, 1, 2]);
assert.equal(lista.cola.valor.id, 2);

// Paso 2: Equivalencia entre metodos iterativos y recursivos (Dia 3)
assert.equal(lista.contarRecursivo(), lista.obtenerLongitud());
assert.equal(lista.sumarCostosRecursivo(), 220000);
assert.equal(lista.buscarRecursivo((x) => x.motivo === 'Dental').id, 2);
assert.deepEqual(lista.listarInversoRecursivo().map((x) => x.id), [2, 1, 0]);

// Eliminar nodo intermedio y luego cola
assert.equal(lista.eliminar((x) => x.id === 1).id, 1);
assert.equal(lista.eliminar((x) => x.id === 2).id, 2);
assert.equal(lista.cabeza.valor.id, 0);
assert.equal(lista.cola.valor.id, 0);

// Paso 3: Cola FIFO y prioridad de recepcion (Dia 2)
const cola = new Cola();
assert.equal(cola.desencolar(), null);
cola.encolar('T1');
cola.encolar('T2');
assert.equal(cola.verFrente(), 'T1');
assert.equal(cola.desencolar(), 'T1');
assert.equal(cola.desencolar(), 'T2');
assert.equal(cola.estaVacia(), true);

const recepcion = new GestorRecepcion();
recepcion.registrarLlegada({ mascota: 'Max', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
assert.equal(recepcion.llamarSiguiente().mascota, 'Luna');
assert.equal(recepcion.llamarSiguiente().mascota, 'Max');

const sim = simularJornadaRecepcion(TURNOS_SABADO, 20);
assert.equal(sim.atendidos.length, 7);
assert.equal(sim.atendidos[0].mascota, 'Toby');
assert.equal(sim.atendidos[1].mascota, 'Luna'); // Urgencia entra antes que Max
assert.equal(sim.atendidos[3].mascota, 'Rocky'); // Llega justo a las 09:00 y entra por prioridad
assert.equal(sim.promedioUrgencias, 8.33);
assert.equal(sim.promedioGenerales, 58.75);

// Paso 4: Pila LIFO y Deshacer / Rehacer
const pila = new Pila();
assert.equal(pila.desapilar(), null);
pila.apilar('A');
pila.apilar('B');
assert.equal(pila.desapilar(), 'B');
assert.equal(pila.verTope(), 'A');

const reg = new RegistroVeterinario();
const ctrl = new ControlHistorial(reg);
ctrl.agregarAtencion('Lola', { motivo: 'Consulta', costo: 50000 });
ctrl.agregarAtencion('Lola', { motivo: 'Error', costo: 99999 });
ctrl.deshacer();
assert.equal(reg.obtenerHistorial('Lola').obtenerLongitud(), 1);
ctrl.rehacer();
assert.equal(reg.obtenerHistorial('Lola').obtenerLongitud(), 2);
ctrl.deshacer();
ctrl.agregarAtencion('Lola', { motivo: 'Correcta', costo: 60000 });
assert.equal(ctrl.rehacer(), null); // Nueva accion limpia pilaRehacer

// Paso 5: Catalogo recursivo DFS (Dia 3)
assert.equal(contarServicios(CATALOGO_SERVICIOS), 9);
assert.equal(calcularCostoRama(CATALOGO_SERVICIOS), 860000);
const ruta = buscarRutaServicio(CATALOGO_SERVICIOS, 'Control posquirúrgico');
assert.deepEqual(ruta.ruta, ['Clínica Veterinaria Patitas', 'Cirugía y Odontología', 'Seguimiento']);
assert.equal(buscarRutaServicio(CATALOGO_SERVICIOS, 'Inexistente'), null);

// Paso 6: Benchmark rapido Cola O(1) vs Array.shift() O(n) con 25.000 operaciones
const N = 25000;
const tCola = performance.now();
const colaBench = new Cola();
for (let i = 0; i < N; i++) colaBench.encolar(i);
for (let i = 0; i < N; i++) colaBench.desencolar();
const msCola = Number((performance.now() - tCola).toFixed(2));

const tArr = performance.now();
const arrBench = [];
for (let i = 0; i < N; i++) arrBench.push(i);
for (let i = 0; i < N; i++) arrBench.shift();
const msArr = Number((performance.now() - tArr).toFixed(2));

console.log(`OK: Todas las pruebas de Patitas v1.0 pasaron. (25k ops -> Cola O(1): ${msCola} ms vs Array.shift() O(n): ${msArr} ms)`);
