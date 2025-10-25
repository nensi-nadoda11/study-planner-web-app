const nodemailer = require("nodemailer");
const config = require("../config/config");

const sendMailOtp = async (to, otp) => {
  const otpMessages = [
    "Time to crush those books like a superhero! 💪📚",
    "Study hard… or at least look like you are! 😎",
    "Use this to unlock your next level of knowledge 🧠✨",
    "Remember, even Einstein had homework. You got this! 😏",
    "Go turn those notes into gold! ✨📖",
    "Don’t let procrastination win today! ⏳🚀",
    "May your coffee be strong and your focus stronger ☕💡",
    "Open the app & let the genius inside you shine ✨😄",
    "Studies first, memes later 😜📚",
    "One step closer to acing that exam… and pizza 🍕🎯",
  ];
  function getRandomMessage() {
    const index = Math.floor(Math.random() * otpMessages.length);
    return otpMessages[index];
  }
  const message = getRandomMessage();
  console.log(message);
  if (!to || typeof to !== "string") {
    console.error("Invalid Email address:", to);
    return;
  }
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.email_user,
      pass: config.email_pass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
  await transporter.sendMail({
    from: config.email_user,
    to,
    subject: "Your Otp Code",
    html: `<h2>Hey brainiac! Use OTP <span style="color:blue">${otp}.</span>${message}<h2>`,
  });
};
module.exports = sendMailOtp;
