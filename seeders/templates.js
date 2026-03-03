const { templatesSlug } = require("../constants/global");

const templates = [

    //Welcome to Platform (10-jan-2025)
    {
        slug: templatesSlug.WelcomeToPlatform,
        subject: `Welcome to {{project}}`,
        html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your {{project}} Account Is Ready</title>
    <style type="text/css">
      body,
      td,
      p {
        font-family: "Arial", "sans-serif" !important;
      }
    </style>
  </head>

  <body style="background: #2c2e4e; padding: 40px 20px;">
    <table
      align="center"
      border="0"
      cellpadding="0"
      cellspacing="0"
      role="presentation"
      style="margin: auto; width: 800px"
    >
      <tbody>
        <tr>
          <td
            style="
              padding: 35px 33px;
              border-radius: 22px;
              background-color: #fff;
              padding-top: 28px;
            "
            valign="top"
          >
            <table
              align="center"
              border="0"
              cellpadding="0"
              cellspacing="0"
              style="width: 100%; text-align: center"
            >
              <tbody>
                <tr>
                  <td align="center" valign="middle">
                    <img
                      src="{{logo}}"
                      alt="logo"
                      style="height: 70px"
                    />
                  </td>
                </tr>

                <tr>
                  <td height="28" style="height: 28px" valign="top">&nbsp;</td>
                </tr>

                <tr>
                  <td valign="middle">
                    <h1
                      style="
                        color: #0d092c;
                        font-size: 35px;
                        font-weight: 700;
                        max-width: 700px;
                        margin: 0 auto;
                        margin-top: 0;
                        margin-bottom: 38px;
                        line-height: 1.6;
                      "
                    >
                      Your {{project}} Account Is Ready
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td>
                    <h3
                      style="
                        font-size: 25px;
                        color: #0d092c;
                        font-weight: 700;
                        margin-top: 0;
                        margin-bottom: 8px;
                      "
                    >
                      Hi {{name}},
                    </h3>
                  </td>
                </tr>

                <tr>
                  <td>
                    <p
                      style="
                        font-size: 16px;
                        color: #5b5b5b;
                        font-weight: 400;
                        max-width: 600px;
                        margin: 0 auto;
                        margin-bottom: 50px;
                         line-height: 1.6;
                      "
                    >
                     Welcome to {{project}}! Your account is ready, and you’re all set to explore. Log in now to continue your journey!
                    </p>
                  </td>
                </tr>

                <tr>
                  <td>
                    <p
                      style="
                        font-size: 16px;
                        color: #000;
                        font-weight: 400;
                        max-width: 600px;
                        margin: 0 auto;
                        margin-bottom: 15px;
                        text-align: left;
                      "
                    >
                      Here are your login details:
                    </p>
                  </td>
                </tr>

                <tr>
                  <td>
                    <ul
                      style="
                        color: #000;
                        text-align: left;
                        max-width: 600px;
                        margin: 0 auto;
                      "
                    >
                      <li style="margin-bottom: 15px">
                        <p
                          style="
                            margin: 0;
                            margin-top: 4px;
                            color: #000;
                            font-size: 16px;
                          "
                        >
                          Email:
                          <span style="color: #5b5b5b">{{email}}</span>
                        </p>
                      </li>
                      <li style="margin-bottom: 40px">
                        <p
                          style="
                            margin: 0;
                            margin-top: 4px;
                            color: #000;
                            font-size: 16px;
                          "
                        >
                          Password:
                          <span style="color: #5b5b5b"
                            >{{password}}</span
                          >
                        </p>
                      </li>
                      
                    </ul>
                  </td>
                </tr>

               
                <tr>
                  <td>
                    <a
                      href="{{loginLink}}" target="_blank"
                      style="
                        text-align: center;
                        font-size: 16px;
                        padding: 12px 22px;
                        font-weight: 700;
                        border-radius: 100px;
                        transition: all 0.3s ease;
                        border: unset;
                        cursor: pointer;
                        background: #0443b2;
                        color: #fff;
                        margin-top: 25px;
                        margin-bottom: 25px;
                        display: inline-block;
                        outline: 1px solid #d7d9f9;
                        text-decoration: none;
                        outline-offset: 4px;
                      "
                      >Log In to {{project}}</a
                    >
                  </td>
                </tr>

                <tr>
                  <td>
                    <h3
                      style="
                        font-size: 20px;
                        color: #0d092c;
                        max-width: 651px;
                        margin: 0 auto;
                        font-weight: 700;
                        margin-top: 0;
                        margin-bottom: 8px;
                        text-transform: capitalize;
                      "
                    >
                     If You Have Questions, I’m Here To Help – Just Hit Reply!
                    </h3>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p
                      style="
                        font-size: 16px;
                        color: #5b5b5b;
                        font-weight: 400;
                        max-width: 600px;
                        margin: 0 auto;
                        margin-top: 13px;
                        margin-bottom: 21px;
                      "
                    >
                      Cheers,
                    </p>
                  </td>
                </tr>

                <tr>
                  <td
                    style="
                      background-color: #0d092c;
                      padding: 30px;
                      border-radius: 5px;
                       line-height: 1.6;
                    "
                  >
                    <p style="font-size: 20px; margin: 0; color: #ffffff">
                      {{coFounder}}
                    </p>
                    <p style="font-size: 16px; margin: 0; color: #ffffff">
                      Co-Founder, {{project}}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>
`
    },

    //Invite Parent Email tempalte (10-jan-2025)
    {
        slug: templatesSlug.InvitationEmail,
        subject: `You're Invited to Join {{project}}!`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{subject}}</title>
    <style type="text/css">
        body,
        td,
        p {
            font-family: 'Arial', 'sans-serif' !important;
        }
    </style>
</head>

<body style="background: #2C2E4E; padding: 40px 20px;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation"
        style="margin: auto; width:800px;">
        <tbody>
            <tr>
                <td style="padding:35px 33px; border-radius: 22px;background-color:#fff;padding-top: 28px;"
                    valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0"
                        style="width: 100%; text-align:center;">
                        <tbody>
                            <tr>
                                <td align="center" valign="middle">
                                    <img src="{{logo}}" alt="logo" style="height: 70px;">
                                </td>
                            </tr>

                            <tr>
                                <td height="28" style="height:28px" valign="top">&nbsp;</td>
                            </tr>

                            <tr>
                                <td valign="middle">
                                    <h1
                                        style="color: #0D092C;font-size: 35px;font-weight: 700;max-width: 550px;margin: 0 auto;margin-top: 0;margin-bottom: 38px;line-height: 40px;">
                                        Welcome to {{project}} – Verify Your Email!</h1>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 25px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 15px;">
                                        Hi {{name}},</h3>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-bottom: 50px;">
                                       Your child has been invited to join {{project}}! Please verify your email to activate your account and get started on this exciting journey.
                                    </p>
                                </td>
                            </tr>

                          
                             <tr>
                  <td>
                    <a href="{{token}}" target="_blank" style="
                        text-align: center;
                        font-size: 16px;
                        padding: 12px 22px;
                        font-weight: 700;
                        border-radius: 100px;
                        transition: all 0.3s ease;
                        border: unset;
                        cursor: pointer;
                        background: #0443b2;
                        color: #fff;
                        margin-top: 25px;
                        margin-bottom: 25px;
                        display: inline-block;
                        outline: 1px solid #d7d9f9;
                        text-decoration: none;
                        outline-offset: 4px;
                      "> Verify Your Email</a>
                  </td>
                </tr>

                            <tr>
                                <td style="height: 40px;">&nbsp;</td>
                            </tr>

                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 35px;color: #0D092C;max-width: 651px;margin: 0 auto;font-weight:700;margin-top: 0;margin-bottom: 15px;text-transform: capitalize;">
                                        If you have questions, we’re here to help – just hit reply!</h3>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-top: 13px;margin-bottom: 21px;">
                                        Cheers,</p>
                                </td>
                            </tr>

                            <tr>
                                <td style="background-color: #0D092C;padding: 30px ;border-radius: 5px;">
                                    <p style="font-size: 20px;margin: 0;color: #FFFFFF;">{{coFounder}}</p>
                                    <p style="font-size: 16px;margin: 0;color: #FFFFFF;">Co-Founder, {{project}}</p>
                                </td>
                            </tr>

                            <tr>
                                <td style="height: 20px;">&nbsp;</td>
                            </tr>

                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>
</body>

</html>
`,
    },

    //Empty Email Template (10-jan-2025)
    {
        slug: templatesSlug.EmptyTemplate,
        subject: `{{stringToReplace}}`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Cancellation Notification</title>
    <style type="text/css">
        body,
        td,
        p {
            font-family: 'Arial', 'sans-serif' !important;

        }
    </style>
</head>

<body style="background: #2C2E4E; padding: 40px 20px;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation"
        style="margin: auto; width:800px;">
        <tbody>
            <tr>
                <td style="padding:35px 33px; border-radius: 22px;background-color:#fff;padding-top: 28px;"
                    valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0"
                        style="width: 100%; text-align:center;">
                        <tbody>
                            <tr>
                                <td align="center" valign="middle">
                                    <img src="{{logo}}" alt="logo" style="height: 70px;">
                                </td>
                            </tr>

                            <tr>
                                <td height="28" style="height:28px" valign="top">&nbsp;</td>
                            </tr>

                            <tr>
                                <td valign="middle">
                                    <h1
                                        style="color: #0D092C;font-size: 35px;font-weight: 700;max-width: 700px;margin: 0 auto;margin-top: 0;margin-bottom: 38px;line-height: 40px;">
                                       Booking Cancelled by {{adminName}} – Welcome to {{project}}</span>
                                    </h1>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 25px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 15px;">
                                        Hi {{name}},</h3>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-bottom: 50px;">
                                       {{stringToReplace}}</p>
                                </td>
                            </tr>
                           
                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 35px;color: #0D092C;max-width: 651px;margin: 0 auto;font-weight:700;margin-top: 0;margin-bottom: 15px;text-transform: capitalize;">
                                        If you have questions, I’m here to help – just hit reply!</h3>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-top: 13px;margin-bottom: 21px;">
                                        Cheers,</p>
                                </td>
                            </tr>

                            <tr>
                                <td style="background-color: #0D092C;padding: 30px ;border-radius: 5px;">
                                    <p style="font-size: 20px;margin: 0;color: #FFFFFF;">{{coFounder}}</p>
                                    <p style="font-size: 16px;margin: 0;color: #FFFFFF;">Co-Founder, {{project}}</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>

</body>

</html>`,
    },

    //Welcome Email Template (09-jan-2025)
    {
        slug: templatesSlug.WelcomeEmail,
        subject: `Welcome to {{project}} - Let's Get Started!`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to {{project}}</title>
    <style type="text/css">
        body,
        td,
        p {
            font-family: 'Arial', 'sans-serif' !important;

        }
    </style>
</head>

<body style="background: #2C2E4E; padding: 40px 20px;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation"
        style="margin: auto; width:800px;">
        <tbody>
            <tr>
                <td style="padding:35px 33px; border-radius: 22px;background-color:#fff;padding-top: 28px;"
                    valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0"
                        style="width: 100%; text-align:center;">
                        <tbody>
                            <tr>
                                <td align="center" valign="middle">
                                    <img src="{{logo}}" alt="logo" style="height: 70px;">
                                </td>
                            </tr>

                            <tr>
                                <td height="28" style="height:28px" valign="top">&nbsp;</td>
                            </tr>

                            <tr>
                                <td valign="middle">
                                    <h1
                                        style="color: #0D092C;font-size: 35px;font-weight: 700;max-width: 540px;margin: 0 auto;margin-top: 0;margin-bottom: 38px;line-height: 40px;">
                                        Welcome to  {{project}} Let’s Get Started!</span>
                                    </h1>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 25px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 8px;">
                                        Hi {{name}},</h3>
                                </td>
                            </tr>

                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-bottom: 70px;">
                                        I’m {{coFounder}}, and I’m thrilled to welcome you to {{project}}. You’ve just taken
                                        the first step toward unlocking incredible opportunities for your hockey
                                        journey.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <a href="{{link}}" style="text-decoration: unset;">
                                        <table>
                                            <tr>
                                                <td valign="top" style=" padding-right:15px;">
                                                    <p
                                                        style="font-size: 30px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 12px;">
                                                        1</p>
                                                    <h3
                                                        style="font-size: 20px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 8px;">
                                                        Complete Your Profile</h3>
                                                    <p
                                                        style="font-size: 16px;line-height: 23px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;">
                                                        Add your hockey stats, achievements, and goals – this helps us
                                                        guide
                                                        you better.</p>
                                                </td>
                                                <td valign="top" style=" padding: 0px 15px;">
                                                    <p
                                                        style="font-size: 30px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 12px;">
                                                        2</p>
                                                    <h3
                                                        style="font-size: 20px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 8px;">
                                                        Explore the Platform</h3>
                                                    <p
                                                        style="font-size: 16px;line-height: 23px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;">
                                                        Check out our camps, advisors, and personalized training
                                                        options. 
                                                    </p>
                                                </td>
                                                <td valign="top" style=" padding-left:15px;">
                                                    <p
                                                        style="font-size: 30px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 12px;">
                                                        3</p>
                                                    <h3
                                                        style="font-size: 20px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 8px;">
                                                        Stay Tuned</h3>
                                                    <p
                                                        style="font-size: 16px;line-height: 23px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;">
                                                        We’ll keep you updated with exciting news, tips, and
                                                        opportunities
                                                        designed for players like you.</p>
                                                </td>
                                            </tr>
                                        </table>
                                    </a>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <a href="{{link}}" target="_blank" style=" 
                                    text-align: center;
                                    font-size: 16px;
                                    padding: 12px 22px;
                                    font-weight: 700;
                                    border-radius: 100px;
                                    transition: all 0.3s ease;
                                    border: unset;
                                    cursor: pointer;
                                    background: #0443B2;
                                    color: #fff;
                                    margin-top: 70px;
                                    margin-bottom: 25px;
                                    display: inline-block;
                                    outline: 1px solid #D7D9F9;
                                        text-decoration: none;
                                    outline-offset: 4px;">Complete your profile</a>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <h3
                                        style="font-size: 35px;line-height: 40px;color: #0D092C;max-width: 651px;margin: 0 auto;font-weight:700;margin-top: 0;margin-bottom: 0px;text-transform: capitalize;">
                                        If you have questions, I’m here to help – just hit reply!</h3>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p
                                        style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-top: 13px;margin-bottom: 21px;">
                                        Cheers,</p>
                                </td>
                            </tr>

                            <tr>
                                <td style="background-color: #0D092C;padding: 30px ;border-radius: 5px;">
                                    <p style="font-size: 20px;margin: 0;color: #FFFFFF;">{{coFounder}}</p>
                                    <p style="font-size: 16px;margin: 0;color: #FFFFFF;">Co-Founder, {{project}}</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>

</body>

</html>`
    },

    //  Email Verification Success Confirmation (17-jun-2025)
    {
        "slug": templatesSlug.EmailVerificationSuccess,
        "subject": "Your email has been successfully verified for {{project}}.",
        "html": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification Confirmation</title>
    <style type="text/css">
      body,
      td,
      p {
        font-family: 'Arial', 'sans-serif' !important;
      }
    </style>
  </head>
  <body style="background: #2C2E4E; padding: 40px 20px;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="margin: auto; width:800px;">
      <tbody>
        <tr>
          <td style="padding:35px 33px; border-radius: 22px;background-color:#fff;padding-top: 28px;" valign="top">
            <table align="center" border="0" cellpadding="0" cellspacing="0" style="width: 100%; text-align:center;">
              <tbody>
                <tr>
                  <td align="center" valign="middle">
                    <img src="{{logo}}" alt="logo" style="height: 70px;">
                  </td>
                </tr>
                <tr>
                  <td height="28" style="height:28px" valign="top">&nbsp;</td>
                </tr>
                <tr>
                  <td valign="middle">
                    <h1 style="color: #0D092C;font-size: 35px;font-weight: 700;max-width: 490px;margin: 0 auto;margin-top: 0;margin-bottom: 38px;line-height: 40px;"> Welcome to {{project}} Your Email is Verified! </span>
                    </h1>
                  </td>
                </tr>
                <tr>
                  <td>
                    <h3 style="font-size: 25px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 15px;"> Hi {{name}},</h3>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-bottom: 50px;"> Welcome to {{project}}! We are thrilled to have you on board. Below are your login credentials:</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p style="
                        font-size: 16px;
                        color: #000;
                        font-weight: 400;
                        max-width: 600px;
                        margin: 0 auto;
                        margin-bottom: 15px;
                        text-align: left;
                      "> Here are your login details: </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <ul style="
                        color: #000;
                        text-align: left;
                        max-width: 600px;
                        margin: 0 auto;
                      ">
                      <li style="margin-bottom: 15px">
                        <p style="
                            margin: 0;
                            margin-top: 4px;
                            color: #000;
                            font-size: 16px;
                          "> Username: <span style="color: #5b5b5b">{{username}}</span>
                        </p>
                      </li>
                      <li style="margin-bottom: 40px">
                        <p style="
                            margin: 0;
                            margin-top: 4px;
                            color: #000;
                            font-size: 16px;
                          "> Password: <span style="color: #5b5b5b">{{password}}</span>
                        </p>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p style="
                        font-size: 16px;
                        color: #000;
                        font-weight: 400;
                        max-width: 600px;
                        margin: 0 auto;
                        margin-bottom: 5px;
                        text-align: center;
                      "> Click the button below to log in to your account: </p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <a href="{{link}}" target="_blank" style="
                        text-align: center;
                        font-size: 16px;
                        padding: 12px 22px;
                        font-weight: 700;
                        border-radius: 100px;
                        transition: all 0.3s ease;
                        border: unset;
                        cursor: pointer;
                        background: #0443b2;
                        color: #fff;
                        margin-top: 25px;
                        margin-bottom: 25px;
                        display: inline-block;
                        outline: 1px solid #d7d9f9;
                        text-decoration: none;
                        outline-offset: 4px;
                      ">Login In to {{project}}</a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <h3 style="font-size: 35px;color: #0D092C;max-width: 651px;margin: 0 auto;font-weight:700;margin-top: 0;margin-bottom: 25px;text-transform: capitalize;"> If you have questions, I’m here to help – just hit reply!</h3>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-top: 13px;margin-bottom: 21px;"> Cheers,</p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #0D092C;padding: 30px ;border-radius: 5px;">
                    <p style="font-size: 20px;margin: 0;color: #FFFFFF;">{{coFounder}}</p>
                    <p style="font-size: 16px;margin: 0;color: #FFFFFF;">Co-Founder, {{project}}</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`
    },

    // verify email template
    {
        slug: templatesSlug.EmailVerification,
        subject: `Welcome to {{project}}`,
        html: `<!DOCTYPE html>
  <html lang="en">
  
  <head>
      <meta charset="UTF-8">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verification</title>
      <style type="text/css">
          body,
          td,
          p {
              font-family: 'Arial', 'sans-serif' !important;
  
          }
      </style>
  </head>
  
  <body style="background: #2C2E4E; padding: 40px 20px;">
      <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation"
          style="margin: auto; width:800px;">
          <tbody>
              <tr>
                  <td style="padding:35px 33px; border-radius: 22px;background-color:#fff;padding-top: 28px;"
                      valign="top">
                      <table align="center" border="0" cellpadding="0" cellspacing="0"
                          style="width: 100%; text-align:center;">
                          <tbody>
                              <tr>
                                  <td align="center" valign="middle">
                                      <img src="{{logo}}" alt="logo" style="height: 70px;">
                                  </td>
                              </tr>
  
                              <tr>
                                  <td height="28" style="height:28px" valign="top">&nbsp;</td>
                              </tr>
  
                              <tr>
                                  <td valign="middle">
                                      <h1
                                          style="color: #0D092C;font-size: 35px;font-weight: 700;max-width: 490px;margin: 0 auto;margin-top: 0;margin-bottom: 38px;line-height: 40px;">
                                          Welcome to  {{project}} Verify your email!</span>
                                      </h1>
                                  </td>
                              </tr>
                              <tr>
                                  <td>
                                      <h3
                                          style="font-size: 25px;color: #0D092C;font-weight:700;margin-top: 0;margin-bottom: 15px;">
                                          Hi {{name}},</h3>
                                  </td>
                              </tr>
  
                              <tr>
                                  <td>
                                      <p
                                          style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-bottom: 15px;">
                                          Please verify your email address by clicking the link below.</p>
                                  </td>
                              </tr>
                              
                              
                               
                              <tr>
                                  <td>
                                      <a href="{{token}}" target="_blank" style=" 
                                      text-align: center;
                                      font-size: 16px;
                                      padding: 12px 22px;
                                      font-weight: 700;
                                      border-radius: 100px;
                                      transition: all 0.3s ease;
                                      border: unset;
                                      cursor: pointer;
                                      background: #0443B2;
                                      color: #fff;
                                      margin-top: 20px;
                                      margin-bottom: 30px;
                                      display: inline-block;
                                      outline: 1px solid #D7D9F9;
                                          text-decoration: none;
                                      outline-offset: 4px;">Confirm my account</a>
                                  </td>
                              </tr>
                              <tr>
                                  <td>
                                      <h3
                                          style="font-size: 35px;color: #0D092C;max-width: 651px;margin: 0 auto;font-weight:700;margin-top: 0;margin-bottom: 15px;text-transform: capitalize;">
                                          If you have questions, I’m here to help – just hit reply!</h3>
                                  </td>
                              </tr>
                              <tr>
                                  <td>
                                      <p
                                          style="font-size: 16px;color:#5B5B5B;font-weight:400;max-width: 600px;margin: 0 auto;margin-top: 13px;margin-bottom: 21px;">
                                          Cheers,</p>
                                  </td>
                              </tr>
  
                              <tr>
                                  <td style="background-color: #0D092C;padding: 30px ;border-radius: 5px;">
                                      <p style="font-size: 20px;margin: 0;color: #FFFFFF;">{{coFounder}}</p>
                                      <p style="font-size: 16px;margin: 0;color: #FFFFFF;">Co-Founder, {{project}}</p>
                                  </td>
                              </tr>
                          </tbody>
                      </table>
                  </td>
              </tr>
          </tbody>
      </table>
  
  </body>
  
  </html>`,
    },




    //----------------------------------------Wager Template ----------------------------------------------------------//


    //verifciation success email (25-Dec-2025).(Change Design 02-Jan-2026)
    {
        slug: templatesSlug.VerificationSuccess,
        subject: `Welcome to {{project}}! Your Email is Verified – Start Your Journey Now! `,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification Confirmation</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">



                    <!-- Icon Section -->
                     <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold; max-width: 370px;">
                               Welcome to {{project}} Your Email is Verified!</h1>
                        </td>
                    </tr>
                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{name}},
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 16px; margin: 0; max-width: 500px;">
                              Welcome aboard! We are thrilled to have you join {{project}}.
                            </p>
                        </td>
                    </tr>
                   
                   

                   
                   
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 28px; margin: 0; font-weight: bold; max-width: 468px;">
                               If you have questions, I’m here to help – just hit reply!</h1>
                        </td>
                    </tr>

                    <!-- Warning Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>`

    },

    //Sign Up By Email Send OTP User (25-Dec-2025).(Change Design 02-Jan-2026)
    {
        slug: templatesSlug.SignUpByEmail,
        subject: `Welcome to {{project}}`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verification Email</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">



                    <!-- Icon Section -->
                    <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold; max-width: 370px;">
                                Welcome to {{project}} Verify your email
                            </h1>
                        </td>
                    </tr>
                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{name}},
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 600; font-size: 16px; margin: 0; max-width: 500px;">
                                Please verify your email address by using the OTP below
                            </p>
                        </td>
                    </tr>
                    
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #dc2626;font-weight: 600; font-size: 26px; margin: 0;">
                                {{otp}}
                            </p>
                        </td>
                    </tr>


                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 18px; margin: 0;">
                                Or click verify email button
                            </p>
                        </td>
                    </tr>
                    
                    
                     <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center">
                                        <a href="{{link}}"
                                            style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">
                                            Verify Email</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                   <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 600; font-size: 16px; margin: 0; max-width: 500px;">
                                **Important:** Do not share this OTP with anyone. Keep it confidential to protect your account.
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 28px; margin: 0; font-weight: bold; max-width: 468px;">
                                If You Have Questions, I'm Here To Help - Just Hit Reply!</h1>
                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>
                    <!-- Footer Text -->
                     <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>`
    },

    //reset password email template (25-Dec-2025).(Change Design 02-Jan-2026)
    {
        slug: templatesSlug.PasswordReset,
        subject: `Your Password Reset Link from {{project}}`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Email</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">



                    <!-- Icon Section -->
                    <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold; max-width: 370px;">
                                Your Password Reset Link from {{project}}</h1>
                        </td>
                    </tr>
                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{name}},
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 16px; margin: 0; max-width: 500px;">
                                We received a request to reset your password for your {{project}} account. No worries -
                                it happens to the best of us!
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 18px; margin: 0;">
                                Enter the OTP below to reset your password
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #dc2626;font-weight: 600; font-size: 26px; margin: 0;">
                                {{otp}}
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 18px; margin: 0;">
                                Just click the button to reset your password
                            </p>
                        </td>
                    </tr>

                    <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center">
                                        <a href="{{link}}"
                                            style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">Reset
                                            My Password</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 16px; margin: 0;">
                                If you didn't request this, you can safely ignore this mail - your account is secure
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 28px; margin: 0; font-weight: bold; max-width: 468px;">
                                Looking Forward To Having You Back On The {{project}} Soon!</h1>
                        </td>
                    </tr>

                    <!-- Warning Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                    

                </table>
            </td>
        </tr>
    </table>
