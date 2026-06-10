const SortAlif = (obj) => {
  return Object.keys(obj).sort();
};


let obj = {
  olma: "meva",
  banan: "meva",
  sabzi: "sabzavot",
  olcha: "meva",
  pomidor: "sabzavot",
  bodring: "sabzavot"
};

console.log(SortAlif(obj));