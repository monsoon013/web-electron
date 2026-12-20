const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('api', { //No se expone el ipcRenderer completo, devuelve la puerta abierta.
    enviarContact: (contact) => ipcRenderer.invoke('new-contact', contact)
});