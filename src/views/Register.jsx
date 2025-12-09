import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router";

export default function RegisterForm() {

  const {register} = useContext(UserContext);
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();

  const navigate = useNavigate()

  const handleChange = (e)=>{
    if (e.target.id == "name") {
      setUsername(e.target.value)
    } else {
      setEmail(e.target.value)
    }
  }

  const handleSubmit= (e) => {
    e.preventDefault()
    if(username , email){
      register({name: username, email: email}) 
    }
    navigate('/')
  }

  return (
    <form className="card p-4 mx-auto mt-5" style={{ maxWidth: "400px" }} onSubmit={handleSubmit}>
      <h2 className="mb-4">Registrati</h2>

      <div className="mb-3">
        <label className="form-label">Nome</label>
        <input type="text" className="form-control" id="name" onChange={handleChange}/>
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" id="e-mail" onChange={handleChange} />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        Registrati
      </button>
    </form>
  );
}