import React from 'react';

function Patientacc() {
    return (

        <div style={{ backgroundColor: "pink", padding: "10px" }}>
            <h1 className="text-5xl font-bold text-center">Sign up</h1>
            <p className="py-6 text-center">Please fill out the forms.</p>
            <form>
                <div style={{ backgroundColor: "pink", margin: "5px" }}>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Name </label>
                        <input type="text" className="form-control" id="name   " placeholder="Your Name" />
                    </div>
                </div>


                <div style={{ backgroundColor: "pink", margin: "5px" }}>
                    <div className="mb-3" >
                        <label htmlFor="cell" className="form-label">Cell  </label>
                        <input type="number" className="form-control" id="cell   " placeholder="Cell" />

                    </div></div>

                <div style={{ backgroundColor: "pink", margin: "5px" }}>
                    <div className="mb-3">
                        <label htmlFor="age" className="form-label">Age    </label>
                        <input type="number" className="form-control" id="age   " placeholder="Your Age" />

                    </div></div>

                <div style={{ backgroundColor: "pink", margin: "5px" }}>
                    <div className="mb-3">
                        <label htmlFor="MedicalHistory" className="form-label">Medical History  </label>
                        <textarea className="form-control" id="MedicalHistory" rows="10" placeholder="Medical History"></textarea>
                    </div></div>
                <div className="text-center">
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>
            </form>
        </div>
    );
}

export default Patientacc;
