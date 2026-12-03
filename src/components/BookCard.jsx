function BookCard({ book, onSelect }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={book.img}
        className="card-img-top"
        alt={book.title}
        style={{ height: "350px", objectFit: "cover", cursor: "pointer" }}
        onClick={() => onSelect(book)}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{book.title}</h6>
        <span className="badge text-bg-secondary align-self-start mb-2">
          {book.category}
        </span>
        <p className="card-text fw-bold mt-auto mb-0">€ {book.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default BookCard;