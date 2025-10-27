const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true, // Garante que não haja nomes duplicados
        trim: true
    },
    birthDate: {
        type: Date,
        required: true
    },
sex: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
}
);

module.exports = mongoose.model('User', UserSchema);