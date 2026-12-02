import books from '../data/Book.json'
import BookCard from './BookCard'

function BookList() {
  return (
    <div className="container py-4">
      <div className="row g-4">
        {books.map((book) => (
          <div key={book.asin} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookList