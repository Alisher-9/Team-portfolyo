import { Routes, Route } from "react-router-dom";
import "./admin.css";

import Aside from "./aside/aside";
import Navbar from "./nav/nav";
import Main from "./main/main";



const Dashboard = () => {
	return (
		<div className="dashboard">

			{/* Doim turadigan qismlar */}
			<Navbar />

			<div className="dashboard_body">
				<Aside />

				{/* Shu joyda sahifalar almashadi */}
				<Routes>
					<Route path="/" element={<Main />} />

					{/* <Route path="users" element={<Users />} /> */}

					{/* <Route path="settings" element={<Settings />} /> */}
				</Routes>
			</div>

		</div>
	);
};

export default Dashboard;
