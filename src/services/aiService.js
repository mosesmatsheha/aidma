const axios = require("axios");// required for making HTTP requests to external APIs

const analyzeSentiment = async (text) => {
    const response = await axios.post(
        console.log("Analyzing sentiment..."),
        "https://api.openai.com/v1/chat/completions",
        {
            model: "gpt-5.4-mini",
            messages: [
                {
                    role: "user",
                    content: `Return ONLY a number between -1 and 1 for sentiment:
                    "${text}"`
                }
            ]
        },
        {
            headers: {
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
            }
        }
    );
    /*  This function sends a POST request to the OpenAI API to analyze the sentiment of the provided text. 
        It expects a response containing a number between -1 and 1, 
        which indicates the sentiment score (negative, neutral, or positive).
        The function then parses and returns this score as a float.  */
    console.log("Sentiment analysis complete");
    return parseFloat(response.data.choices[0].message.content);
};

module.exports = { analyzeSentiment };