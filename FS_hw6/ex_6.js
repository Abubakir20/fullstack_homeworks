const array = ["malina", "banan", "a", "ikki", "stomatolog"];

let max_w = array.sort((a, b) => b.length - a.length)[0];

console.log(max_w);