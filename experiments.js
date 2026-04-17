import { Link } from "react-router-dom";

function Experiments(){

return(

<div className="page">

<h1>🧪 Space Experiments</h1>

<p>
Scientific experiments conducted in space help researchers understand
microgravity, biology, physics, and materials science in ways that
cannot be studied on Earth.
</p>

<img
src="https://upload.wikimedia.org/wikipedia/commons/e/e5/STS120LaunchHiRes-edit1.jpg"
alt="Space Mission"
className="space-img"
/>

<h2>Important Space Experiments</h2>

<ul>

<li>Protein Crystal Growth Experiment</li>

<li>Microgravity Combustion Research</li>

<li>Plant Growth in Space</li>

<li>Cold Atom Laboratory</li>

<li>Human Health in Microgravity</li>

</ul>

<br/>

<Link to="/dashboard.js">
<button>Back to Dashboard</button>
</Link>

</div>

)

}

export default Experiments;