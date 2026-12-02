import { useState } from 'react'
import books from '../data/Book.json'
import BookCard from './BookCard'

function BookList() {
  const [ordine, setOrdine] = useState('alfabetico')

  const libriOrdinati = [...books].sort((a, b) => {
    if (ordine === 'alfabetico') return a.title.localeCompare(b.title)
    if (ordine === 'crescente') return a.price - b.price
    if (ordine === 'decrescente') return b.price - a.price
    return 0
  })

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-start gap-2 mb-4">
        <button
          className={`btn ${ordine === 'alfabetico' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setOrdine('alfabetico')}
        >
          Alfabetico
        </button>
        <button
          className={`btn ${ordine === 'crescente' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setOrdine('crescente')}
        >
          Crescente
        </button>
        <button
          className={`btn ${ordine === 'decrescente' ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => setOrdine('decrescente')}
        >
          Decrescente
        </button>
      </div>

      <div className="row g-4">
        {libriOrdinati.map((book) => (
          <div key={book.asin} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookList