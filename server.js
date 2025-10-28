import express from "express";
import admin from "firebase-admin";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Inicializa o Firebase Admin
import serviceAccount from "./firebase-service-account.json" assert { type: "json" };

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Rota para enviar notificações
app.post("/send-notification", async (req, res) => {
  try {
    const { title, body, topic } = req.body;

    // Mensagem de dados para não crashar em foreground
    const message = {
      data: { title, body },
      android: { priority: "high" },
      topic,
    };

    await admin.messaging().send(message);
    res
      .status(200)
      .json({ success: true, message: "Notificação enviada com sucesso!" });
  } catch (error) {
    console.error("Erro ao enviar:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server rodando em http://localhost:3000");
});
