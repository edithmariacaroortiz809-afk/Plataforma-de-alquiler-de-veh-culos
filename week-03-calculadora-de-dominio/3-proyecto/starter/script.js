// FICHA DE DATOS: ALQUILER DE VEHICULOS
// =======================================
// Calculadora multioperación para una plataforma de alquiler de vehículos.

// --- Datos Principales del Vehículo ---
// Se usa 'const' ya que estos datos del vehículo base no cambian durante esta simulación.
const vehicleName = "Toyota Yaris";             // string: Nombre del modelo del vehículo.
const dailyPrice = 75_000;                      // number: Costo por día de alquiler (con separador numérico).
const baseRentalDays = 5;                       // number: Días base del alquiler.
let isAvailable = true;                         // boolean: Indica si el vehículo está disponible (se usa 'let' por si cambia).
const baseKmIncluded = 100;                     // number: Kilómetros incluidos en el precio base.
const pricePerExtraKm = 500;                    // number: Costo por cada kilómetro adicional.
// --- AGREGAR ESTA LÍNEA ---
const currentDriver = null;                     // null: Indica si hay un conductor asignado (inicialmente null).
// --------------------------------------
const discountThresholdDays = 7;                // number: Días a partir de los cuales aplica un descuento.
const discountPercentage = 0.10;                // number: Porcentaje de descuento (10%).
let accumulatedRentalDays = 0;                  // number: Días acumulados de alquiler (usamos 'let' para asignación compuesta).
let accumulatedRentalCost = 0;                  // number: Costo total acumulado (usamos 'let' para asignación compuesta).

console.log("=======================================");
console.log("CALCULADORA DE ALQUILER DE VEHÍCULOS");
console.log("=======================================");

// --- Cálculo del Costo Base del Alquiler ---
console.log(`\n--- Calculando costo para ${baseRentalDays} días ---`);
// Se usa 'let' para poder usar asignación compuesta más adelante.
let currentRentalCost = dailyPrice * baseRentalDays;
console.log(`Costo base por ${baseRentalDays} días: ${currentRentalCost.toLocaleString('es-CO')} COP`); // Formato colombiano para moneda

// --- Verificación de Disponibilidad y Aplicación de Descuento ---
console.log("\n--- Verificando condiciones ---");

// Condición lógica: ¿Está disponible Y los días superan el umbral para descuento?
// Se usa '&&' para combinar ambas condiciones.
if (isAvailable && baseRentalDays > discountThresholdDays) {
    console.log(`El vehículo ${vehicleName} está disponible y cumple los requisitos para un descuento.`);
    // Asignación compuesta para aplicar el descuento al costo actual.
    // currentRentalCost = currentRentalCost - (currentRentalCost * discountPercentage);
    currentRentalCost *= (1 - discountPercentage); // Aplicamos el descuento (ej: 10% menos)
    console.log(`Costo con descuento aplicado (${discountPercentage * 100}%): ${currentRentalCost.toLocaleString('es-CO')} COP`);
} else if (!isAvailable) {
    console.log(`El vehículo ${vehicleName} no está disponible en este momento.`);
} else {
    console.log(`El vehículo ${vehicleName} está disponible, pero no alcanza los ${discountThresholdDays} días para el descuento.`);
}

// --- Simulación de Actualización de Valores Acumulados ---
console.log("\n--- Actualizando valores acumulados (simulación) ---");

// Asignación compuesta: Acumulamos los días del alquiler actual.
accumulatedRentalDays += baseRentalDays;
console.log(`Días totales acumulados de alquiler: ${accumulatedRentalDays}`);

// Asignación compuesta: Acumulamos el costo del alquiler actual (ya con posible descuento).
accumulatedRentalCost += currentRentalCost;
console.log(`Costo total acumulado de alquiler: ${accumulatedRentalCost.toLocaleString('es-CO')} COP`);

// --- Comparación Estricta y Verificación de Kilometraje ---
console.log("\n--- Verificando Kilometraje y Estado ---");

const rentedKm = 150; // Kilómetros recorridos en este alquiler.

// Condición estricta: ¿El conductor es exactamente null (no asignado)?
console.log(`¿Conductor asignado?: ${currentDriver !== null}`); // Usamos !== para comparar si NO es null

// Condición lógica y aritmética: ¿Se excedieron los kilómetros incluidos?
const exceededKm = rentedKm > baseKmIncluded;
console.log(`¿Kilómetros excedidos?: ${exceededKm}`); // true si rentedKm > baseKmIncluded

if (exceededKm) {
    const extraKm = rentedKm - baseKmIncluded;
    const extraKmCost = extraKm * pricePerExtraKm;
    console.log(`Kilómetros adicionales: ${extraKm}. Costo adicional: ${extraKmCost.toLocaleString('es-CO')} COP`);
    // Usamos asignación compuesta para sumar el costo extra al total acumulado.
    accumulatedRentalCost += extraKmCost;
    console.log(`Nuevo costo total acumulado (incluyendo extra Km): ${accumulatedRentalCost.toLocaleString('es-CO')} COP`);
}

// --- Ejemplo de Promedio (simplificado) ---
// Calculamos un "promedio" simple si tuviéramos varios alquileres registrados.
// Aquí simulamos con los valores acumulados.
console.log("\n--- Resumen y Promedio (Simulado) ---");
if (accumulatedRentalDays > 0) {
    const averageCostPerDay = accumulatedRentalCost / accumulatedRentalDays;
    // Usamos >= para comparar si el costo promedio por día supera un umbral.
    if (averageCostPerDay >= dailyPrice * 0.9) { // Si el promedio es >= al 90% del precio diario base
         console.log(`El costo promedio por día acumulado es de ${averageCostPerDay.toLocaleString('es-CO')} COP (Considerar optimización de precios).`);
    } else {
         console.log(`El costo promedio por día acumulado es de ${averageCostPerDay.toLocaleString('es-CO')} COP.`);
    }
}

console.log("\n===========================");
console.log("FIN DE CÁLCULO");
console.log("===========================");