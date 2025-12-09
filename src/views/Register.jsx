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
    <form
      className="bg-white shadow-md rounded-2xl p-6 mx-auto mt-10 w-full max-w-sm"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Registrati</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Nome</label>
        <input
          type="text"
          id="name"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          id="e-mail"
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Registrati
      </button>
    </form>
  );

}