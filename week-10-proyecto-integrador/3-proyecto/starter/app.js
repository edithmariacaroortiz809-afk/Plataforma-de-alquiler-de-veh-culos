// ============================================
// SECCIÓN 1: Configuración y Constantes
// ============================================

const DOMAIN_NAME = "Plataforma de Alquiler de Vehículos"
const PRICE_LIMIT = 150_000

// ============================================
// SECCIÓN 2: Datos — Array principal
// ============================================

let vehicles = [
 { id:1, name:"Toyota Corolla", category:"sedan", price:120000, active:true, brand:"Toyota" },
 { id:2, name:"Mazda CX5", category:"suv", price:180000, active:true },
 { id:3, name:"Nissan Versa", category:"sedan", price:95000, active:false, brand:"Nissan" },
 { id:4, name:"Ford Ranger", category:"pickup", price:200000, active:true },
 { id:5, name:"Chevrolet Spark", category:"compact", price:70000, active:true, brand:"Chevrolet" },
 { id:6, name:"Hyundai Tucson", category:"suv", price:160000, active:false }
]

// ============================================
// SECCIÓN 3: Funciones CRUD
// ============================================

// 1 addItem
const addItem = (item)=>{
 if(!item.id || !item.name) return false
 vehicles.push(item)
 return true
}

// 2 findById
const findById = (id)=>{
 return vehicles.find(v=>v?.id === id)
}

// 3 getActive
const getActive = ()=>{
 return vehicles.filter(v=>v.active)
}

// 4 filterByField
const filterByField = (field,value)=>{
 return vehicles.filter(v=>v[field] === value)
}

// 5 updateItem
const updateItem = (id,changes)=>{
 vehicles = vehicles.map(v =>
  v.id === id ? {...v,...changes} : v
 )
}

// ============================================
// SECCIÓN 4: Funciones de Análisis
// ============================================

// 6 calculateStats
const calculateStats = (field)=>{

 const values = vehicles.map(v=>v[field]).filter(v=>typeof v === "number")

 const total = values.reduce((acc,val)=>acc+val,0)

 const avg = total / values.length

 const min = Math.min(...values)
 const max = Math.max(...values)

 return {total,avg,min,max}
}

// ============================================
// SECCIÓN 5: Funciones de Display
// ============================================

// 7 formatItem
const formatItem = (item)=>{

 const status = item.active ? "ACTIVO" : "INACTIVO"

 return `${item.id.toString().padStart(2,"0")} | ${item.name.padEnd(18)} | ${item.category.toUpperCase().padEnd(8)} | $${item.price} | ${status}`
}

// 8 buildReport
const buildReport = ()=>{

 console.log("\n================================")
 console.log(`CATÁLOGO: ${DOMAIN_NAME}`)
 console.log("================================\n")

 vehicles.forEach(v=>{
  console.log(formatItem(v))
 })

 console.log("\n--- ESTADÍSTICAS ---")

 const stats = calculateStats("price")

 Object.entries(stats).forEach(([k,v])=>{
  console.log(`${k}: ${v}`)
 })
}

// ============================================
// SECCIÓN 6: Ejecución Principal
// ============================================

console.log("Sistema iniciado...\n")

// agregar vehículo
addItem({
 id:7,
 name:"Kia Sportage",
 category:"suv",
 price:175000,
 active:true
})

// actualizar
updateItem(3,{active:true})

// buscar
const vehicle = findById(4)
console.log("Vehículo encontrado:",vehicle?.name ?? "No existe")

// filtros
const suvVehicles = filterByField("category","suv")
console.log("\nTotal SUV:",suvVehicles.length)

const activeVehicles = getActive()
console.log("Vehículos activos:",activeVehicles.length)

// reporte final
buildReport()
