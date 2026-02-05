const express = require("express");
const path = require("path");
const QRCode = require("qrcode");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/qr", async (req, res) => {
  const text = req.query.text || "Promoción de desayunos";
  try {
    const qrBuffer = await QRCode.toBuffer(text, {
      type: "png",
      errorCorrectionLevel: "H",
      margin: 2,
      width: 300
    });
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Content-Disposition", "inline; filename=qr.png");
    res.send(qrBuffer);
  } catch (error) {
    res.status(500).json({ error: "No se pudo generar el QR" });
  }
});

app.get("/api/promo", (req, res) => {
  const promoPath = path.join(__dirname, "..", "public", "promo-desayuno.svg");
  res.download(promoPath, "propaganda-desayunos.svg");
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
