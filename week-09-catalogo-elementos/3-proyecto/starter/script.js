// ===============================================
// CATÁLOGO - PLATAFORMA DE ALQUILER DE VEHÍCULOS
// ===============================================

const DOMAIN_NAME = "Plataforma de alquiler de vehículos"
const VALUE_LABEL = "Precio por día"

const items = [
  { id: 1, name: "Toyota Corolla", category: "sedan", price: 120000, available: true, brand: "Toyota" },
  { id: 2, name: "Mazda CX5", category: "suv", price: 180000, available: true },
  { id: 3, name: "Nissan Versa", category: "sedan", price: 95000, available: false, brand: "Nissan" },
  { id: 4, name: "Ford Ranger", category: "pickup", price: 200000, available: true },
  { id: 5, name: "Chevrolet Spark", category: "compact", price: 70000, available: true, brand: "Chevrolet" },
  { id: 6, name: "Hyundai Tucson", category: "suv", price: 160000, available: false }
]


console.log("=== PROPIEDADES DEL PRIMER VEHÍCULO ===")

const firstItem = items[0]
console.log(Object.keys(firstItem))

// ===============================================
//  OBJECT.VALUES() PARA ESTADÍSTICAS
// ===============================================

let totalPrice = 0

items.forEach(vehicle => {
  totalPrice += vehicle.price
})

const averagePrice = totalPrice / items.length

console.log("\n=== ESTADÍSTICAS ===")
console.log("Total precios:", totalPrice)
console.log("Promedio precios:", averagePrice)

// ===============================================
//  OBJECT.ENTRIES()
// ===============================================

console.log("\n=== DETALLE VEHÍCULO ===")

Object.entries(firstItem).forEach(([key, value]) => {
  console.log(`${key}: ${value}`)
})

// ===============================================
//  OBJECT.HASOWN() PROPIEDADES OPCIONALES
// ===============================================

console.log("\n=== VERIFICACIÓN PROPIEDAD 'brand' ===")

items.forEach(vehicle => {
  if (Object.hasOwn(vehicle, "brand")) {
    console.log(`${vehicle.name} tiene marca: ${vehicle.brand}`)
  } else {
    console.log(`${vehicle.name} NO tiene marca registrada`)
  }
})

// ===============================================
// ITERACIÓN CON FOR...IN
// ===============================================

console.log("\n=== RECORRIDO DE PROPIEDADES ===")

for (const key in firstItem) {
  console.log(`${key}: ${firstItem[key]}`)
}

// ===============================================
//  OPERADOR SPREAD
// ===============================================

console.log("\n=== COPIA DE OBJETO ===")

const vehicleCopy = { ...firstItem }
console.log(vehicleCopy)

console.log("\n=== ACTUALIZACIÓN INMUTABLE ===")

const updatedVehicle = { ...firstItem, price: 130000 }
console.log(updatedVehicle)

// ===============================================
//  OPERACIONES CON ARRAY
// ===============================================

// FILTER
const availableVehicles = items.filter(v => v.available)

const expensiveVehicles = items.filter(v => v.price > 150000)

console.log("\nVehículos disponibles:", availableVehicles.length)
console.log("Vehículos caros:", expensiveVehicles.length)

// FIND
const searchVehicle = items.find(v => v.id === 4)

console.log("\nVehículo encontrado:", searchVehicle)

// MAP
const vehiclesWithTax = items.map(vehicle => ({
  ...vehicle,
  priceWithTax: vehicle.price * 1.19
}))

console.log("\n=== VEHÍCULOS CON PRECIO + IMPUESTO ===")
console.log(vehiclesWithTax)

// SORT (sin mutar original)
const sortedVehicles = [...items].sort((a, b) => a.price - b.price)

console.log("\n=== VEHÍCULOS ORDENADOS POR PRECIO ===")
sortedVehicles.forEach(v => {
  console.log(`${v.name} - ${v.price}`)
})

// ===============================================
// INFORME FINAL
// ===============================================

console.log("\n=================================")
console.log(`CATÁLOGO: ${DOMAIN_NAME}`)
console.log("=================================")

console.log("Total vehículos:", items.length)
console.log("Promedio precio:", averagePrice)

console.log("\n=== LISTADO DE VEHÍCULOS ===")

items.forEach(vehicle => {
  const status = vehicle.available ? "Disponible" : "No disponible"

  console.log(`
Vehículo: ${vehicle.name}
Categoría: ${vehicle.category}
${VALUE_LABEL}: ${vehicle.price}
Estado: ${status}
`)
})