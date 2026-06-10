const users = [
  { name: "Ali", age: 20 },
  { name: "Vali", age: 16 },
  { name: "Eshmat", age: 25 },
  { name: "Hasan", age: 12 },
];

const adults = users.filter(user => user.age >= 18);
console.log(adults);