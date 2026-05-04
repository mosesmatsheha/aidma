const express = require("express");
const router = express.Router();

const { getNews } = require("../services/newsService");
const { analyzeSentiment } = require("../services/aiService");
const { calculateScore } = require("../services/scoringService");

router.get("/", async (req, res) => {
    try {
        const news = await getNews();

        const sentiments = [];

        for (const article of news.slice(0, 5)) {
            const score = await analyzeSentiment(article.title);
            sentiments.push(score);
        }

        const finalScore = calculateScore(sentiments);

        res.json({
            asset: "NASDAQ",
            score: finalScore,
            sentiment: finalScore > 0 ? "Bullish" : "Bearish",
            samples: sentiments
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;