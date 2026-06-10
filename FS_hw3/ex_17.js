const obj = { 
    a: 6,
    b: 2,
    c: 8 
};

let vals = Object.values(obj);
let hasDuplicate = false;

for (let i = 0; i < vals.length; i++) {
    for (let j = i + 1; j < vals.length; j++) {
        if (vals[i] === vals[j]) {
            hasDuplicate = true;
        };
    };
};

if (hasDuplicate) {
    console.log("Mavjud");
} else {
    console.log("Mavjud emas");
};