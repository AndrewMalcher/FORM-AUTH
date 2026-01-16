import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const client = twilio(
	process.env.TWILIO_ACCOUNT_SID,
	process.env.TWILIO_AUTH_TOKEN,
);

// Enviar SMS com o código
app.post("/enviar-codigo", async (req, res) => {
	const { nome, telefone, email, dependente } = req.body;

	const codigo = Math.floor(100000 + Math.random() * 900000);

	try {
		await client.messages.create({
			messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID,
			to: telefone,
			body: `Olá ${nome}, seu código de verificação é: ${codigo}`,
		});

		res.json({
			sucesso: true,
			mensagem: "Código enviado com sucesso!",
			codigoGerado: codigo,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			sucesso: false,
			erro: error.message,
		});
	}
});

// Webhook opcional (caso receba mensagens)
app.post("/webhook", (req, res) => {
	console.log("Mensagem recebida do Twilio:", req.body);
	res.sendStatus(200);
});

app.listen(process.env.PORT, () => {
	console.log("Servidor rodando na porta " + process.env.PORT);
});
