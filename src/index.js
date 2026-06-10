const express = require('express');
const cors = require('cors');
const { initDb } = require('./config/database');
const calculationRoutes = require('./routes/calculadoraRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas da Calculadora
app.use('/api', calculationRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
	try {
		await initDb();
		app.listen(PORT, () => console.log(`Servidor rodando perfeitamente na porta ${PORT}`));
	} catch (error) {
		console.error('Erro ao iniciar o servidor:', error.message);
		process.exit(1);
	}
};

startServer();