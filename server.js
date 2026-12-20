const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    message: 'e-zoza-backend ishlayapti!',
    status: 'ok'
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi`);
});
