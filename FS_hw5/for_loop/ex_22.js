const array = [1, 2, 2, 3, 4, 4, 5, -6, 7, -7, -7];

const unique_array = [...new Set(array)];

console.log(unique_array);