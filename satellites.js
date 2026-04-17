import { Link } from "react-router-dom";

function Satellites(){

return(

<div className="page">

<h1>🛰 Famous Satellites</h1>

<img
src="https://images-assets.nasa.gov/image/PIA17171/PIA17171~orig.jpg"
className="spaceImage"
/>

<p>
Satellites orbit planets and collect important data
about space, weather, communication and navigation.
</p>

<table>

<tr>
<th>Satellite</th>
<th>Type</th>
<th>Launch</th>
</tr>

<tr>
<td>Hubble Telescope</td>
<td>Space Telescope</td>
<td>1990</td>
</tr>

<tr>
<td>James Webb</td>
<td>Infrared Telescope</td>
<td>2021</td>
</tr>

<tr>
<td>GPS III</td>
<td>Navigation</td>
<td>2020</td>
</tr>

</table>

<Link to="/dashboard.js">
<button>Back</button>
</Link>

</div>

)

}

export default Satellites;