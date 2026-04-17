
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function Projects(){

const [data,setData] = useState([]);
const token = localStorage.getItem("token");

// LOAD DATA FROM BACKEND
useEffect(()=>{

axios.get("http://localhost:5000/api/projects",{
headers:{ Authorization: token }
})
.then(res=>setData(res.data))
.catch(()=>alert("Unauthorized"));

},[]);

return(

<div className="page">

<h1>🚀 Space Missions</h1>

<img
src="https://images-assets.nasa.gov/image/PIA12235/PIA12235~orig.jpg"
className="space-img"
alt="space"
/>

<p>
Space missions help scientists explore planets,
asteroids and deep space to understand the universe.
</p>

<table>

<thead>
<tr>
<th>Name</th>
<th>Description</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{data.map((p)=>(
<tr key={p._id}>
<td>{p.name}</td>
<td>{p.description}</td>
<td>{p.status}</td>
</tr>
))}

</tbody>

</table>

<br/>

<Link to="/dashboard.js">
<button>Back</button>
</Link>

</div>

)

}

export default Projects;