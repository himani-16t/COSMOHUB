import { Link } from "react-router-dom";

function Observations(){

return(

<div className="page">

<h1>🔭 Astronomical Observations</h1>

<img
src="https://images-assets.nasa.gov/image/PIA04252/PIA04252~orig.jpg"
alt="Galaxy"
className="space-img"
/>

<p>
Astronomical observations help scientists understand the
structure of galaxies, black holes, and distant planets.
Using powerful telescopes, researchers explore the universe
and discover new cosmic phenomena.
</p>

<table>

<thead>

<tr>
<th>Object</th>
<th>Type</th>
<th>Year</th>
</tr>

</thead>

<tbody>

<tr>
<td>Proxima Centauri b</td>
<td>Exoplanet</td>
<td>2016</td>
</tr>

<tr>
<td>M87 Black Hole</td>
<td>Black Hole</td>
<td>2019</td>
</tr>

<tr>
<td>Kepler-452b</td>
<td>Earth-like Planet</td>
<td>2015</td>
</tr>

</tbody>

</table>

<br/>

<Link to="/dashboard.js">
<button>Back to Dashboard</button>
</Link>

</div>

)

}

export default Observations;