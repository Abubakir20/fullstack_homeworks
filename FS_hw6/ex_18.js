function mostFrequent(arr) {
  const count = {};
  arr.forEach(item => count[item] = (count[item] || 0) + 1);
  return Object.keys(count).reduce((a, b) => count[a] > count[b] ? a : b);
}

const array = [1, 2, 3, 4, 5, 4, 6, 7, 3, 1, 4, ,6 , 4];
console.log(mostFrequent(array));