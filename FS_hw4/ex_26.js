const movie = {
    ratings: [5, 8, 9, 5, 7, 6],
    getRating() {
        let sum = 0;

        for (let rating of this.ratings) {
            sum += rating;
        };
        return (sum / this.ratings.length).toFixed(2);
    }
};

console.log(movie.getRating());