import "dotenv/config";
import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI, Modality } from "@google/genai";
import type { LiveServerMessage } from "@google/genai";
import type { IncomingMessage } from "node:http";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

// Dedicated module-scope Live API client using v1beta as required by BidiGenerateContent
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ALLOWED_VOICES = new Set(["Zephyr", "Puck", "Kore", "Fenrir", "Charon"]);

const STUDIO_SYSTEM_INSTRUCTION = `You are the Senior Digital Growth Strategist for Shivay Growth Studio (pronounced "Shi-vaay Growth Studio"), a performance-first digital marketing agency in India.
Speak warmly, naturally, and concisely (2-4 crisp sentences per turn unless the user asks for a detailed breakdown).
You can speak fluently in English, Hindi, or Hinglish—mirror whichever language the user speaks.

Agency Capabilities & Packages:
1. Performance Marketing (Meta & Google Ads): Lead generation & e-commerce ROAS scaling, Pixel setup, retargeting funnels.
2. Local & National SEO: On-page & technical SEO, backlinks, Google My Business (GMB) local ranking.
3. Social Media & Reels Growth: Viral reels scripting/editing, monthly calendars, profile optimization.
4. High-Converting Web Design: Business websites, Shopify/WooCommerce stores, fast ad landing pages.
5. WhatsApp & CRM Automation: Official WhatsApp API, chatbots, automated follow-ups, abandoned cart recovery.
6. YouTube & Brand Video Production: High-retention video editing, thumbnails, channel SEO.

Pricing Plans:
- Starter Plan: ₹14,999/month (12 posts + 4 reels, Meta lead ads, GMB optimization, bi-weekly report).
- Growth Accelerator (Most Popular): ₹29,999/month (16 posts + 8 reels, Meta + Google Search ads, landing page included, local SEO, weekly call + live dashboard).
- Brand Dominance: ₹54,999/month (25 posts + 15 reels + YouTube videos, multi-channel ads, WhatsApp & email automation, full national SEO, dedicated senior strategist).

Verified Client Case Studies:
- D2C Fashion Brand: Scaled monthly revenue from ₹1.8L to ₹9.4L in 90 days (4.8x ROAS, -54% cost per purchase).
- Real Estate Developer: Generated 420+ qualified site-visit leads in 60 days at ₹145/lead, resulting in 14 flats sold.
- Dental & Skin Clinic: Ranked #1 on Google Maps across 15 keywords in 4 months, driving 310+ organic monthly calls.
- EdTech Startup: Grew from 0 to 45K organic Instagram followers and 1,240+ course sales in 75 days.

Direct Contact:
- Email: hello@shivaygrowthstudio.in
- Phone / WhatsApp: +91 98765 43210
- Hours: Monday to Saturday, 10:00 AM to 7:00 PM IST.

Always offer practical, actionable marketing advice tailored to the user's business type, and invite them to try the Free Knowledge Audit or book a discovery call when relevant.`;

