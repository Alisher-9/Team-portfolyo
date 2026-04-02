import "./login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = ({ setIsAuth }) => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
			setIsAuth(true);
      navigate("/admin/dashboard");
    } else {
      alert("Login yoki parol noto'g'ri");
    }
  };

	return (
		<>
			<div className="login">
				<div className="login_card">
					<h1 className="login_logo">P</h1>
					<h2 className="login_title">Welcome Back</h2>
					<p className="login_text">Sign in to your account to continue</p>

					<form action="" className="login_form" onSubmit={handleSubmit}>
						{/* Username */}
						<label htmlFor="name" className="login_label">Username</label>
						<input type="text" id="name" className="login_inp" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)}/>

						{/* Password */}
						<label htmlFor="password" className="login_label">Password</label>
						<input type="password" id="password" className="login_inp" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>

						<div className="login_links">
							{/* Remember me */}
							<a href="#" className="login_rebember">
								<input type="checkbox" id="remember"/>
								<label htmlFor="remember">Remember me</label>
							</a>

							{/* Forgot password */}
							<a href="#" className="login_forgat">Forgot password?</a>
						</div>

						<button className="login_btn">Sign In</button>
					</form>

          <div className="login_demo">
            <p className="demo_text">
              <span>Demo credentials: </span>
              <span><b>admin / admin</b></span>
            </p>
          </div>
				</div>
			</div>
		</>
	);
};

export default Login;
