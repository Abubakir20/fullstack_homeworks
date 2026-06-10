const obj = { a: "salom", b: "hello world", c: "hay" };

let max = "";

for (let key in obj) {
    if (obj[key].length > max.length) {
        max = obj[key];
    };
};

console.log(max);