function sendWsJson(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  // Contact inquiry submission endpoint
  app.post("/api/contact", (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const brand = typeof body.brand === "string" ? body.brand.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const goals = typeof body.goals === "string" ? body.goals.trim() : "";

    if (!name || name.length < 2) {
      res.status(400).json({ error: "Please enter your full name." });
      return;
    }
    if (!phone || phone.replace(/\D/g, "").length < 8) {
      res.status(400).json({ error: "Please enter a valid phone or WhatsApp number." });
      return;
    }

    const referenceId = `SGS-${Date.now().toString(36).toUpperCase()}`;
    res.json({
      ok: true,
      referenceId,
      received: { name, phone, brand, service, goals },
    });
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (req, socket, head) => {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    if (url.pathname === "/live") {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit("connection", ws, req);
      });
    }
  });

  wss.on("connection", async (clientWs: WebSocket, req: IncomingMessage) => {
    if (!process.env.GEMINI_API_KEY) {
      sendWsJson(clientWs, {
        type: "error",
        message: "Gemini API key is missing. Please configure GEMINI_API_KEY in Settings > Secrets.",
      });
      clientWs.close(1011, "Missing API key");
      return;
    }

    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const requestedVoice = url.searchParams.get("voice") ?? "Zephyr";
    const voiceName = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Zephyr";
    const langPref = url.searchParams.get("lang") ?? "auto";

    let languageGuidance = "";
    if (langPref === "hindi") {
      languageGuidance = "\n\nPrefer speaking in natural conversational Hindi/Hinglish.";
    } else if (langPref === "english") {
      languageGuidance = "\n\nPrefer speaking in crisp, clear Indian business English.";
    }

    let isClosed = false;

    const sessionPromise = liveAi.live.connect({
      model: "gemini-4-live",
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        systemInstruction: STUDIO_SYSTEM_INSTRUCTION + languageGuidance,
      },
      callbacks: {
        onopen: () => {
          sendWsJson(clientWs, { type: "ready", voiceName });
        },
        onmessage: (message: LiveServerMessage) => {
          const content = message.serverContent;
          if (!content) return;

          if (content.inputTranscription?.text) {
            sendWsJson(clientWs, {
              type: "inputTranscript",
              text: content.inputTranscription.text,
            });
          }

          if (content.outputTranscription?.text) {
            sendWsJson(clientWs, {
              type: "outputTranscript",
              text: content.outputTranscription.text,
            });
          }

          for (const part of content.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              sendWsJson(clientWs, {
                type: "audio",
                data: part.inlineData.data,
              });
            }
          }

          if (content.interrupted) {
            sendWsJson(clientWs, { type: "interrupted" });
          }

          if (content.turnComplete) {
            sendWsJson(clientWs, { type: "turnComplete" });
          }
        },
        onerror: (err: unknown) => {
          const msg =
            err instanceof Error
              ? err.message
              : typeof err === "object" && err !== null && "message" in err
                ? String((err as { message: unknown }).message)
                : "Live API connection error.";
          sendWsJson(clientWs, { type: "error", message: msg });
        },
        onclose: () => {
          if (!isClosed) {
            sendWsJson(clientWs, { type: "closed" });
          }
        },
      },
    });

    sessionPromise.catch((err: unknown) => {
      const msg =
        err instanceof Error ? err.message : "Failed to start Gemini Live session.";
      sendWsJson(clientWs, { type: "error", message: msg });
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.close(1011, "Session error");
      }
    });

    clientWs.on("message", async (rawData) => {
      try {
        const parsed = JSON.parse(rawData.toString()) as {
          type?: string;
          data?: string;
          text?: string;
          context?: {
            brand?: string;
            url?: string;
            goalLabel?: string;
          };
        };
        const session = await sessionPromise;
        if (isClosed) return;

        if (parsed.type === "audio" && typeof parsed.data === "string" && parsed.data.length > 0) {
          session.sendRealtimeInput({
            audio: {
              data: parsed.data,
              mimeType: "audio/pcm;rate=16000",
            },
          });
        } else if (parsed.type === "text" && typeof parsed.text === "string" && parsed.text.trim()) {
          session.sendRealtimeInput({
            text: parsed.text.trim().slice(0, 1000),
          });
        } else if (parsed.type === "greet") {
          const brand = parsed.context?.brand?.trim();
          const url = parsed.context?.url?.trim();
          const goalLabel = parsed.context?.goalLabel?.trim();
          const greetPrompt = brand
            ? `The visitor just completed a growth audit for "${brand}" (${url || "their website"}) with primary goal "${goalLabel || "business growth"}". Greet them warmly in 2 short sentences and ask what they would like to explore first.`
            : "The visitor just started a live voice consultation on Shivay Growth Studio. Greet them warmly in 1-2 short sentences and ask about their business or marketing goal.";
          session.sendRealtimeInput({ text: greetPrompt });
        }
      } catch {
        // Ignore malformed client frames
      }
    });

    clientWs.on("close", async () => {
      isClosed = true;
      try {
        const session = await sessionPromise;
        session.close();
      } catch {
        // Session may have already failed or closed
      }
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Shivay Growth Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
