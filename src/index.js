//se encarga de arrancar el proyecto
const {createWindow} = require('./main');
const {app} = require('electron');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

require('./db');
app.whenReady().then(createWindow);