const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/transform', (req, res) => {
  const { sentence } = req.body;

  if (!sentence || typeof sentence !== 'string') {
    return res.status(400).json({ error: "Invalid input" });
  }

  const words = sentence.trim().split(/\s+/);
  const uniqueWords = [...new Set(words.map(w => w.toLowerCase()))];
  const reversedSentence = words.slice().reverse().join(" ");

  res.json({
    word_count: words.length,
    unique_words: uniqueWords,
    reversed_sentence: reversedSentence
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
