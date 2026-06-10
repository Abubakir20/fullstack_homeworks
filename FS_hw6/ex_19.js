function flatSum(arr) {
  return arr.flat(Infinity).reduce((acc, item) => acc + item, 0);
}

const array = [[1, 2], 5, [[4], 8, 12], 9];
console.log(flatSum(array));