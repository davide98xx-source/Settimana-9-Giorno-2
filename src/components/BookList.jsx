import { useState } from "react";
import books from "../data/Book.json";
import BookCard from "./BookCard";
import BookModal from "./BookModal";

function BookList() {
  const [ordine, setOrdine] = useState("alfabetico");
  const [ricerca, setRicerca] = useState("");
  const [fascia, setFascia] = useState("tutti");
  const [libroSelezionato, setLibroSelezionato] = useState(null);

  const libriFiltrati = books
    .filter((book) => book.title.toLowerCase().includes(ricerca.toLowerCase()))
    .filter((book) => {
      if (fascia === "10") return book.price <= 10;
      if (fascia === "20") return book.price <= 20;
      if (fascia === "40") return book.price <= 40;
      if (fascia === "oltre40") return book.price > 40;
      return true;
    });

  const libriOrdinati = [...libriFiltrati].sort((a, b) => {
    if (ordine === "alfabetico") return a.title.localeCompare(b.title);
    if (ordine === "crescente") return a.price - b.price;
    if (ordine === "decrescente") return b.price - a.price;
    return 0;
  });

  return (
    <div className="container py-4">
      <table className="w-100 mb-4">
        <tbody>
          <tr>
            <th className="text-start">Cerca un libro</th>
            <th className="text-end">Prezzo Massimo</th>
          </tr>
          <tr>
            <th className="text-start">
              <input
                type="text"
                className="form-control w-auto"
                placeholder="Titolo..."
                value={ricerca}
                onChange={(e) => setRicerca(e.target.value)}
              />
            </th>
            <th className="text-end">
              <select
                className="form-select w-auto d-inline-block"
                value={fascia}
                onChange={(e) => setFascia(e.target.value)}
              >
                <option value="tutti">Tutti</option>
                <option value="10">10 € o meno</option>
                <option value="20">20 € o meno</option>
                <option value="40">40 € o meno</option>
                <option value="oltre40">Oltre i 40€</option>
              </select>
            </th>
          </tr>
        </tbody>
      </table>

      <div className="d-flex justify-content-start gap-2 mb-4">
        <button
          className={`btn ${ordine === "alfabetico" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setOrdine("alfabetico")}
        >
          Alfabetico
        </button>
        <button
          className={`btn ${ordine === "crescente" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setOrdine("crescente")}
        >
          Crescente
        </button>
        <button
          className={`btn ${ordine === "decrescente" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setOrdine("decrescente")}
        >
          Decrescente
        </button>
      </div>

      <p>{libriFiltrati.length} libri trovati</p>

      <div className="row g-4">
        {libriOrdinati.map((book) => (
          <div key={book.asin} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <BookCard book={book} onSelect={setLibroSelezionato} />
          </div>
        ))}
      </div>

      {libroSelezionato && (
        <BookModal book={libroSelezionato} onClose={() => setLibroSelezionato(null)} />
      )}
    </div>
  );
}

export default BookList;