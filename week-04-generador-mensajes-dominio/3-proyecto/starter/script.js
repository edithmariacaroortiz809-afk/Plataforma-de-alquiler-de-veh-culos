// =============================================
// GENERADOR DE MENSAJES - PLATAFORMA DE ALQUILER DE VEHICULOS
// =============================================
 
const vehicleName = "   Toyota Corolla 2023   ";
const category = "Vehículo familiar";
const description = "Vehículo cómodo y económico para viajes largos y alquiler diario.";
const vehicleCode = "veh-101";

// ----- Uso de métodos de string -----

// trim() para limpiar espacios
const cleanVehicleName = vehicleName.trim();

// toUpperCase()
const vehicleNameUpper = cleanVehicleName.toUpperCase();

// replace()
const fixedCode = vehicleCode.replace("veh", "VEH");

// includes()
const hasEconomico = description.includes("económico");

// startsWith()
const codeStartsCorrectly = fixedCode.startsWith("VEH");

// slice()
const shortDescription = description.slice(0, 35);

// ----- FICHA MULTILINEA (template literals) -----

console.log(`
=============================================
   PLATAFORMA DE ALQUILER DE VEHICULOS
=============================================

Vehículo:    ${vehicleNameUpper}
Categoría:   ${category}
Código:      ${fixedCode}

Descripción:
${shortDescription}...

Disponible:  Sí

--- Validaciones ---
¿Código empieza con VEH?: ${codeStartsCorrectly}
¿Descripción contiene "económico"?: ${hasEconomico}

=============================================
`);

// ----- MENSAJE CORTO DE NOTIFICACION -----

console.log(`
 Nuevo vehículo disponible: ${cleanVehicleName} (${fixedCode})
`);