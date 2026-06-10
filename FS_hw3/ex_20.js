const obj = {
    a: "hi",
    b: "hello",
    c: "bye"
};

let text = "";

for (let key in obj) {
    if (typeof obj[key] === "string") {
        text += obj[key] + " ";
    }
}

console.log(text);