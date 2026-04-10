// ============================================
// REPORTE DE VEHICULOS - PLATAFORMA DE ALQUILER
// ============================================

const vehicles = [
    { name: "Toyota Corolla", category: "sedan", price: 120000 },
    { name: "Mazda CX5", category: "suv", price: 180000 },
    { name: "Nissan Versa", category: "sedan", price: 95000 },
    { name: "Ford Ranger", category: "pickup", price: 200000 },
    { name: "Chevrolet Spark", category: "compact", price: 70000 },
    { name: "Hyundai Tucson", category: "suv", price: 160000 }
];

// --------------------------------------------
//  Listar elementos con for...of
// --------------------------------------------

console.log("=== LISTA DE VEHICULOS ===");

for (const vehicle of vehicles) {
    console.log(`${vehicle.name} | Categoría: ${vehicle.category} | Precio: ${vehicle.price}`);
}

// --------------------------------------------
//  Contar por categoría
// --------------------------------------------

let sedanCount = 0;
let suvCount = 0;
let pickupCount = 0;
let compactCount = 0;

for (const vehicle of vehicles) {

    if (vehicle.category === "sedan") sedanCount++;
    else if (vehicle.category === "suv") suvCount++;
    else if (vehicle.category === "pickup") pickupCount++;
    else if (vehicle.category === "compact") compactCount++;

}

console.log("\n=== VEHICULOS POR CATEGORIA ===");
console.log(`Sedan: ${sedanCount}`);
console.log(`SUV: ${suvCount}`);
console.log(`Pickup: ${pickupCount}`);
console.log(`Compact: ${compactCount}`);

// --------------------------------------------
//  Calcular total y promedio
// --------------------------------------------

let totalPrice = 0;

for (const vehicle of vehicles) {
    totalPrice += vehicle.price;
}

const averagePrice = totalPrice / vehicles.length;

console.log("\nTotal precios:", totalPrice);
console.log("Promedio precio:", averagePrice);

// --------------------------------------------
// Encontrar máximo y mínimo
// --------------------------------------------

let maxVehicle = vehicles[0];
let minVehicle = vehicles[0];

for (const vehicle of vehicles) {

    if (vehicle.price > maxVehicle.price) {
        maxVehicle = vehicle;
    }

    if (vehicle.price < minVehicle.price) {
        minVehicle = vehicle;
    }

}

console.log("\nVehículo más caro:", maxVehicle.name, maxVehicle.price);
console.log("Vehículo más económico:", minVehicle.name, minVehicle.price);

// --------------------------------------------
// Reporte numerado con for clásico
// --------------------------------------------

console.log("\n=== REPORTE FINAL ===");

for (let i = 0; i < vehicles.length; i++) {

    const vehicle = vehicles[i];

    if (!vehicle.price) continue; // ejemplo de continue

    const status = vehicle.price > averagePrice
        ? "Encima del promedio"
        : "Debajo del promedio";

    console.log(`${i + 1}. ${vehicle.name} - ${vehicle.price} (${status})`);

}

// --------------------------------------------
//  Ejemplo de while
// --------------------------------------------

console.log("\n=== DEMO WHILE ===");

let index = 0;

while (index < vehicles.length) {

    if (index === 3) break; // ejemplo break

    console.log(`Vehículo revisado: ${vehicles[index].name}`);
    index++;

}