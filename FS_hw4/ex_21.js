const Avg = (student) => {
    let sum = 0;

    for (let i of student.scores) {
        sum += i;
    }

    return (sum / student.scores.length).toFixed(2)
};

let student = {
    name: "Abubakir",
    age: 16,
    scores: [75, 80, 78, 100]
};

console.log("The avg of", student.name + ":", Avg(student));