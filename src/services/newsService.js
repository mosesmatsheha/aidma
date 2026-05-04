const axios = require("axios");// required for making HTTP requests to external APIs 

const getNews = async () => {
    const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?category=business&apiKey=${process.env.NEWS_API_KEY}`
    );

    return response.data.articles.map(article => ({
        title: article.title,
        description: article.description,
        date: article.publishedAt
    }));
};// This function fetches the top business news headlines using the NewsAPI and returns an array of articles with their title, description, and publication date.

module.exports = { getNews };