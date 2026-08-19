import Mailjet from "node-mailjet";
import dotenv from "dotenv"
dotenv.config();
const mailjet = new Mailjet({
  apiKey: process.env.MAILJET_API_KEY,
  apiSecret: process.env.MAILJET_SECRET_KEY,
});

const sendEmail = async (to, subject, html) => {
  try {
    const result = await mailjet
      .post("send", { version: "v3.1" })
      .request({
        Messages: [
          {
            From: {
              Email: process.env.MAILJET_FROM_EMAIL,
              Name: "Chatify",
            },

            To: [
              {
                Email: to,
              },
            ],

            Subject: subject,

            HTMLPart: html,
          },
        ],
      });

    console.log("Email sent successfully");

    return result.body;
  } catch (error) {
    console.error(
      "Mailjet error:",
      error.response?.body || error.message
    );

    throw error;
  }
};

export default sendEmail;