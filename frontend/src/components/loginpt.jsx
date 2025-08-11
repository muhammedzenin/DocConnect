import React from 'react';
import { Link } from 'react-router-dom';

function Loginpt() {
    const handleSubmit = (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Handle login logic here
        console.log('Username:', username);
        console.log('Password:', password);
    };

    return (
        <div style={{ backgroundColor: "pink", padding: "30px" }}>
            <div className="login-box">
                <h2>Sign In</h2>
                <form id="loginForm" onSubmit={handleSubmit}>
                    <div>
                        <input type="text" id="username" placeholder="Enter username" required />
                    </div>

                    <div>
                        <input type="password" id="password" placeholder="Enter password" required /></div>
                    <div> <button type="submit">Login</button></div>
                    <Link to={"/patientacc"} className="btn btn-primary">Dont have an account? sign-up</Link>

                </form>
            </div>
        </div>
    );
}

export default Loginpt;
