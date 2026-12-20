//se encarga de arrancar el proyecto
const {createWindow} = require('./main');
const {app} = require('electron');

require('./db');
app.whenReady().then(createWindow);