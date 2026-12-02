function Header() {
  const linkStyle = { cursor: 'pointer' }

  return (
    <header className="bg-black text-white d-flex align-items-center py-3">
      <h2 className="mb-0" style={{ marginLeft: '20px' }}>
        EpiBooks
      </h2>
      <div className="d-flex gap-4 mb-0 ms-5">
        <p className="mb-0" style={linkStyle}>Home</p>
        <p className="mb-0" style={linkStyle}>About</p>
        <p className="mb-0" style={linkStyle}>Browse</p>
      </div>
    </header>
  )
}

export default Header