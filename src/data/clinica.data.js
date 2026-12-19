// Datos de prueba para historiales iniciales, recepcion del sabado y catalogo recursivo

export const HISTORIALES_INICIALES = [
  {
    mascota: 'Lola',
    especie: 'Gata',
    atenciones: [
      { id: 'A-01', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
      { id: 'A-02', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
      { id: 'A-03', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
    ],
  },
  {
    mascota: 'Toby',
    especie: 'Perro',
    atenciones: [
      { id: 'A-04', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
      { id: 'A-05', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
      { id: 'A-06', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
    ],
  },
  {
    mascota: 'Mía',
    especie: 'Gata',
    atenciones: [
      { id: 'A-07', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
      { id: 'A-08', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
    ],
  },
];

// Turnos de una jornada de sabado (hora en minutos desde las 00:00, atencion de 20 min)
export const TURNOS_SABADO = [
  { mascota: 'Toby', tipo: 'General', motivo: 'Control general', horaLlegada: 480 },       // 08:00
  { mascota: 'Max', tipo: 'General', motivo: 'Desparasitación', horaLlegada: 485 },        // 08:05
  { mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', horaLlegada: 490 },         // 08:10
  { mascota: 'Simón', tipo: 'General', motivo: 'Revisión de oídos', horaLlegada: 500 },    // 08:20
  { mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata', horaLlegada: 505 },       // 08:25
  { mascota: 'Nala', tipo: 'General', motivo: 'Vacunación refuerzo', horaLlegada: 520 },   // 08:40
  { mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', horaLlegada: 540 }, // 09:00
];

// Catalogo jerarquico anidado de servicios veterinarios (Dia 3 - Recursion)
export const CATALOGO_SERVICIOS = {
  nombre: 'Clínica Veterinaria Patitas',
  subcategorias: [
    {
      nombre: 'Medicina Preventiva',
      servicios: [
        { nombre: 'Vacunación anual', precio: 85000 },
        { nombre: 'Desparasitación', precio: 35000 },
      ],
      subcategorias: [
        {
          nombre: 'Paquete Cachorro',
          servicios: [
            { nombre: 'Primera consulta cachorro', precio: 50000 },
            { nombre: 'Refuerzo vacunal', precio: 75000 },
          ],
        },
      ],
    },
    {
      nombre: 'Diagnóstico e Imagen',
      servicios: [
        { nombre: 'Radiografía digital', precio: 120000 },
        { nombre: 'Hemograma completo', precio: 65000 },
      ],
    },
    {
      nombre: 'Cirugía y Odontología',
      servicios: [
        { nombre: 'Limpieza dental', precio: 150000 },
        { nombre: 'Esterilización', precio: 280000 },
      ],
      subcategorias: [
        {
          nombre: 'Seguimiento',
          servicios: [
            { nombre: 'Control posquirúrgico', precio: 0 },
          ],
        },
      ],
    },
  ],
};
