// Calculadora de inversión para poner una cafetería. Renglones de la sección «Inversión inicial» de /plan-de-negocio-cafeteria/.
export const RENGLONES = [
  { id: 'equipo', l: 'Equipo', h: 'Máquina, molino, refrigeración, licuadora: con tres cotizaciones de cada equipo grande.' },
  { id: 'adecuacion', l: 'Remodelación e instalaciones', h: 'Agua, luz, gas, barra y lo que pida el local.' },
  { id: 'mobiliario', l: 'Mobiliario y decoración', h: 'Mesas, sillas, letrero, iluminación.' },
  { id: 'renta', l: 'Depósito y primer mes de renta', h: 'Lo que pide el contrato antes de entrar.' },
  { id: 'permisos', l: 'Trámites y permisos', h: 'Pregunta en tu municipio o alcaldía cuáles aplican.' },
  { id: 'inventario', l: 'Primer inventario', h: 'Café, leche, comida y desechables para arrancar.' },
  { id: 'apertura', l: 'Marketing de apertura', h: 'Letreros, volantes, redes y la primera semana.' },
];
export const VENTA = [
  { id: 'clientes', l: 'Clientes al día', h: 'Un día normal, no el más lleno.' },
  { id: 'ticket', l: 'Ticket promedio', h: 'Lo que gasta un cliente por visita.' },
  { id: 'dias', l: 'Días abiertos al mes', h: '' },
  { id: 'costo', l: 'Costo de lo vendido (parte de la venta)', h: 'Escribe 1/3, 35 % o 0.35.' },
  { id: 'fijos', l: 'Gastos fijos del mes', h: 'Renta, sueldos, servicios.' },
];
// Ejemplo: los números de «Las cuentas, con un ejemplo» del plan de negocio (no son cifras de ningún mercado).
export const EJEMPLO_VENTA = { clientes: '80', ticket: '70', dias: '26', costo: '1/3', fijos: '85000' };
export const num = (v: string | number | undefined) => { const n = parseFloat(String(v ?? '').replace(/,/g, '')); return isFinite(n) && n > 0 ? n : 0; };
export function fraccion(v: string | undefined) {
  const s = String(v ?? '').trim().replace(',', '.');
  const m = s.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (m) return +m[2] ? +m[1] / +m[2] : 0;
  const n = parseFloat(s); if (!isFinite(n) || n < 0) return 0;
  return /%/.test(s) || n > 1 ? n / 100 : n;
}
export function calcular(inv: Record<string, string>, reservaMeses: string, v: Record<string, string>) {
  const fijos = num(v.fijos), meses = num(reservaMeses);
  const colchon = meses * fijos;
  const sub = RENGLONES.reduce((s, r) => s + num(inv[r.id]), 0);
  const total = sub + colchon;
  const ventas = num(v.clientes) * num(v.ticket) * num(v.dias);
  const c = Math.min(fraccion(v.costo), 1);
  const margen = ventas * (1 - c);
  const ganancia = margen - fijos;
  const porVenta = num(v.ticket) * (1 - c);
  const equilibrio = porVenta > 0 && num(v.dias) > 0 ? fijos / porVenta / num(v.dias) : null;
  const recupera = ganancia > 0 && total > 0 ? total / ganancia : null;
  return { sub, colchon, total, ventas, margen, ganancia, equilibrio, recupera };
}
