//proceso principal de node 

const { BrowserWindow, ipcMain, app} = require('electron');
const path = require('path');
const Contact = require('./models/Contact');

function createWindow(){ //crea una ventana para ver nuestro trabajo
    const win = new BrowserWindow({
        width: 800,
        height: 700,
        webPreferences: {
            //nodeIntegration: true //acepta las integraciones de node
            /*Electron 12 viene activado por defecto. Faltaría el preload para evitar
            la vulnerabilidad anterior sobre el script. */
            preload: path.join(__dirname, 'preload.js')
        }
    })
    win.loadFile('src/index.html'); //le indicamos que lea el archivo principal
}
//ipcMain -> escucha el evento enviado en app.js. Recibe el evento y la tarea, que será args.
ipcMain.handle('new-contact', async (e, contact) => {
    try{
        const newContact = await Contact.create({
            name: contact.name,
            username: contact.username,
            email: contact.email,
            phone: contact.phone,
            message: contact.message
        });
        return{ok:true, user: newContact.toObject()};
    //e.reply('new-task-created', taskSaved); //respondo en el front con un evento y el objeto 
    }catch(duende){
        return{ok:false, error: duende.message};
    }
})

module.exports = {createWindow};