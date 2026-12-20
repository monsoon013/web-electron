const {model, Schema} = require('mongoose');

const newContactSchema = new Schema({
    name:{type: String, required: true},
    username: {type: String, required: true},
    email: {type: String, required: true},
    phone: {type: String, required: false},
    message: {type: String, required: true}},
    {versionKey: false}
);

module.exports = model('contacts', newContactSchema);

