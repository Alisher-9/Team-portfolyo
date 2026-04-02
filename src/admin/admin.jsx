import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./dashboard/login/login";
import Dashboard from "./dashboard/dashboard";

const Admin = () => {
	const [isAuth, setIsAuth] = useState(false);

	return (
		<Routes>
			{/* Login sahifa */}
			<Route path="/" element={<Login setIsAuth={setIsAuth} />} />

			{/* Dashboard */}
			{isAuth && <Route path="/dashboard/*" element={<Dashboard />} />}
		</Routes>
	);
};

export default Admin;
