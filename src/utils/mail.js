import nodemailer from "nodemailer";
import logger from "./logger.js";

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendMail = async (email) => {
  try {
    const mailOptions = {
      from: `${process.env.EMAIL_FROM_NAME} <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to Quick Plates 🍽️",
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Welcome to Quick Plates</title>
</head>
<body style="margin:0;padding:0;background-color:#FFF8F0;font-family:'Georgia',serif;">

  <!-- Wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FFF8F0;">
    <tr>
      <td align="center" style="padding:40px 16px;">

        <!-- Card -->
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,0.08);">

          <!-- Hero Banner -->
          <tr>
            <td style="background:linear-gradient(135deg,#FF6B35 0%,#F7931E 50%,#FFB347 100%);padding:0;position:relative;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" style="padding:50px 40px 30px;">
                    <!-- Logo mark -->
                    <div style="display:inline-block;background:rgba(255,255,255,0.2);border-radius:50%;width:72px;height:72px;line-height:72px;font-size:36px;margin-bottom:20px;">🍽️</div>
                    <br/>
                    <span style="font-family:'Georgia',serif;font-size:13px;font-weight:400;letter-spacing:4px;color:rgba(255,255,255,0.85);text-transform:uppercase;">Welcome to</span>
                    <br/>
                    <h1 style="margin:8px 0 0;font-family:'Georgia',serif;font-size:42px;font-weight:700;color:#ffffff;letter-spacing:-1px;line-height:1.1;">Quick Plates</h1>
                    <p style="margin:12px 0 0;font-size:16px;color:rgba(255,255,255,0.9);font-family:Arial,sans-serif;font-weight:300;">Fresh. Fast. Delivered with love.</p>
                  </td>
                </tr>
                <!-- Wave divider -->
                <tr>
                  <td style="padding:0;line-height:0;font-size:0;">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 60" style="display:block;width:100%;" preserveAspectRatio="none">
                      <path d="M0,30 C150,60 450,0 600,30 L600,60 L0,60 Z" fill="#ffffff"/>
                    </svg>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:10px 48px 36px;">
              <h2 style="font-family:'Georgia',serif;font-size:26px;color:#1A1A1A;margin:0 0 16px;font-weight:700;">
                Hello there! 👋
              </h2>
              <p style="font-family:Arial,sans-serif;font-size:15px;color:#555555;line-height:1.8;margin:0 0 20px;">
                We're absolutely thrilled to have you join the <strong style="color:#FF6B35;">Quick Plates</strong> family! 
                Your account is ready, and a world of incredible flavors is now just a few taps away.
              </p>
              <p style="font-family:Arial,sans-serif;font-size:15px;color:#555555;line-height:1.8;margin:0 0 32px;">
                Whether you're craving a hearty meal, a light snack, or something fresh and wholesome — we've got you covered every single day.
              </p>

              <!-- CTA Button -->
              <table cellpadding="0" cellspacing="0" border="0" style="margin:0 0 40px;">
                <tr>
                  <td align="center" style="background:linear-gradient(135deg,#FF6B35,#F7931E);border-radius:50px;padding:1px;">
                    <a href="#" style="display:inline-block;padding:16px 48px;background:linear-gradient(135deg,#FF6B35,#F7931E);border-radius:50px;font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;letter-spacing:0.5px;">
                      🚀 &nbsp;Start Exploring Now
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <hr style="border:none;border-top:1px solid #F0E8E0;margin:0 0 36px;"/>

              <!-- Categories Section -->
              <h3 style="font-family:'Georgia',serif;font-size:18px;color:#1A1A1A;margin:0 0 20px;text-align:center;font-weight:700;">
                Explore Our Categories
              </h3>

              <!-- Food Grid Row 1 -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
                <tr>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#FFF3EC;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🥩</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#FF6B35;text-transform:uppercase;letter-spacing:0.5px;">Meat</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#EEF8FF;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🐟</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#3B8BD0;text-transform:uppercase;letter-spacing:0.5px;">Fish</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#F0FFF4;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🥦</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#27AE60;text-transform:uppercase;letter-spacing:0.5px;">Vegetables</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Food Grid Row 2 -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:36px;">
                <tr>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#FFFBEE;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🧀</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#E5A716;text-transform:uppercase;letter-spacing:0.5px;">Dairy</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#FFF5F5;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🥐</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#C0392B;text-transform:uppercase;letter-spacing:0.5px;">Bakery</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="33%" align="center" style="padding:4px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center" style="background:#F5FFF0;border-radius:16px;padding:18px 8px;">
                          <div style="font-size:28px;margin-bottom:6px;">🍎</div>
                          <span style="font-family:Arial,sans-serif;font-size:12px;font-weight:700;color:#2ECC71;text-transform:uppercase;letter-spacing:0.5px;">Fruits</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Promise Banner -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:linear-gradient(135deg,#FFF3EC,#FFF8F0);border-radius:16px;margin-bottom:32px;border:1px solid #FFE0CC;">
                <tr>
                  <td style="padding:24px 28px;">
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="50%" style="padding:0 8px 0 0;vertical-align:top;">
                          <p style="margin:0 0 4px;font-size:18px;">⚡</p>
                          <p style="margin:0 0 2px;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;">Fast Delivery</p>
                          <p style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#888;">At your door in minutes</p>
                        </td>
                        <td width="50%" style="padding:0 0 0 8px;vertical-align:top;">
                          <p style="margin:0 0 4px;font-size:18px;">🌿</p>
                          <p style="margin:0 0 2px;font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#1A1A1A;">Always Fresh</p>
                          <p style="margin:0;font-family:Arial,sans-serif;font-size:12px;color:#888;">Quality you can taste</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#1A1A1A;padding:32px 48px;border-radius:0 0 24px 24px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <p style="margin:0 0 8px;font-family:'Georgia',serif;font-size:20px;color:#FF6B35;font-weight:700;">Quick Plates</p>
                    <p style="margin:0 0 16px;font-family:Arial,sans-serif;font-size:12px;color:#888888;letter-spacing:1px;text-transform:uppercase;">Fresh. Fast. Delivered.</p>
                    <p style="margin:0;font-family:Arial,sans-serif;font-size:11px;color:#555555;line-height:1.6;">
                      You're receiving this because you signed up at Quick Plates.<br/>
                      © 2025 Quick Plates. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- End Card -->

      </td>
    </tr>
  </table>

</body>
</html>
      `,
    };

    return await transporter.sendMail(mailOptions);
  } catch (error) {
    logger.error("Mail Error:", error);
  }
};
