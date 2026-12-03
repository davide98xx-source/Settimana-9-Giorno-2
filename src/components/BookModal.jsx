import { useState, useEffect } from "react";

const ENDPOINT = "https://striveschool-api.herokuapp.com/api/comments/";
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YjExMjkyYWVlNWEwMTAwMTU0NTcxMTMiLCJpYXQiOjE3OTYyODY3NjIsImV4cCI6MTc5NzQ5NjM2Mn0.UqjfK86UOk0LsGWjPmpSbb-yh7cI9IRDdkht8sMnGNo";

const HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${TOKEN}`,
};

function BookModal({ book, onClose }) {
  const [commenti, setCommenti] = useState([]);
  const [testo, setTesto] = useState("");
  const [voto, setVoto] = useState("1");
  const [inviata, setInviata] = useState(false);
  const [errore, setErrore] = useState("");

  useEffect(() => {
    const caricaCommenti = async () => {
      try {
        const res = await fetch(ENDPOINT + book.asin, { headers: HEADERS });
        if (!res.ok) throw new Error();
        setCommenti(await res.json());
      } catch {
        setErrore("Impossibile caricare le recensioni");
      }
    };
    caricaCommenti();
  }, [book.asin]);

  const invia = async () => {
    if (!testo.trim()) return;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({
          comment: testo,
          rate: voto,
          elementId: book.asin,
        }),
      });
      if (!res.ok) throw new Error();
      const nuovo = await res.json();
      setCommenti([...commenti, nuovo]);
      setTesto("");
      setVoto("1");
      setInviata(true);
      setErrore("");
    } catch {
      setErrore("Invio non riuscito");
    }
  };

  const elimina = async (id) => {
    try {
      const res = await fetch(ENDPOINT + id, {
        method: "DELETE",
        headers: HEADERS,
      });
      if (!res.ok) throw new Error();
      setCommenti(commenti.filter((c) => c._id !== id));
    } catch {
      setErrore("Eliminazione non riuscita");
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="rounded p-4"
        style={{
          width: "550px",
          maxWidth: "92%",
          maxHeight: "90vh",
          overflowY: "auto",
          backgroundImage: `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url(${book.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-start">
          <p className="fw-bold fs-5">Recensioni • {book.title}</p>
          <button className="btn-close" onClick={onClose}></button>
        </div>

        <p className="mb-1">Recensione</p>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Recensione"
          value={testo}
          onChange={(e) => {
            setTesto(e.target.value);
            setInviata(false);
          }}
        />

        <p className="mb-1">Valutazione</p>
        <select
          className="form-select w-auto mb-3"
          value={voto}
          onChange={(e) => setVoto(e.target.value)}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <button className="btn btn-primary mb-3" onClick={invia}>
          Invia
        </button>

        {inviata && (
          <p className="p-2 rounded" style={{ backgroundColor: "#B5C2A5" }}>
            Recensione Inviata
          </p>
        )}
        {errore && <p className="text-danger">{errore}</p>}

        <p className="fw-bold mb-2">Recensioni</p>
        {commenti.length === 0 && <p>Nessuna recensione</p>}
        {commenti.map((c) => (
          <div key={c._id} className="d-flex align-items-center gap-2 mb-2">
            <span
              className="px-2 py-1 rounded fw-bold"
              style={{ backgroundColor: "gold" }}
            >
              {c.rate}
            </span>
            <input
              type="text"
              className="form-control"
              value={c.comment}
              readOnly
            />
            <button
              className="btn btn-sm text-white"
              style={{ backgroundColor: "red", borderRadius: "20px" }}
              onClick={() => elimina(c._id)}
            >
              Elimina
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookModal;