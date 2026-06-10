const myFunc = (array) => {
    return array.reduce((max, b) => b.price > max.price ? b : max);
}

const products = [
    { name: "TV", price: 850},
    { name: "Laptop", price: 1200},
    { name: "Book", price: 50 },
    { name: "Phone", price: 500 }
];

console.log(myFunc(products));