</body>

</html>`

    },

    //reset password confirmation template (25-Dec-2025).(Change Design 02-Jan-2026)
    {
        slug: templatesSlug.PasswordResetConfirmation,
        subject: `Your Password Has Been Reset`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Email</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
      
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">



                    <!-- Icon Section -->
                      <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold; max-width: 370px;">
                                Your Password Has Been Successfully Reset from {{project}}</h1>
                        </td>
                    </tr>
                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{name}},
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 16px; margin: 0; max-width: 500px;">
                              Your password has been successfully reset. You’re all set to log back in and continue your journey with {{project}}.
                            </p>
                        </td>
                    </tr>
                   
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 18px; margin: 0;">
                                If this wasn’t you, please contact us immediately so we can secure your account.
                            </p>
                        </td>
                    </tr>

                    <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center">
                                        <a href="{{loginLink}}"
                                            style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">Log In to {{project}}</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 16px; margin: 0;">
                                If you didn't request this, you can safely ignore this mail - your account is secure
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 28px; margin: 0; font-weight: bold; max-width: 468px;">
                                Looking Forward To Having You Back On The {{project}} Soon!</h1>
                        </td>
                    </tr>

                     <!-- Warning Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                    

                </table>
            </td>
        </tr>
    </table>
</body>

</html>`

    },


    /**
     * @description : Invite users to join challenge to invite other user(create wager). (Change Design 02-Jan-2026)
     */
    {
        slug: templatesSlug.WagerInvite,
        subject: `You're Invited to a {{project}}!`,
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>You've Been Challenged!</title>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">
                    
                   
                    
                    <!-- Icon Section -->
                    <tr>
                        <td align="center" style="padding: 40px 20px;">
                            <img src="{{logo}}"  alt="logo">
                        </td>
                   </tr>

                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1 style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold;">You've Been Challenged!</h1>
                        </td>
                    </tr>

                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{name}}, <span style="color: #dc2626; font-weight: bold;">{{invitedByName}}</span> just Challenged you!
                            </p>
                        </td>
                    </tr>
                     <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500;; font-size: 18px; margin: 0;">
                                Here’s what’s on the line:
                            </p>
                        </td>
                    </tr>

                    <!-- Challenge Details Box -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #0a0a0a; border-radius: 22px; overflow: hidden;">
                                
                                <tr>
                                    <td style="padding: 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Game</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500;">{{teamA}} vs {{teamB}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <!-- Spread Row -->
                                <tr>
                                    <td style="padding: 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Spread</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500;">{{spread}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <!-- Amount Row -->
                                <tr>
                                    <td style="padding: 35px 30px 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Amount</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500; font-weight: bold;">
                                                {{amount}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Message Box -->
                    <tr>
                        <td style="padding: 0 40px 30px 40px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f3f4f6; border-radius: 16px;">
                                <tr>
                                    <td style="padding: 20px 120px 20px 20px; border: 1px solid #dc2626; overflow: hidden; border-radius: 16px;">
                                        <table cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="vertical-align: top; padding-right: 15px;">
                                                   <img src="red-chat.png" alt="">
                                                </td>
                                                <td style="vertical-align: top;">
                                                    <p style="color: #000000; font-size: 22px; font-weight: bold; margin: 0 0 10px 0;">Message from {{invitedByName}}:</p>
                                                    <p style="color: #4b5563; font-size: 14px; margin: 0; line-height: 1.5;">{{msg}}</p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center" >
                                        <a href="{{wagerLink}}" style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">Accept Challenge</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Warning Text -->
                    <tr>
                        <td align="center" style="padding: 15px 40px;">
                            <p style="color: #9ca3af; font-size: 25px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Challenge Expire As Soon As The Game Starts- Don't Miss Out!
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`
    },

    /**
     * @description : Invite users to join platform if user not exits (create wager).(Change Design 02-Jan-2026)
     */
    {
        slug: templatesSlug.InviteFriend,
        subject: `You're Invited to Join {{project}}!`,
        html: `<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invite Friend</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">



                    <!-- Icon Section -->
                    <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1
                                style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold; max-width: 370px;">
                                You’re Invited to Join {{project}}
                            </h1>
                        </td>
                    </tr>
                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{friendName}},
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 600; font-size: 16px; margin: 0; max-width: 500px;">
                               Your friend {{senderName}} invited you to join {{project}} — a place to create challenges, compete with friends, and settle the score.

                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 20px 20px 20px;">
                            <p style="color: #ffffffbe;font-weight: 600; font-size: 16px; margin: 0; max-width: 500px;">
                                Personal Message: <span style="font-weight: 400;">{{message}}</span>
                            </p>
                        </td>
                    </tr>
                    
                     <tr>
                        <td align="center" style="padding: 10px 20px 20px 20px;">
                            <p style="color: #ffffffbe;font-weight: 600; font-size: 16px; margin: 0; max-width: 500px;">
                               Tap below to accept the invite and get started.
                            </p>
                        </td>
                    </tr>
                    <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center">
                                        <a href="{{inviteLink}}"
                                            style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">
                                            Accept Invite</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    

                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500; font-size: 18px; margin: 0;">
                                If the button doesn’t work, copy and paste this link into your browser:
                            </p>
                            <p style="color: #2632dc;font-weight: 600; font-size: 16px; text-decoration: underline; margin: 0; margin-top: 10px; word-break: break-all; cursor: pointer;">{{inviteLink}}</p>
                        </td>
                    </tr>

                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px;">
                            <p style="color: #9ca3af; font-size: 14px; margin: 0; line-height: 1.5; font-weight: 500;">
                               The {{project}} Team
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>`

    },

    /**
     * @description : Send admin notification for new user register on the platform. (Change Design 02-Jan-2026)
     */
    {
        slug: templatesSlug.NewUserRegistered,
        subject: `New User Registered on {{project}}!`,
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New User Register</title>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">
                    
                   
                    
                    <!-- Icon Section -->
                    <tr>
                        <td align="center" style="padding: 40px 20px;">
                            <img src="{{logo}}"  alt="logo">
                        </td>
                    </tr>
                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1 style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold;">New User Registered!</h1>
                        </td>
                    </tr>

                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{adminName}},
                            </p>
                        </td>
                    </tr>
                     <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500;; font-size: 18px; margin: 0; max-width: 325px;">
                                A new user has just registered on <span>{{project}}</span>. Here are the details:
                            </p>
                        </td>
                    </tr>

                    <!-- Challenge Details Box -->
                    <tr>
                        <td style="padding: 0 40px 10px 40px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #0a0a0a; border-radius: 22px; overflow: hidden;">
                                
                                <tr>
                                    <td style="padding: 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Name:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500;">	{{userName}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                             
                                <tr>
                                    <td style="padding: 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Email/Phone</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500;">	{{emailOrPhone}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                              
                                <tr>
                                    <td style="padding: 35px 30px 35px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 22px; font-weight: 600;">Registration Date</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 22px; font-weight: 500; font-weight: bold;">	{{registrationDate}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 15px 40px;">
                            <p style="margin: 0; text-align: center; color: #fff;">Please review and manage the new user in the admin </p>
                        </td>
                    </tr>

                    <!-- Accept Button -->
                    <tr>
                        <td align="center" style="padding: 0 40px 20px 40px;">
                            <table cellpadding="0" cellspacing="0" border="0" style="width: 100%;">
                                <tr>
                                    <td align="center" >
                                        <a href="{{adminPanelLink}}" style="background-color: #dc2626; border-radius: 8px; padding: 25px 60px; color: #ffffff; font-size: 18px; font-weight: bold; text-decoration: none; display: block; ">Go to Admin Panel</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                     <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px;">
                            <p style="color: #9ca3af; font-size: 14px; margin: 0; line-height: 1.5; font-weight: 500;">
                               The {{project}} Team
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`

    },



    /**
     * @description : Send email to admin when any user create new wager on the platform.(Change Design 02-Jan-2026)
     */
    {
        slug: templatesSlug.NewWagerNotification,
        subject: `New Challenge Created`,
        html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Challenge Created Email</title>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #000000;">
       
        <tr>
            <td align="center" style="padding: 20px 20px 20px 20px;">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #1a1a1a; border-radius: 12px; overflow: hidden;">
                    
                   
                    
                    <!-- Icon Section -->
                     <tr>
            <td align="center" style="padding: 40px 20px;">
                <img src="{{logo}}"  alt="logo">
            </td>
        </tr>

                    <!-- Main Heading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px;">
                            <h1 style="color: #ffffff; font-size: 35px; margin: 0; font-weight: bold;">New Challenge Created</h1>
                        </td>
                    </tr>

                    <!-- Subheading -->
                    <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #9ca3af; font-size: 22px; margin: 0;">
                                Hi {{adminName}}, 
                            </p>
                        </td>
                    </tr>
                     <tr>
                        <td align="center" style="padding: 10px 20px 10px 20px;">
                            <p style="color: #ffffffbe;font-weight: 500;; font-size: 18px; margin: 0; max-width: 266px;">
                                A new Challenge has been created on <span style="color: #dc2626;">{{project}}</span> platform
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td width="40%"  align="center" style="padding: 10px 20px 10px 20px; width: 40%;">
                                        <img style="width: 70px; height: 70px; object-fit: contain; background-color: #fff; padding: 15px; border-radius: 15px;" src="{{logoTeamA}}" alt="{{teamA}} logo">
                                        <p style="color: #fff;">{{teamA}}</p>
                                    </td>
                                    <td width="20%" align="center" style="padding: 10px 20px 10px 20px; width: 20%;">
                                        <h2 style="color: #dc2626;">VS</h2>
                                    </td>
                                    <td width="40%" align="center" style="padding: 10px 20px 10px 20px; width: 40%;">
                                        <img style="width: 70px; height: 70px; object-fit: contain; background-color: #fff; padding: 15px; border-radius: 15px;" src="{{logoTeamB}}" alt="{{teamB}} logo">
                                        <p style="color: #fff;">{{teamB}}</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Challenge Details Box -->
                    <tr>
                        <td style="padding: 0 40px 20px 40px;">
                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #0a0a0a; border-radius: 22px; overflow: hidden;">
                                
                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Created By:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;">{{creatorName}} ({{creatorEmail}})</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Type:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;">{{wagerType}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding: 15px 30px 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Game Category:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500; font-weight: bold;">{{gameCategory}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Bet Type:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;">{{betType}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Amount:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;"> <span>$</span>{{amount}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                
                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Spread:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;">{{spread}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Created At:</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;">{{createdAt}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px 30px; border-top: 1px solid #1a1a1a;">
                                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td style="color: #AFAFAF; font-size: 18px; font-weight: 600;">Game Start Date</td>
                                                <td align="right" style="color: #AFAFAF; font-size: 18px; font-weight: 500;"> {{gameStartDate}}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                

                            </table>
                        </td>
                    </tr>

                   
                  

                    <!-- Warning Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px;">
                            <p style="color: #9ca3af; font-size: 20px; margin: 0; line-height: 1.5; font-weight: 500;">
                                Cheers
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Text -->
                    <tr>
                        <td align="center" style="padding: 10px 40px 10px 40px;">
                            <p style="color: #ffffff; font-size: 16px; font-weight: 400; margin: 0; letter-spacing: 1px; color: #dc2626;">
                                The {{project}} Team
                            </p>
                        </td>
                    </tr>
                   

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`

    },

];

module.exports = {
    templates,
};
