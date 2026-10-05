import nodemailer from "nodemailer";
import { configDotenv } from "dotenv";
import { adminPasswordChangedTemplate, adminPasswordResetOtpTemplate, adminPasswordTemplate, adminWelcomeTemplate, forgotPasswordTemplate, passwordResetSuccessTemplate, verifyEmailTemplate, welcomeEmailTemplate } from "./emailTemplates.js";

configDotenv()


const transporter = nodemailer.createTransport({
  service: "gmail",
  secure: true,
  port: 465,

  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const templates = {
  welcome : welcomeEmailTemplate,
  forgotPassword: forgotPasswordTemplate,
  verifyUserEmail : verifyEmailTemplate,
  passwordResetSuccess : passwordResetSuccessTemplate,
  adminPassword : adminPasswordTemplate,
  welcomeAdmin : adminWelcomeTemplate,
  adminPasswordOtpTemplate : adminPasswordResetOtpTemplate,
  adminPasswordChanged : adminPasswordChangedTemplate
};

const sendEmail = async ({
  email,
  template,
  subject,
  data = {},
}) => {
  try {
    const selectedTemplate = templates[template];

    if (!selectedTemplate) {
      throw new Error(`Email template "${template}" not found`);
    }

    const html = selectedTemplate(data);

    const mail = {
      from: `Rantivo`,
      to: email,
      subject,
      html,
    };

    const result = await transporter.sendMail(mail);

    return {
      success: true,
      error: false,
      message: "Email sent successfully",
      messageId: result.messageId,
    };

  } catch (error) {
    console.error("Email Error:", error);

    return {
      success: false,
      error: true,
      message: error?.message || "Unable to send email",
    };
  }
};

export default sendEmail;