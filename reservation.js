const express = require('express');
const bodyParser = require('body-parser');
const sendEmail = require('./sendEmail');
const sendSMS = require('./sendSMS');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/api/reserver', async (req, res) => {
  const { email, tel, datetime } = req.body;
  const reservation = { email, tel, datetime, createdAt: new Date() };

  let data = [];
  if (fs.existsSync('reservations.json')) {
    data = JSON.parse(fs.readFileSync('reservations.json'));
  }
  data.push(reservation);
  fs.writeFileSync('reservations.json', JSON.stringify(data, null, 2));

  try {
    await sendEmail(email, datetime);
    await sendSMS(tel, datetime);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('API de réservation NailsUp en ligne 🚀');
});

app.listen(port, () => {
  console.log(`Serveur actif sur le port ${port}`);
});
