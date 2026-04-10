// ===========================
// FICHA DE DATOS: ALQUILER DE VEHICULOS
// ===========================

// Datos principales del dominio
const vehicleName = "Toyota Corolla";   // string
const dailyPrice = 120_000;             // number
const isAvailable = true;               // boolean
const currentDriver = null;             // null

console.log("===========================");
console.log("FICHA DE DATOS: VEHICULO");
console.log("===========================");

console.log("Nombre:", vehicleName);
console.log("Precio por dia:", dailyPrice);
console.log("Disponible:", isAvailable);

// ---- Tipos de datos ----
console.log("\n--- Tipos de datos ---");
console.log("typeof vehicleName:", typeof vehicleName);
console.log("typeof dailyPrice:", typeof dailyPrice);
console.log("typeof isAvailable:", typeof isAvailable);

// ---- Conversion ----
console.log("\n--- Conversion ---");
const priceAsText = String(dailyPrice);

console.log("Precio como texto:", priceAsText);
console.log("typeof priceAsText:", typeof priceAsText);

// ---- Valor nulo ----
console.log("\n--- Valor nulo ---");
console.log("Conductor actual:", currentDriver);
console.log("¿Es null?:", currentDriver === null);

console.log("\n===========================");
console.log("FIN DE FICHA");
console.log("===========================");