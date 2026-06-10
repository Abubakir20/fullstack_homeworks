const func = (array) => {
    let new_array = [];
    for (let i of array) {
        new_array.push((i % 2 === 0) ? "juft" : "toq");
    }
    return new_array;
}

const array = [5, 47, 12, 8, 8, 21, 12, 28, 15, 21, -4];

console.log(func(array));