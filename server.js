
const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Página inicial da API
app.get("/", (req, res) => {
  res.json({
    projeto: "LUCKY PAY",
    status: "online",
    versao: "1.0.0"
  });
});

// Verificar funcionamento
app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    pix: "aguardando configuracao"
  });
});

// Criar cobrança (a integrar ao provedor)
app.post("/api/pix/criar", (req, res) => {
  const { discordId, valor } = req.body;

  if (!discordId || !valor || !Number.isFinite(Number(valor)) || Number(valor) <= 0) {
    return res.status(400).json({
      erro: "Dados invalidos"
    });
  }

  return res.status(501).json({
    mensagem: "Integracao Pix ainda nao configurada",
    status: "aguardando_provedor"
  });
});

// Histórico (a implementar com banco de dados)
app.get("/api/historico/:discordId", (req, res) => {
  res.json({
    discordId: req.params.discordId,
    transacoes: []
  });
});

app.listen(PORT, () => {
  console.log(`LUCKY PAY online na porta ${PORT}`);
});
