import fs from "fs";
import logo from "./brand_logo.png";

const logoBase64 = fs.readFileSync(logo).toString("base64");

export const forgotPasswordTemplate = ({ name, otp , expireMinutes}) => {
  return `
    <h2>Hello ${name}</h2>

    <p>Your OTP for resetting your password is:</p>

    <h1>${otp}</h1>

    <p>This OTP will expire in ${expireMinutes} minutes.</p>
  `;
};


export const verifyEmailTemplate = ({ name, otp , expiresin}) => {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>Verify Your Email</title>
      </head>

      <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f4f4;
        font-family: Arial, sans-serif;
      ">

        <div style="
          max-width: 600px;
          margin: 40px auto;
          background: #ffffff;
          padding: 30px;
          border-radius: 10px;
        ">

          <h2 style="margin-bottom: 10px;">
            Hello ${name},
          </h2>

          <p style="color: #555;">
            Thank you for creating an account. Please use the OTP below
            to verify your email address.
          </p>

          <div style="
            margin: 30px 0;
            text-align: center;
          ">

            <div style="
              display: inline-block;
              padding: 15px 30px;
              background: #f1f1f1;
              border-radius: 8px;
              font-size: 32px;
              font-weight: bold;
              letter-spacing: 8px;
            ">
              ${otp}
            </div>

          </div>

          <p style="color: #555;">
            This OTP is valid for <strong>${expiresin} minutes</strong>.
          </p>

          <p style="color: #888; font-size: 13px;">
            If you did not request this verification code, you can safely
            ignore this email.
          </p>

          <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />

          <p style="
            text-align: center;
            color: #999;
            font-size: 12px;
          ">
            © ${new Date().getFullYear()} RentMojo. All rights reserved.
          </p>

        </div>

      </body>
    </html>
  `;
};



export const welcomeEmailTemplate = ({ name }) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to Rentivo</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #FAFAFA;
  font-family: Arial, Helvetica, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0"
  style="background-color:#FAFAFA; padding:40px 15px;">

  <tr>
    <td align="center">

      <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="
          max-width:600px;
          background:#FFFFFF;
          border-radius:16px;
          overflow:hidden;
        ">

        <!-- Logo -->
        <tr>
          <td align="center" style="padding:35px 30px 25px;">

            <img
              src="data:image/png;base64,${logoBase64}"
              alt="Rentivo"
              width="150"
              style="
                display:block;
                width:150px;
                height:auto;
                border:0;
              "
            />

          </td>
        </tr>

        <!-- Content -->
        <tr>
          <td style="padding:40px;">

            <h1 style="
              margin:0 0 15px;
              color:#111827;
              font-size:30px;
              line-height:1.3;
            ">
              Welcome to Rentivo, ${name}!
            </h1>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              We're glad to have you with us.
            </p>

            <p style="
              margin:0 0 30px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Rentivo makes it simple to rent the things you need
              without the commitment of buying them.
            </p>

            <!-- CTA -->
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td
                  style="
                    background:#7C3AED;
                    border-radius:8px;
                  "
                >
                  <a
                    href="https://your-rentivo-domain.com"
                    style="
                      display:inline-block;
                      padding:14px 28px;
                      color:#FFFFFF;
                      text-decoration:none;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Explore Rentivo
                  </a>
                </td>
              </tr>
            </table>

            <div style="
              height:1px;
              background:#F3F4F6;
              margin:35px 0;
            "></div>

            <p style="
              margin:0;
              color:#6B7280;
              font-size:14px;
              line-height:1.6;
            ">
              If you have any questions, our support team is here to help.
            </p>

          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            ">

            <p style="
              margin:0 0 8px;
              color:#6B7280;
              font-size:13px;
            ">
              © ${new Date().getFullYear()} Rentivo. All rights reserved.
            </p>

            <p style="
              margin:0;
              color:#9CA3AF;
              font-size:12px;
            ">
              Rent what you need. Live without the commitment.
            </p>

          </td>
        </tr>

      </table>

    </td>
  </tr>

</table>

</body>
</html>
  `;
};