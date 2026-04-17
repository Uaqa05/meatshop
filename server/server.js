const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'farm-meat-prototype-api' });
});

app.post('/api/recommendation', (req, res) => {
  const { familySize, cookRate, freezerSpace } = req.body;

  let recommendation = {
    id: 'family-10',
    name: 'Семейный набор 10 кг',
    price: 28500,
    reason: 'Подходит для небольшого домохозяйства и не перегружает морозилку.',
  };

  if (
    familySize === '3-4' ||
    familySize === '5+' ||
    cookRate === '5+' ||
    freezerSpace === 'large'
  ) {
    recommendation = {
      id: 'smart-20',
      name: 'Умный запас 20 кг',
      price: 52500,
      reason: 'Подходит семье, которая часто готовит мясо и умеет хранить запас.',
    };
  }

  res.json(recommendation);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
