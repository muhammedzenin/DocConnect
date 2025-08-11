import React from 'react';
import { Link } from 'react-router-dom';

function Index() {
    return (
        <div>
            <h2>DocConnect - Healthcare Portal</h2>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

                    body {
                        font-family: 'Poppins', sans-serif;
                        background-color: #f8fafc;
                        margin: 0;
                        padding: 0;
                        min-height: 100vh;
                        color: #334155;
                    }

                    .container {
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 2rem;
                    }

                    header {
                        text-align: center;
                        margin-bottom: 3rem;
                    }

                    h1 {
                        font-size: 2.5rem;
                        font-weight: 600;
                        margin-bottom: 1rem;
                        background: linear-gradient(90deg, #3b82f6 0%, #6366f1 100%);
                        -webkit-background-clip: text;
                        background-clip: text;
                        -webkit-text-fill-color: transparent;
                    }

                    .tagline {
                        font-size: 1.1rem;
                        color: #64748b;
                        margin-bottom: 2rem;
                    }

                    .card-container {
                        display: flex;
                        gap: 2rem;
                        flex-wrap: wrap;
                        justify-content: center;
                    }

                    .card {
                        background: white;
                        border-radius: 12px;
                        padding: 2rem;
                        width: 300px;
                        text-align: center;
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                        transition: transform 0.2s ease;
                    }

                    .card:hover {
                        transform: translateY(-5px);
                    }

                    .card h2 {
                        font-size: 1.5rem;
                        margin-bottom: 1rem;
                    }

                    .card p {
                        color: #64748b;
                        margin-bottom: 1.5rem;
                    }

                    .btn {
                        display: inline-block;
                        padding: 0.75rem 1.5rem;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: 500;
                        transition: background-color 0.2s ease;
                    }

                    .btn-primary {
                        background: #3b82f6;
                        color: white;
                    }

                    .btn-primary:hover {
                        background: #2563eb;
                    }

                    footer {
                        text-align: center;
                        margin-top: 3rem;
                        color: #94a3b8;
                        font-size: 0.875rem;
                    }

                    @media (max-width: 600px) {
                        .card-container {
                            flex-direction: column;
                            align-items: center;
                        }

                        .card {
                            width: 100%;
                        }
                    }
                `}
            </style>
            <div className="container">

                <h1>DocConnect</h1>
                <p className="tagline">Your trusted healthcare connection platform</p>


                <div className="card-container">
                    <div className="card">
                        <h2>I'm a Patient</h2>
                        <p>Find doctors, book appointments, and manage your healthcare needs.</p>
                        <Link to={"/loginpt"} className="btn btn-primary">Continue as Patient</Link>
                    </div>

                    <div className="card">
                        <h2>I'm a Doctor</h2>
                        <p>Manage appointments, view patient records, and provide care.</p>
                        <Link to={"/logindr"} className="btn btn-primary">Continue as Doctor</Link>
                    </div>
                </div>


            </div>
        </div>
    );
}

export default Index;
