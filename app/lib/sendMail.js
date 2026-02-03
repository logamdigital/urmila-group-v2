const nodemailer = require("nodemailer");

const sendMail = async (data) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.FROM_EMAIL,
        pass: process.env.EMAIL_PASS,
      },
    });

    let html = "";

    Object.keys(data.formData).map(
      (item) =>
        (html += `<p><b>${data.formData[item].label}</b> : ${data.formData[item].data}</p>`)
    );

    console.log("html  =====>", html);

    const message = {
      from: `${process.env.FROM_NAME} <${process.env.FROM_EMAIL}>`,
      to: data.receiver,
      subject: "New Enquiry",
      html: html,
    };

    const info = await transporter.sendMail(message);
    console.log("Message sent : %s", info.messageId);
    return { success: info };
  } catch (error) {
    console.log(error.message);
    throw error;
  }
};
module.exports = sendMail;
