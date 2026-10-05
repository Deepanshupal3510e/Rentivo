const logo = "https://rentivo-wine.vercel.app/brand_logo.png"

export const forgotPasswordTemplate = ({ name, otp, expireMinutes }) => {
  return `
    <h2>Hello ${name}</h2>

    <p>Your OTP for resetting your password is:</p>

    <h1>${otp}</h1>

    <p>This OTP will expire in ${expireMinutes} minutes.</p>
  `;
};


export const verifyEmailTemplate = ({ name, otp, expiresin }) => {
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
            © ${new Date().getFullYear()} Rentivo. All rights reserved.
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
              src="${logo}"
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
                    href="https://rentivo-wine.vercel.app"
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

export const passwordResetSuccessTemplate = ({ name }) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Reset Successful</title>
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
              src="${logo}"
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

            <!-- Success Icon -->
            <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;">
              <tr>
                <td
                  align="center"
                  style="
                    width:50px;
                    height:50px;
                    border-radius:50%;
                    background:#F3E8FF;
                    color:#7C3AED;
                    font-size:24px;
                    font-weight:bold;
                  "
                >
                  ✓
                </td>
              </tr>
            </table>

            <h1 style="
              margin:0 0 15px;
              color:#111827;
              font-size:30px;
              line-height:1.3;
            ">
              Password Reset Successful
            </h1>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Hi ${name},
            </p>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Your Rentivo account password has been successfully
              reset.
            </p>

            <p style="
              margin:0 0 30px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              You can now use your new password to sign in to your
              Rentivo account.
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
                    href="https://rentivo-wine.vercel.app"
                    style="
                      display:inline-block;
                      padding:14px 28px;
                      color:#FFFFFF;
                      text-decoration:none;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Sign in to Rentivo
                  </a>
                </td>
              </tr>
            </table>

            <!-- Divider -->
            <div style="
              height:1px;
              background:#F3F4F6;
              margin:35px 0;
            "></div>

            <!-- Security Warning -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
              "
            >
              <tr>
                <td style="padding:20px;">

                  <p style="
                    margin:0 0 8px;
                    color:#111827;
                    font-size:15px;
                    font-weight:600;
                  ">
                    Didn't reset your password?
                  </p>

                  <p style="
                    margin:0;
                    color:#6B7280;
                    font-size:14px;
                    line-height:1.6;
                  ">
                    If you did not make this change, your account may
                    have been compromised. Please reset your password
                    immediately and make sure you choose a strong,
                    unique password.
                  </p>

                </td>
              </tr>
            </table>

            <p style="
              margin:25px 0 0;
              color:#6B7280;
              font-size:14px;
              line-height:1.6;
            ">
              If you believe someone else accessed your account,
              please contact our support team.
            </p>

          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            "
          >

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

export const adminPasswordTemplate = ({ name, email, password }) => {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Admin Account Is Ready</title>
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

        <tr>
          <td align="center" style="padding:35px 30px 25px;">

            <img
              src="${logo}"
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

        <tr>
          <td style="padding:40px;">

            <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;">
              <tr>
                <td
                  align="center"
                  style="
                    width:50px;
                    height:50px;
                    border-radius:50%;
                    background:#F3E8FF;
                    color:#7C3AED;
                    font-size:22px;
                    font-weight:bold;
                  "
                >
                  🔐
                </td>
              </tr>
            </table>

            <h1 style="
              margin:0 0 15px;
              color:#111827;
              font-size:30px;
              line-height:1.3;
            ">
              Your Admin Account Is Ready
            </h1>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Hi ${name},
            </p>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              An admin account has been created for you on Rentivo.
              You can use the credentials below to sign in to your
              admin dashboard.
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
                margin:25px 0;
              "
            >
              <tr>
                <td style="padding:20px;">

                  <p style="
                    margin:0 0 6px;
                    color:#6B7280;
                    font-size:13px;
                  ">
                    Email
                  </p>

                  <p style="
                    margin:0 0 18px;
                    color:#111827;
                    font-size:16px;
                    font-weight:600;
                  ">
                    ${email}
                  </p>

                  <p style="
                    margin:0 0 6px;
                    color:#6B7280;
                    font-size:13px;
                  ">
                    Temporary Password
                  </p>

                  <p style="
                    margin:0;
                    color:#111827;
                    font-size:18px;
                    font-weight:600;
                    letter-spacing:0.5px;
                    word-break:break-all;
                  ">
                    ${password}
                  </p>

                </td>
              </tr>
            </table>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FFF7ED;
                border:1px solid #FED7AA;
                border-radius:10px;
                margin-bottom:30px;
              "
            >
              <tr>
                <td style="padding:20px;">

                  <p style="
                    margin:0 0 8px;
                    color:#9A3412;
                    font-size:15px;
                    font-weight:600;
                  ">
                    Important: Change your password
                  </p>

                  <p style="
                    margin:0;
                    color:#C2410C;
                    font-size:14px;
                    line-height:1.6;
                  ">
                    This is a temporary password. For security reasons,
                    please change your password immediately after your
                    first login. Do not share this password with anyone.
                  </p>

                </td>
              </tr>
            </table>

            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td
                  style="
                    background:#7C3AED;
                    border-radius:8px;
                  "
                >
                  <a
                    href="rentivo://"
                    style="
                      display:inline-block;
                      padding:14px 28px;
                      color:#FFFFFF;
                      text-decoration:none;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Login to Admin Dashboard
                  </a>
                </td>
              </tr>
            </table>

            <div style="
              height:1px;
              background:#F3F4F6;
              margin:35px 0;
            "></div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
              "
            >
              <tr>
                <td style="padding:20px;">

                  <p style="
                    margin:0 0 8px;
                    color:#111827;
                    font-size:15px;
                    font-weight:600;
                  ">
                    Security reminder
                  </p>

                  <p style="
                    margin:0;
                    color:#6B7280;
                    font-size:14px;
                    line-height:1.6;
                  ">
                    Never share your admin credentials with anyone.
                    Rentivo support will never ask you to share your
                    password.
                  </p>

                </td>
              </tr>
            </table>

            <p style="
              margin:25px 0 0;
              color:#6B7280;
              font-size:14px;
              line-height:1.6;
            ">
              If you were not expecting this admin account, please
              contact the Rentivo support team immediately.
            </p>

          </td>
        </tr>

        <tr>
          <td align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            "
          >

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

export const adminWelcomeTemplate = ({ name, role }) => {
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

        <tr>
          <td align="center" style="padding:35px 30px 25px;">

            <img
              src="${logo}"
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

        <tr>
          <td style="padding:40px;">

            <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:20px;">
              <tr>
                <td
                  align="center"
                  style="
                    width:50px;
                    height:50px;
                    border-radius:50%;
                    background:#F3E8FF;
                    color:#7C3AED;
                    font-size:24px;
                    font-weight:bold;
                  "
                >
                  ✓
                </td>
              </tr>
            </table>

            <h1 style="
              margin:0 0 15px;
              color:#111827;
              font-size:30px;
              line-height:1.3;
            ">
              Welcome to Rentivo
            </h1>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Hi ${name},
            </p>

            <p style="
              margin:0 0 18px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              Welcome to Rentivo. Your admin account has been
              successfully created, and we're glad to have you
              as part of our team.
            </p>

            <p style="
              margin:0 0 25px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              You have been assigned the following role:
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
                margin-bottom:30px;
              "
            >
              <tr>
                <td align="center" style="padding:20px;">

                  <p style="
                    margin:0 0 8px;
                    color:#6B7280;
                    font-size:13px;
                  ">
                    Admin Role
                  </p>

                  <p style="
                    margin:0;
                    color:#7C3AED;
                    font-size:20px;
                    font-weight:600;
                  ">
                    ${role}
                  </p>

                </td>
              </tr>
            </table>

            <p style="
              margin:0 0 30px;
              color:#6B7280;
              font-size:16px;
              line-height:1.7;
            ">
              You can now access the Rentivo admin dashboard and
              manage the areas assigned to your role.
            </p>

            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td
                  style="
                    background:#7C3AED;
                    border-radius:8px;
                  "
                >
                  <a
                    href="rentivo://"
                    style="
                      display:inline-block;
                      padding:14px 28px;
                      color:#FFFFFF;
                      text-decoration:none;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Go to Admin Dashboard
                  </a>
                </td>
              </tr>
            </table>

            <div style="
              height:1px;
              background:#F3F4F6;
              margin:35px 0;
            "></div>

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
              "
            >
              <tr>
                <td style="padding:20px;">

                  <p style="
                    margin:0 0 8px;
                    color:#111827;
                    font-size:15px;
                    font-weight:600;
                  ">
                    Keep your account secure
                  </p>

                  <p style="
                    margin:0;
                    color:#6B7280;
                    font-size:14px;
                    line-height:1.6;
                  ">
                    Never share your login credentials with anyone.
                    If you notice any suspicious activity on your
                    account, contact the Rentivo support team.
                  </p>

                </td>
              </tr>
            </table>

            <p style="
              margin:25px 0 0;
              color:#6B7280;
              font-size:14px;
              line-height:1.6;
            ">
              We're looking forward to having you as part of the
              Rentivo team.
            </p>

          </td>
        </tr>

        <tr>
          <td align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            "
          >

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

export const adminPasswordResetOtpTemplate = ({
  name,
  otp,
  expiresIn,
}) => {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>Password Reset OTP - Rentivo</title>
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#FAFAFA;
  font-family:Arial, Helvetica, sans-serif;
">

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  border="0"
  style="
    background-color:#FAFAFA;
    padding:40px 15px;
  "
>
  <tr>
    <td align="center">

      <!-- Main Container -->

      <table
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="
          max-width:600px;
          background:#FFFFFF;
          border-radius:16px;
          overflow:hidden;
          border:1px solid #E5E7EB;
        "
      >

        <!-- Logo -->

        <tr>
          <td
            align="center"
            style="
              padding:35px 30px 25px;
            "
          >

            <img
              src="${logo}"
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
          <td
            style="
              padding:40px;
            "
          >

            <!-- Security Icon -->

            <table
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                margin-bottom:20px;
              "
            >
              <tr>

                <td
                  align="center"
                  style="
                    width:50px;
                    height:50px;
                    border-radius:50%;
                    background:#F3E8FF;
                    color:#7C3AED;
                    font-size:24px;
                    font-weight:bold;
                  "
                >
                  🔐
                </td>

              </tr>
            </table>


            <!-- Heading -->

            <h1
              style="
                margin:0 0 15px;
                color:#111827;
                font-size:28px;
                line-height:1.3;
              "
            >
              Password Reset Request
            </h1>


            <!-- Greeting -->

            <p
              style="
                margin:0 0 18px;
                color:#6B7280;
                font-size:16px;
                line-height:1.7;
              "
            >
              Hi ${name},
            </p>


            <!-- Description -->

            <p
              style="
                margin:0 0 25px;
                color:#6B7280;
                font-size:16px;
                line-height:1.7;
              "
            >
              We received a request to reset the password
              for your Rentivo admin account.
              Use the verification code below to continue
              with the password reset process.
            </p>


            <!-- OTP Box -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:12px;
                margin-bottom:20px;
              "
            >

              <tr>

                <td
                  align="center"
                  style="
                    padding:25px 20px;
                  "
                >

                  <p
                    style="
                      margin:0 0 12px;
                      color:#6B7280;
                      font-size:13px;
                      font-weight:500;
                      text-transform:uppercase;
                      letter-spacing:0.5px;
                    "
                  >
                    Your Verification Code
                  </p>

                  <p
                    style="
                      margin:0;
                      color:#7C3AED;
                      font-size:36px;
                      line-height:1.2;
                      font-weight:700;
                      letter-spacing:10px;
                    "
                  >
                    ${otp}
                  </p>

                </td>

              </tr>

            </table>


            <!-- Expiry -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                margin-bottom:30px;
              "
            >

              <tr>

                <td
                  align="center"
                  style="
                    padding:10px;
                  "
                >

                  <p
                    style="
                      margin:0;
                      color:#6B7280;
                      font-size:14px;
                      line-height:1.6;
                    "
                  >
                    This OTP will expire in
                    <strong style="color:#111827;">
                      ${expiresIn} minutes
                    </strong>.
                  </p>

                </td>

              </tr>

            </table>


            <!-- Security Notice -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
              "
            >

              <tr>

                <td
                  style="
                    padding:20px;
                  "
                >

                  <p
                    style="
                      margin:0 0 8px;
                      color:#111827;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Keep your account secure
                  </p>

                  <p
                    style="
                      margin:0;
                      color:#6B7280;
                      font-size:14px;
                      line-height:1.6;
                    "
                  >
                    Never share this OTP with anyone.
                    Rentivo support will never ask you
                    for your password or verification code.
                  </p>

                </td>

              </tr>

            </table>


            <!-- Unknown Request -->

            <p
              style="
                margin:25px 0 0;
                color:#6B7280;
                font-size:14px;
                line-height:1.6;
              "
            >
              If you did not request a password reset,
              you can safely ignore this email.
              Your account password will remain unchanged.
            </p>

          </td>
        </tr>


        <!-- Footer -->

        <tr>

          <td
            align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            "
          >

            <p
              style="
                margin:0 0 8px;
                color:#6B7280;
                font-size:13px;
              "
            >
              © ${new Date().getFullYear()}
              Rentivo. All rights reserved.
            </p>

            <p
              style="
                margin:0;
                color:#9CA3AF;
                font-size:12px;
              "
            >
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

export const adminPasswordChangedTemplate = ({
  name,
}) => {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <title>Password Changed - Rentivo</title>
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#FAFAFA;
  font-family:Arial, Helvetica, sans-serif;
">

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  border="0"
  style="
    background-color:#FAFAFA;
    padding:40px 15px;
  "
>
  <tr>
    <td align="center">

      <!-- Main Container -->

      <table
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="
          max-width:600px;
          background:#FFFFFF;
          border-radius:16px;
          overflow:hidden;
          border:1px solid #E5E7EB;
        "
      >

        <!-- Logo -->

        <tr>
          <td
            align="center"
            style="
              padding:35px 30px 25px;
            "
          >

            <img
              src="${logo}"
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
          <td
            style="
              padding:40px;
            "
          >

            <!-- Success Icon -->

            <table
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                margin-bottom:20px;
              "
            >
              <tr>

                <td
                  align="center"
                  style="
                    width:50px;
                    height:50px;
                    border-radius:50%;
                    background:#F3E8FF;
                    color:#7C3AED;
                    font-size:24px;
                    font-weight:bold;
                  "
                >
                  ✓
                </td>

              </tr>
            </table>


            <!-- Heading -->

            <h1
              style="
                margin:0 0 15px;
                color:#111827;
                font-size:28px;
                line-height:1.3;
              "
            >
              Password Changed Successfully
            </h1>


            <!-- Greeting -->

            <p
              style="
                margin:0 0 18px;
                color:#6B7280;
                font-size:16px;
                line-height:1.7;
              "
            >
              Hi ${name},
            </p>


            <!-- Main Message -->

            <p
              style="
                margin:0 0 25px;
                color:#6B7280;
                font-size:16px;
                line-height:1.7;
              "
            >
              Your Rentivo admin account password has been
              successfully changed.
            </p>


            <!-- Status Box -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:12px;
                margin-bottom:25px;
              "
            >
              <tr>

                <td
                  align="center"
                  style="
                    padding:25px 20px;
                  "
                >

                  <p
                    style="
                      margin:0 0 8px;
                      color:#6B7280;
                      font-size:13px;
                      font-weight:500;
                      text-transform:uppercase;
                      letter-spacing:0.5px;
                    "
                  >
                    Account Security
                  </p>

                  <p
                    style="
                      margin:0;
                      color:#7C3AED;
                      font-size:18px;
                      line-height:1.4;
                      font-weight:600;
                    "
                  >
                    Your password has been updated
                  </p>

                </td>

              </tr>
            </table>


            <!-- Security Notice -->

            <table
              width="100%"
              cellpadding="0"
              cellspacing="0"
              border="0"
              style="
                background:#FAFAFA;
                border:1px solid #E5E7EB;
                border-radius:10px;
                margin-bottom:25px;
              "
            >
              <tr>

                <td
                  style="
                    padding:20px;
                  "
                >

                  <p
                    style="
                      margin:0 0 8px;
                      color:#111827;
                      font-size:15px;
                      font-weight:600;
                    "
                  >
                    Wasn't you?
                  </p>

                  <p
                    style="
                      margin:0;
                      color:#6B7280;
                      font-size:14px;
                      line-height:1.6;
                    "
                  >
                    If you did not make this password change,
                    your account may be at risk. Please contact
                    the Rentivo support team immediately and
                    secure your account.
                  </p>

                </td>

              </tr>
            </table>


            <!-- Closing -->

            <p
              style="
                margin:0;
                color:#6B7280;
                font-size:14px;
                line-height:1.6;
              "
            >
              For your security, never share your password
              with anyone. Rentivo support will never ask
              for your password.
            </p>

          </td>
        </tr>


        <!-- Footer -->

        <tr>

          <td
            align="center"
            style="
              padding:25px 30px;
              background:#FAFAFA;
            "
          >

            <p
              style="
                margin:0 0 8px;
                color:#6B7280;
                font-size:13px;
              "
            >
              © ${new Date().getFullYear()}
              Rentivo. All rights reserved.
            </p>

            <p
              style="
                margin:0;
                color:#9CA3AF;
                font-size:12px;
              "
            >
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