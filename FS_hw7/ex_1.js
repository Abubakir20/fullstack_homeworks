const getMaxscore = (mymap) => {
    let max = Object.assign({}, [...mymap.values()][0]);
    for (i of mymap.values()) {
        if (i.score > max.score) {
            max = i;
        }
    }
    return max;
} 

const students = new Map();
students.set("student1", {name: "Abubakir", score: 89})
        .set("student2", {name: "Karim", score: 92})
        .set("student3", {name: "Ali", score: 75})
        .set("student4", {name: "Eshmat", score: 99});

console.log(getMaxscore(students));