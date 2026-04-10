// ============================================
// CLASIFICADOR - PLATAFORMA DE ALQUILER DE VEHICULOS
// ============================================

// Datos del vehículo (5 variables mínimo)
const vehicleName = "Toyota Corolla";
const vehicleCategory = "sedan";
const rentalPrice = 120000;
const availableUnits = 3;
const currentDriver = null;

// Objeto con información adicional
const vehicleInfo = {
    maintenance: {
        lastService: "2025-03-10"
    }
};

// --------------------------------------------
// 1. Clasificación con if / else if / else
// Clasificamos el precio del alquiler
// --------------------------------------------

let priceCategory;

if (rentalPrice > 150000) {
    priceCategory = "Alto";
} else if (rentalPrice >= 80000) {
    priceCategory = "Medio";
} else {
    priceCategory = "Económico";
}

// --------------------------------------------
// 2. Operador ternario
// Determinar si el vehículo está disponible
// --------------------------------------------

const availabilityStatus = availableUnits > 0 ? "Disponible" : "No disponible";

// --------------------------------------------
// 3. Clasificación con switch
// Tipo de vehículo
// --------------------------------------------

let vehicleType;

switch (vehicleCategory) {
    case "sedan":
        vehicleType = "Vehículo familiar";
        break;

    case "suv":
        vehicleType = "Vehículo deportivo utilitario";
        break;

    case "pickup":
        vehicleType = "Vehículo de carga";
        break;

    default:
        vehicleType = "Tipo desconocido";
}

// --------------------------------------------
// 4. Nullish coalescing ??
// Si no hay conductor asignado
// --------------------------------------------

const driverAssigned = currentDriver ?? "Sin conductor asignado";

// --------------------------------------------
// 5. Optional chaining ?.
// Acceso seguro a objeto anidado
// --------------------------------------------

const lastMaintenance = vehicleInfo.maintenance?.lastService ?? "No registrado";

// --------------------------------------------
// Ficha de salida
// --------------------------------------------

console.log(`
========================================
   CLASIFICADOR DE VEHICULOS
========================================

Vehículo: ${vehicleName}
Tipo: ${vehicleType}
Precio de alquiler: ${rentalPrice}

Categoría de precio: ${priceCategory}
Estado: ${availabilityStatus}

Conductor actual: ${driverAssigned}
Último mantenimiento: ${lastMaintenance}

========================================
`);