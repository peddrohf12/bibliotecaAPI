const mongoose = require('mongoose');

const { Schema } = mongoose;

const LoanSchema = new mongoose.Schema({
    // Referências por ID para integridade
userId: { 
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
bookId: {
        type: Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    },
    // Campos string solicitados
user: {
        type: String, // Nome do usuário (redundante, mas solicitado)
        required: true
    },
book: {
        type: String, // Título do livro (redundante, mas solicitado)
        required: true
    },
loanDate: {
        type: Date,
        required: true
    },
returnDate: {
        type: Date, // expectedReturnDate do livro no momento do empréstimo
        required: true
    }
}
);

module.exports = mongoose.model('Loan', LoanSchema);