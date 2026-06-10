const exam = {
    correct: 46,
    total: 50,

    getPercentage() {
        return (this.correct / this.total * 100).toFixed(2) + "%";
    }
};

console.log(exam.getPercentage());