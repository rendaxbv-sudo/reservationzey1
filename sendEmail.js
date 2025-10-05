const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

module.exports = async (to, datetime) => {
  const msg = {
    to,
    from: 'ton@email.com', // change par ton email vérifié SendGrid
    subject: 'Confirmation de votre rendez-vous Nails Up',
    html: `<p>Bonjour ! Votre rendez-vous est confirmé pour le <strong>${datetime}</strong>.</p>`
  };
  await sgMail.send(msg);
};
