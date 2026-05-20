import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

// Simple in-memory logs for the audit trail
interface EmailLog {
  id: string;
  timestamp: string;
  type: string;
  recipient: string;
  subject: string;
  status: "success" | "warning" | "error";
  message: string;
  previewUrl?: string;
}

const emailLogs: EmailLog[] = [];

// Transporter configuration wrapper
async function getMailTransporter() {
  const host = process.env.SMTP_HOST || "smtp.ethereal.email";
  const port = parseInt(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE === "true";

  if (user && pass) {
    console.log("Using custom SMTP configuration: ", user);
    return {
      transporter: nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      }),
      isTest: false,
    };
  }

  // Fallback: Dynamic Ethereal account generation to demonstrate real live email delivery
  try {
    const testAccount = await nodemailer.createTestAccount();
    console.log("Created transient Ethereal test email account: ", testAccount.user);
    return {
      transporter: nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      }),
      isTest: true,
    };
  } catch (err) {
    console.error("Failed to create Ethereal test account. Falling back to local logging tracker:", err);
    return { transporter: null, isTest: true };
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Check Host Health
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", mode: process.env.NODE_ENV || "development" });
  });

  // Fetch Dispatch logs in React Dashboard
  app.get("/api/email-logs", (req, res) => {
    res.json({ logs: emailLogs.slice().reverse() });
  });

  // Handle lead registration and send active emails to clients
  app.post("/api/submit-demo", async (req, res) => {
    const { name, phone, location, herdSize, source } = req.body;
    
    const recipients = "devanshubhalerao1006@gmail.com, bhushanmute2001@gmail.com";
    const subject = `🔥 New Lead Alert: ${name} [SmartPashu.in]`;
    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        <div style="background: linear-gradient(135deg, #10b981, #06b6d4); padding: 24px; text-align: center; color: white;">
          <h1 style="margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.025em;">SmartPashu Leads Portal</h1>
          <p style="margin: 4px 0 0; font-size: 14px; opacity: 0.9;">AI + IoT Livestock Intelligence Platform</p>
        </div>
        <div style="padding: 24px; background-color: #fafafa;">
          <h2 style="margin-top: 0; color: #111827; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;">Lead Parameters</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4b5563; width: 140px;">Customer Name:</td>
              <td style="padding: 8px 0; color: #111827;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">WhatsApp Phone:</td>
              <td style="padding: 8px 0; color: #111827;"><a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}" style="color: #10b981; font-weight: bold; text-decoration: none;">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Village / District:</td>
              <td style="padding: 8px 0; color: #111827;">${location}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Herd Size:</td>
              <td style="padding: 8px 0; color: #111827;"><span style="background-color: #e6f4ea; color: #137333; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: bold;">${herdSize}</span></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #4b5563;">Acquisition Source:</td>
              <td style="padding: 8px 0; color: #111827;">${source || "Book a Demo Form"}</td>
            </tr>
          </table>
        </div>
        <div style="background-color: #e5e7eb; padding: 12px 24px; text-align: center; font-size: 11px; color: #6b7280;">
          This is an automated operational notification dispatched to system co-founders.<br/>
          SmartPashu Inc &copy; 2026. Made in India.
        </div>
      </div>
    `;

    try {
      const { transporter, isTest } = await getMailTransporter();
      
      if (!transporter) {
        throw new Error("No transporter available");
      }

      const info = await transporter.sendMail({
        from: `"SmartPashu Notification Gateway" <${(transporter.options as any).auth?.user || "no-reply@smartpashu.in"}>`,
        to: recipients,
        subject,
        html,
      });

      const previewUrl = isTest ? nodemailer.getTestMessageUrl(info) || undefined : undefined;
      const logMsg: EmailLog = {
        id: info.messageId || Math.random().toString(36).slice(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type: "Demo Lead",
        recipient: recipients,
        subject,
        status: "success",
        message: `Lead of ${name} (${herdSize}) recorded and emailed successfully.`,
        previewUrl,
      };

      emailLogs.push(logMsg);
      console.log(`Email dispatched successfully! ID: ${logMsg.id}. ${previewUrl ? `Audit URL: ${previewUrl}` : ""}`);
      
      res.json({
        success: true,
        message: "Your demo slot is locked!",
        details: isTest ? "Delivered to Virtual Ethereal Sandbox Mailbox for validation" : "Sent to co-founder registers.",
        previewUrl,
      });
    } catch (err: any) {
      console.error("Mail dispatcher error: ", err);
      const errLog: EmailLog = {
        id: Math.random().toString(36).slice(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type: "Demo Lead Failure",
        recipient: recipients,
        subject,
        status: "error",
        message: `Mailer failed: ${err.message || "Unknown error occurred"}`
      };
      emailLogs.push(errLog);
      res.status(500).json({ success: false, error: err.message || "Failed email dispatch" });
    }
  });

  // Handle newsletter subscribes
  app.post("/api/newsletter", async (req, res) => {
    const { email } = req.body;
    
    const recipients = "devanshubhalerao1006@gmail.com, bhushanmute2001@gmail.com";
    const subject = `🔔 Newsletter Subscribed: ${email} [SmartPashu.in]`;
    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
        <div style="background: #111827; padding: 20px; text-align: center; color: white;">
          <h1 style="margin:0; font-size: 20px;">New Bulletin Subscription</h1>
        </div>
        <div style="padding: 24px;">
          <p>The following operator has registered to receive SmartPashu news and updates:</p>
          <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; font-weight: bold; text-align: center; font-size: 16px;">
            ${email}
          </div>
        </div>
      </div>
    `;

    try {
      const { transporter, isTest } = await getMailTransporter();
      if (!transporter) throw new Error("No transporter");

      const info = await transporter.sendMail({
        from: `"SmartPashu Gateway" <${(transporter.options as any).auth?.user || "no-reply@smartpashu.in"}>`,
        to: recipients,
        subject,
        html,
      });

      const previewUrl = isTest ? nodemailer.getTestMessageUrl(info) || undefined : undefined;
      emailLogs.push({
        id: info.messageId || Math.random().toString(36).slice(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type: "Newsletter",
        recipient: recipients,
        subject,
        status: "success",
        message: `Newsletter alert for ${email} fired successfully.`,
        previewUrl,
      });

      res.json({ success: true, previewUrl });
    } catch (err: any) {
      console.error("Newsletter email error: ", err);
      res.json({ success: false, error: err.message });
    }
  });

  // Vite middleware for dev or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting up successfully! Now running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
