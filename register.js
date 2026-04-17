import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register(){

const navigate = useNavigate();

const [name,setName] = useState("");
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleRegister=(e)=>{

e.preventDefault();

alert("Registration Successful");

navigate("/");

}

return(

<div className="login-container">

<h1>🧑‍🚀 Register</h1>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Full Name"
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit">Register</button>

</form>

<p>
Already have account?
<Link to="/login.js"> Login</Link>
</p>

</div>

)

}

export default Register;