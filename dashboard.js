import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

axios.defaults.baseURL = "http://localhost:5000";

function Dashboard() {

const [space, setSpace] = useState(null);
const [error, setError] = useState(false);

useEffect(() => {

axios
.get("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY")
.then((res) => {
setSpace(res.data);
})
.catch(() => {
setError(true);
});

}, []);

return (

<div className="dashboard">

<h1>🚀 CosmoHub Dashboard</h1>

<p className="subtitle">
Explore space missions, satellites, experiments and astronomical discoveries.
</p>

{/* NASA Image */}

<div className="apod">

{error ? (

<>
<h2>Milky Way Galaxy</h2>

<img
src="https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg"
alt="Galaxy"
className="dashboard-img"
/>

<p className="apod-text">
Live NASA data unavailable. Showing sample space image.
</p>

</>

) : space && (

<>
<h2>{space.title}</h2>

<img
src={space.url}
alt="NASA Space"
className="dashboard-img"
/>

<p className="apod-text">
{space.explanation}
</p>

</>

)}

</div>

{/* Dashboard Cards */}

<div className="dashboard-cards">

<Link to="/projects.js" className="dash-card">

<img
src="https://images-assets.nasa.gov/image/PIA12235/PIA12235~orig.jpg"
alt="Projects"
/>

<h3>🚀 Projects</h3>

<p>Explore major space missions and research programs.</p>

</Link>

<Link to="/satellites.js" className="dash-card">

<img
src="https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000035/GSFC_20171208_Archive_e000035~orig.jpg"
alt="Satellites"
/>

<h3>🛰 Satellites</h3>

<p>View satellites orbiting Earth and deep space.</p>

</Link>

<Link to="/experiments.js" className="dash-card">

<img
src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
alt="Space Experiment"
style={{width:"100%", height:"170px", objectFit:"cover", borderRadius:"10px"}}
/>


<h3>🧪 Experiments</h3>

<p>
Scientific experiments conducted aboard the International Space Station.
</p>

</Link>


<Link to="/observations.js" className="dash-card">


<img
src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
alt="Space Observation"
style={{width:"100%", height:"170px", objectFit:"cover", borderRadius:"10px"}}
/>


<h3>🔭 Observations</h3>

<p>
Astronomical observations captured by powerful space telescopes.
</p>

</Link>

</div>

</div>

);

}

export default Dashboard;