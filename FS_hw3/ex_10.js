const total = (obj) => {
    
    let count = 0;
    
    for (let i in obj) {
        if (typeof obj[i] == 'number' ) {
            count += obj[i]
        }
    }
    return count;
};


const obj = {
    name: "Abubakir",
    age: 16,
    greade: 10,
    food: "plov"
};

console.log("total:", total(obj))