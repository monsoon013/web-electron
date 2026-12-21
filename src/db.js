// require('dotenv').config(); Cambiado para que inicie en index.js por el forge.
const mongoose = require('mongoose');

async function connection(){
    await mongoose.connect(process.env.MONGODB_URI)
        .then(db=> console.log('db is connected'))
        .catch(duende => console.log(duende));
}

connection();