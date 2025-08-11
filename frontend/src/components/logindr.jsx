import React from 'react';

function Logindr() {
    const handleSubmit = (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Handle login logic here
        console.log('Username:', username);
        console.log('Password:', password);
    };

    return (
        <div style={{ backgroundColor: "#48748c", padding: "30px" }}>
            <div className="login-box">
                <h2>Sign In</h2>
                <form id="loginForm" onSubmit={handleSubmit}>
                    <div>
                        <input type="text" id="username" placeholder="Enter username" required />
                    </div>

                    <div>
                        <input type="password" id="password" placeholder="Enter password" required /></div>
                    <div> <button type="submit">Login</button></div>
                    <p>Doctors account can only be created by Hospital Admin</p>
                </form>
            </div>
        </div>
    );
}

export default Logindr;
