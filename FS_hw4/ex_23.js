const product = {
    name: "iphone 15",
    quantity: 32,

    IsAvailable(count) {
        return this.quantity >= count;
    }
};

console.log(product.IsAvailable(55));