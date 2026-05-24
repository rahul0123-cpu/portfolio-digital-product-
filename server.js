const express = require('express');
const path = require('path');
const livereload = require('livereload');
const connectLiveReload = require('connect-livereload');

const app = express();
const PORT = 3000;

// Create a LiveReload server
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname));

// Middleware
app.use(connectLiveReload());
app.use(express.static(path.join(__dirname)));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index (1).html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`\n✨ Live Server is running at http://localhost:${PORT}`);
  console.log(`📂 Serving files from: ${__dirname}`);
  console.log(`🔄 Auto-reload enabled - changes will refresh automatically\n`);
});
