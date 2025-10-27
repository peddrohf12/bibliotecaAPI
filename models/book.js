const mongoose = require('mongoose');
const { Schema } =  mongoose;


const BookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },
synopsis: {
        type: String,
        required: true
    },
 year: {
        type: Number,
        required: true
    },
author: {
        type: Schema.Types.ObjectId, // Referência ao ID do Autor
        ref: 'Author', // Nome da coleção referenciada
        required: true
    },
isAvailable: {
        type: Boolean,
        default: true // Valor padrão é true
    },
expectedReturnDate: {
        type: Date,
        default: null // Valor padrão é null
    }
}
);

module.exports = mongoose.model('Book', BookSchema);