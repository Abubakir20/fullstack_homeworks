function findUnique(arr) {
  return arr.filter(item => arr.indexOf(item) === arr.lastIndexOf(item));
}

const array = [1, 2, 3,4, 5, 6, 1, 4];
console.log(findUnique(array));