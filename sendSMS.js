const twilio = require('twilio');
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

module.exports = async (phone, datetime) => {
  await client.messages.create({
    body: `Votre rendez-vous Nails Up est confirmé pour le ${datetime}.`,
    from: process.env.TWILIO_PHONE,
    to: phone
  });
};
