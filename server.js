import express from "express";

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => res.json({ status: "AI Belajar backend aktif" }));

app.post("/chat", async (req, res) => {
  try {
    const message = String(req.body?.message ?? "").trim();
    if (!message) return res.status(400).json({ error: "message wajib diisi" });

    // Simpan API key di environment variable penyedia hosting, JANGAN di aplikasi Android.
    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL;
    const model = process.env.AI_MODEL || "gpt-4o-mini";
    if (!apiKey || !apiUrl) {
      return res.status(503).json({ error: "Backend belum dikonfigurasi dengan AI_API_KEY dan AI_API_URL" });
    }

    const upstream = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "Kamu tutor sekolah yang ramah. Bantu semua mata pelajaran kecuali Matematika. Jelaskan dengan bahasa Indonesia yang mudah dipahami." },
          { role: "user", content: message }
        ]
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) return res.status(502).json({ error: "Penyedia AI mengembalikan kesalahan", detail: data });
    const reply = data.choices?.[0]?.message?.content || "AI tidak mengirim jawaban.";
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: "Kesalahan server", detail: String(error) });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AI Belajar backend berjalan di port ${port}`));
