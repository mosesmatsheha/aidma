const calculateScore = (sentiments) => {
    const sum = sentiments.reduce((a, b) => a + b, 0);
    return sum / sentiments.length;
};/*  This function takes an array of sentiment scores and calculates the average score.
    It uses the reduce method to sum all the sentiment scores 
    and then divides by the length of the array to get the average.
    */

module.exports = { calculateScore };