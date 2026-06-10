function firstLetters(arr) {
  return arr.map(item => item[0].toUpperCase());
}

const array = ["olma", "olcha", "salom", "limon"];
console.log(firstLetters(array));