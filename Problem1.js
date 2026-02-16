const stores = [
  { storeName: "Store A", sales: [1200, 1500, 800], isOpen: true },
  { storeName: "Store B", sales: [500, 700], isOpen: false },
];


function analyzeStores(stores) {
    let countStores = 0;

  for (let store of stores) {
    if (store.isOpen) {
      countStores++;
    }


 }
    return { count: countStores};

    
    
}

function analyzeSales(stores) {
  return stores.map(store => {
    let totalSales = 0;

    for (let sale of store.sales) {
      totalSales += sale;
    }

    return {
      storeName: store.storeName,
      totalSales: totalSales
    };
  });
}


function highestStore (stores) {
    let highestSales = 0;
    let highestStoreName = ''; 

    for (let store of stores) {
        let totalSales = 0;
        for (let sale of store.sales) {
            totalSales += sale;
        }
        if (totalSales > highestSales) {
            highestSales = totalSales;
            highestStoreName = store.storeName;
        }
    }
    return { name: highestStoreName, sales: highestSales };
}

function averageSales(stores) {
    return stores.map(store => {
        let totalSales = 0;

    for (let sale of store.sales) {
            totalSales += sale;
        }

        let average = totalSales / store.sales.length;
    return { store: store.storeName, average: average };
    })};

const openStoresCount = analyzeStores(stores);  
const totals = analyzeSales(stores);
const highest = highestStore(stores);
const averages = averageSales(stores);

console.log(`Total Open Stores: ${openStoresCount.count}`);
console.log(`Highest Sales Store: ${highest.name}, Sales: ${highest.sales}`);
totals.forEach(store => {
  console.log(`${store.storeName} Total Sales: ${store.totalSales}`);
});
totals.forEach(store => {
  const average = averages.find(avg => avg.store === store.storeName);
  console.log(`Report: ${store.storeName}, Total Sales: ${store.totalSales}, Average Sales:  ${average.average}`);
});