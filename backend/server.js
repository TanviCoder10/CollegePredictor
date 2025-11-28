const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const collegeData = JSON.parse(fs.readFileSync('./colleges.json'));

app.post('/predict', (req, res) => {
  const { percentile, category, city } = req.body;
  const inputPercentile = parseFloat(percentile);
  const inputCategory = category.trim().toUpperCase();
  const inputCity = city.trim().toLowerCase();

  const matches = collegeData.filter(clg => {
    const clgCity = clg.city.toLowerCase();
    const cutoff = parseFloat(clg[inputCategory]);
    return clgCity === inputCity && !isNaN(cutoff) && inputPercentile >= cutoff;
  });

  const sorted = matches.sort((a, b) => parseFloat(b[inputCategory]) - parseFloat(a[inputCategory]));
  res.json(sorted.slice(0, 10));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
