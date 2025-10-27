const Loan = require('./models/Loan');
const Book = require('./models/Book');
const User = require('./models/User');
const moment = require('moment'); 


exports.createLoan = async (req, res) => {
    const { bookId, userId } = req.body;
    try {
      
        const book = await Book.findById(bookId);
        const user = await User.findById(userId);

        if (!book) {
            return res.status(404).json({ message: "Livro não encontrado." });
        }
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado." });
        }
        const currentDate = moment();
        let canLoan = false;
     
        if (book.isAvailable === true) {
          
            canLoan = true;
        } else if (book.expectedReturnDate && moment(book.expectedReturnDate).isBefore(currentDate, 'day')) {
          
            canLoan = true;
        
        } else {
         
            return res.status(400).json({ 
                message: `O livro já está emprestado. Previsão de devolução: ${book.expectedReturnDate.toISOString().split('T')[0]}` 
            });
        }
        
     if (canLoan) {
       
            const expectedReturnDate = moment().add(3, 'days').toDate();
       
            const newLoan = new Loan({
                userId: userId,
                bookId: bookId,
                user: user.name,
                book: book.title, 
                loanDate: currentDate.toDate(),
                returnDate: expectedReturnDate 
            });
            await newLoan.save();
            
           
            book.isAvailable = false;
            book.expectedReturnDate = expectedReturnDate;
            await book.save();
            
            return res.status(201).json({ 
                message: "Empréstimo realizado com sucesso!", 
                loan: newLoan, 
                bookStatus: { isAvailable: book.isAvailable, expectedReturnDate: book.expectedReturnDate }
            });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao realizar o empréstimo.", error: error.message });
    }};

