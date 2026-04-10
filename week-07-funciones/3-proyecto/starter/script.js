// ============================================
// LIBRERIA DE FUNCIONES - ALQUILER DE VEHICULOS
// ============================================


const vehicles = [
    { name: "Toyota Corolla", category: "sedan", price: 120000, available: true },
    { name: "Mazda CX5", category: "suv", price: 180000, available: true },
    { name: "Nissan Versa", category: "sedan", price: 95000, available: false },
    { name: "Ford Ranger", category: "pickup", price: 200000, available: true },
    { name: "Chevrolet Spark", category: "compact", price: 70000, available: true }
];

// --------------------------------------------
//  Función de formato (arrow)
// --------------------------------------------

const formatVehicle = (vehicle) => {
    return `${vehicle.name} | Categoría: ${vehicle.category} | Precio: ${vehicle.price}`;
};

// --------------------------------------------
// Función de cálculo
// --------------------------------------------

function calculateRentalCost(pricePerDay, days) {
    return pricePerDay * days;
}

// --------------------------------------------
//  Función de validación
// --------------------------------------------

function isVehicleAvailable(vehicle) {
    return vehicle.available === true;
}

// --------------------------------------------
//  Función con parámetro por defecto
// --------------------------------------------

const calculateDiscount = (price, discount = 0.10) => {
    return price - (price * discount);
};

// --------------------------------------------
//  Reporte usando callbacks
// --------------------------------------------

console.log("=== REPORTE DE VEHICULOS ===");

for (const vehicle of vehicles) {

    if (!isVehicleAvailable(vehicle)) continue;

    const formatted = formatVehicle(vehicle);

    const rentalCost = calculateRentalCost(vehicle.price, 3);

    const finalPrice = calculateDiscount(rentalCost);

    console.log(`
Vehículo: ${formatted}
Costo por 3 días: ${rentalCost}
Precio con descuento: ${finalPrice}
`);
}