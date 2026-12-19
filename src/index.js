import {
  HISTORIALES_INICIALES,
  TURNOS_SABADO,
  CATALOGO_SERVICIOS,
} from './data/clinica.data.js';
import {
  RegistroVeterinario,
  ControlHistorial,
  simularJornadaRecepcion,
} from './services/clinica.service.js';
import {
  contarServicios,
  calcularCostoRama,
  buscarRutaServicio,
  construirTrazaCatalogo,
} from './services/catalogo.service.js';

function formatoCOP(valor) {
  return `$${Number(valor).toLocaleString('es-CO')}`;
}

function ejecutarPatitas() {
  console.log('==========================================================');
  console.log('       PATITAS v1.0 - MOTOR DE TURNOS E HISTORIALES       ');
  console.log('==========================================================');

  // ==================== DIA 1: HISTORIALES ENLAZADOS ====================
  const registro = new RegistroVeterinario();
  for (const ficha of HISTORIALES_INICIALES) {
    for (const atencion of ficha.atenciones) {
      registro.registrarAtencion(ficha.mascota, atencion);
    }
  }

  console.log('\n[1] Historiales clinicos (Listas Enlazadas - v0.1)');
  for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const totalCosto = historial.sumarCostosRecursivo();
    const vacuna = historial.buscar((a) => a.motivo.includes('Vacunación'));

    console.log(`\n- Mascota: ${mascota} (${historial.obtenerLongitud()} atenciones | Total: ${formatoCOP(totalCosto)})`);
    historial.recorrer((a) => {
      console.log(`    ${a.fecha} | ${a.motivo.padEnd(22)} | ${a.veterinario.padEnd(10)} | ${formatoCOP(a.costo)}`);
    });
    console.log(`    Ultima vacunacion: ${vacuna ? `${vacuna.fecha} (${vacuna.veterinario})` : 'Sin registro'}`);
  }

  // ==================== DIA 2: RECEPCION + DESHACER/REHACER ====================
  console.log('\n[2] Simulacion de recepcion del sabado (Colas con prioridad - v0.2)');
  const simulacion = simularJornadaRecepcion(TURNOS_SABADO, 20);
  console.table(simulacion.atendidos);
  console.log(
    `Promedio espera -> Urgencias: ${simulacion.promedioUrgencias} min | Generales: ${simulacion.promedioGenerales} min`
  );

  console.log('\n[3] Correccion de historial con Pilas Deshacer / Rehacer (v0.2)');
  const control = new ControlHistorial(registro);
  control.agregarAtencion('Rocky', {
    id: 'A-09',
    fecha: '19/12',
    motivo: 'Dificultad para respirar',
    veterinario: 'Dra. Ríos',
    costo: 95000,
  });
  control.agregarAtencion('Rocky', {
    id: 'A-10',
    fecha: '19/12',
    motivo: 'Error de digitacion (limpieza)',
    veterinario: 'Dr. Gómez',
    costo: 150000,
  });
  const revertida = control.deshacer();
  control.agregarAtencion('Rocky', {
    id: 'A-11',
    fecha: '19/12',
    motivo: 'Refuerzo vacunal',
    veterinario: 'Dra. Ríos',
    costo: 75000,
  });
  console.log(`- Accion deshecha: "${revertida.atencion.motivo}"`);
  console.log(
    '- Historial final de Rocky:',
    registro.obtenerHistorial('Rocky').aArreglo().map((a) => a.motivo).join(' -> ')
  );

  // ==================== DIA 3: RECURSION ====================
  console.log('\n[4] Catalogo de servicios anidado y recursion sobre historial (v1.0)');
  const lineasTraza = construirTrazaCatalogo(CATALOGO_SERVICIOS);
  console.log(lineasTraza.join('\n'));
  console.log(`\n- Total servicios en catalogo : ${contarServicios(CATALOGO_SERVICIOS)}`);
  console.log(`- Valor suma del catalogo     : ${formatoCOP(calcularCostoRama(CATALOGO_SERVICIOS))}`);

  const busqueda = buscarRutaServicio(CATALOGO_SERVICIOS, 'Refuerzo vacunal');
  if (busqueda) {
    console.log(`- Ruta DFS "Refuerzo vacunal" : ${busqueda.ruta.join(' > ')} (${formatoCOP(busqueda.servicio.precio)})`);
  }

  const historialLola = registro.obtenerHistorial('Lola');
  console.log(
    '- Historial de Lola en orden inverso (recursivo):',
    historialLola.listarInversoRecursivo().map((a) => `${a.fecha} ${a.motivo}`).join(' <- ')
  );
  console.log('==========================================================\n');
}

ejecutarPatitas();
