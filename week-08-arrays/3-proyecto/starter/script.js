// ============================================
// INVENTARIO - PLATAFORMA DE ALQUILER DE VEHICULOS
// ============================================

// 1️⃣ Estructura de datos
const vehicles = [
  { id: 1, name: "Toyota Corolla", category: "sedan", price: 120000, available: true },
  { id: 2, name: "Mazda CX5", category: "suv", price: 180000, available: true },
  { id: 3, name: "Nissan Versa", category: "sedan", price: 95000, available: false },
  { id: 4, name: "Ford Ranger", category: "pickup", price: 200000, available: true },
  { id: 5, name: "Chevrolet Spark", category: "compact", price: 70000, available: true }
];

console.log("=== INVENTARIO INICIAL ===");
console.log(vehicles);

// --------------------------------------------
// 2️⃣ Métodos de mutación
// --------------------------------------------

// push → agregar nuevo vehículo
vehicles.push({
  id: 6,
  name: "Hyundai Tucson",
  category: "suv",
  price: 160000,
  available: true
});

// pop → eliminar último
vehicles.pop();

// unshift → agregar al inicio
vehicles.unshift({
  id: 0,
  name: "Kia Picanto",
  category: "compact",
  price: 65000,
  available: true
});

// splice → reemplazar elemento
vehicles.splice(2, 1, {
  id: 7,
  name: "Renault Duster",
  category: "suv",
  price: 150000,
  available: true
});

console.log("\n=== INVENTARIO DESPUÉS DE MUTACIONES ===");
console.log(vehicles);

// --------------------------------------------
// 3️⃣ Métodos de búsqueda
// --------------------------------------------

// find
const expensiveVehicle = vehicles.find(v => v.price > 170000);

// filter
const availableVehicles = vehicles.filter(v => v.available);

console.log("\nVehículo caro encontrado:");
console.log(expensiveVehicle);

console.log("\nVehículos disponibles:");
console.log(availableVehicles);

// --------------------------------------------
// 4️⃣ Métodos de iteración
// --------------------------------------------

console.log("\n=== LISTA DE VEHÍCULOS ===");

vehicles.forEach(vehicle => {
  console.log(`${vehicle.name} - ${vehicle.price}`);
});

// map → transformar datos
const vehicleNames = vehicles.map(vehicle => vehicle.name);

console.log("\nNombres de vehículos:");
console.log(vehicleNames);

// --------------------------------------------
// 5️⃣ Operador spread
// --------------------------------------------

const vehiclesCopy = [...vehicles];

console.log("\nCopia del inventario usando spread:");
console.log(vehiclesCopy);

// --------------------------------------------
// 6️⃣ Reporte final
// --------------------------------------------

console.log("\n=== INVENTARIO FINAL ===");

vehicles.forEach(vehicle => {
  const status = vehicle.available ? "Disponible" : "No disponible";

  console.log(`
Vehículo: ${vehicle.name}
Categoría: ${vehicle.category}
Precio: ${vehicle.price}
Estado: ${status}
`);
});