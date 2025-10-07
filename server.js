// server.js - Backend para manejar descargas de un solo uso
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Base de datos en memoria (en producción usa MongoDB, PostgreSQL, etc.)
const downloadTokens = new Map();
const usedTokens = new Set();

// Configuración de archivos
const FILES = {
  1: {
    name: 'Skin_Angelicales.zip',
    path: './files/skin_angelicales.zip',
    url: 'https://tu-servidor.com/files/skin_angelicales.zip' // O usa Google Drive, Dropbox, etc.
  },
  2: {
    name: 'Skin_HipHop.zip',
    path: './files/skin_hiphop.zip',
    url: 'https://tu-servidor.com/files/skin_hiphop.zip'
  },
  3: {
    name: 'Skin_Apelapato.zip',
    path: './files/skin_apelapato.zip',
    url: 'https://tu-servidor.com/files/skin_apelapato.zip'
  },
  4: {
    name: 'Skin_Ruuok.zip',
    path: './files/skin_ruuok.zip',
    url: 'https://tu-servidor.com/files/skin_ruuok.zip'
  }
};

// Generar token único de descarga
app.post('/api/generate-download-token', (req, res) => {
  const { textureId, username } = req.body;

  if (!FILES[textureId]) {
    return res.status(404).json({ error: 'Archivo no encontrado' });
  }

  // Generar token único
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + (5 * 60 * 1000); // Expira en 5 minutos

  downloadTokens.set(token, {
    textureId,
    username,
    createdAt: Date.now(),
    expiresAt,
    used: false
  });

  res.json({
    success: true,
    token,
    downloadUrl: `http://localhost:3000/api/download/${token}`,
    expiresIn: 300 // segundos
  });
});

// Endpoint de descarga
app.get('/api/download/:token', (req, res) => {
  const { token } = req.params;

  // Verificar si el token existe
  if (!downloadTokens.has(token)) {
    return res.status(404).send('Link de descarga no válido o expirado');
  }

  const tokenData = downloadTokens.get(token);

  // Verificar si ya fue usado
  if (usedTokens.has(token)) {
    return res.status(403).send('Este link ya fue utilizado');
  }

  // Verificar si expiró
  if (Date.now() > tokenData.expiresAt) {
    downloadTokens.delete(token);
    return res.status(410).send('El link de descarga ha expirado');
  }

  // Marcar como usado
  usedTokens.add(token);
  tokenData.used = true;

  // Obtener archivo
  const file = FILES[tokenData.textureId];

  // Opción 1: Redirigir a URL externa (Google Drive, Dropbox, etc.)
  // return res.redirect(file.url);

  // Opción 2: Servir archivo directamente desde el servidor
  const filePath = path.join(__dirname, file.path);
  
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Archivo no encontrado en el servidor');
  }

  res.download(filePath, file.name, (err) => {
    if (err) {
      console.error('Error al descargar:', err);
    }
    // Eliminar token después de la descarga
    setTimeout(() => {
      downloadTokens.delete(token);
    }, 1000);
  });
});

// Verificar estado del token
app.get('/api/token-status/:token', (req, res) => {
  const { token } = req.params;

  if (!downloadTokens.has(token)) {
    return res.json({ valid: false, message: 'Token no existe' });
  }

  const tokenData = downloadTokens.get(token);

  if (usedTokens.has(token)) {
    return res.json({ valid: false, message: 'Token ya usado' });
  }

  if (Date.now() > tokenData.expiresAt) {
    return res.json({ valid: false, message: 'Token expirado' });
  }

  res.json({ valid: true, expiresAt: tokenData.expiresAt });
});

// Limpiar tokens expirados cada 10 minutos
setInterval(() => {
  const now = Date.now();
  for (const [token, data] of downloadTokens.entries()) {
    if (now > data.expiresAt) {
      downloadTokens.delete(token);
      usedTokens.delete(token);
    }
  }
}, 10 * 60 * 1000);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📁 Asegúrate de tener los archivos en la carpeta ./files/`);
});
