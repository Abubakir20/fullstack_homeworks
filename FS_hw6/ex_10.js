const array = [8, 12,  24, 3, 5];

console.log(array.reduce((acc, item) => acc += item) / array.length);