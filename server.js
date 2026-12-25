import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "15mb" }));
app.use(express.static(path.join(__dirname, "public")));

function ai() {
  if (!process.env.OPENAI_API_KEY) {
    const err = new Error("Sunucu API anahtarı henüz ayarlanmamış. .env dosyasını yapılandırın.");
    err.status = 503;
    throw err;
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}
app.post("/api/chat", async (req, res) => {
  try {
    const { messages = [] } = req.body;
    const safe = messages.slice(-16).map(m => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content || "").slice(0, 8000)
    }));
    const response = await ai().chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: "Sen ismail AI adlı yardımcı, Türkçe konuşan, açık ve güvenli bir asistansın." }, ...safe]
    });
    res.json({ text: response.choices[0]?.message?.content || "Yanıt oluşturulamadı." });
  } catch (e) { res.status(e.status || 500).json({ error: e.message || "Sohbet isteği başarısız." }); }
});
app.post("/api/image", async (req, res) => {
  try {
    const prompt = String(req.body.prompt || "").slice(0, 2000);
    if (!prompt) return res.status(400).json({ error: "Bir görsel açıklaması yazın." });
    const result = await ai().images.generate({ model: "gpt-image-1", prompt, size: "1024x1024" });
    res.json({ image: result.data?.[0]?.b64_json ? `data:image/png;base64,${result.data[0].b64_json}` : null });
  } catch (e) { res.status(e.status || 500).json({ error: e.message || "Görsel üretilemedi." }); }
});
app.post("/api/speech", async (req, res) => {
  try {
    const text = String(req.body.text || "").slice(0, 4000);
    if (!text) return res.status(400).json({ error: "Seslendirilecek metin gerekli." });
    const audio = await ai().audio.speech.create({ model: "tts-1", voice: "alloy", input: text });
    const bytes = Buffer.from(await audio.arrayBuffer());
    res.json({ audio: `data:audio/mpeg;base64,${bytes.toString("base64")}` });
  } catch (e) { res.status(e.status || 500).json({ error: e.message || "Ses üretilemedi." }); }
});
app.post("/api/transcribe", async (req, res) => {
  res.status(501).json({ error: "Ses dosyası yükleme ve yazıya çevirme bu başlangıç sürümünde henüz etkin değil." });
});
app.post("/api/video", async (req, res) => {
  res.status(501).json({ error: "Video üretimi için ayrıca bir video sağlayıcısının API hesabı ve entegrasyonu gerekir. Bu sürümde video isteği taslağı hazırlanabilir; otomatik video üretimi henüz etkin değil." });
});
app.get("/api/health", (_req, res) => res.json({ ok: true, app: "ismail AI" }));
app.listen(process.env.PORT || 3000, () => console.log(`ismail AI hazır: http://localhost:${process.env.PORT || 3000}`));
