const getProducts = (mymap) => {
    let over = [];
    for (i of mymap.values()) {
        if (i.price > 100) {
            over.push(i);
        }
    }
    return over
} 

const products = new Map();
products.set("product1", {name: "Xbox", price: 95})
        .set("product2", {name: "PlayStation", price: 155})
        .set("product3", {name: "Iphone", price: 120})
        .set("product4", {name: "Samsung", price: 98});

console.log(getProducts(products));