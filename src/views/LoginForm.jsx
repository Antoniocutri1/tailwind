

export default function LoginForm() {
  return (
    <form className="card p-4 mx-auto mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Accedi</h2>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Accedi
      </button>
    </form>
  );
}
