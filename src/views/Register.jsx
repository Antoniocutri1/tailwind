export default function RegisterForm() {
  return (
    <form className="card p-4 mx-auto mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Registrati</h2>

      <div className="mb-3">
        <label className="form-label">Nome</label>
        <input type="text" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Conferma Password</label>
        <input type="password" className="form-control" />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Registrati
      </button>
    </form>
  );
}