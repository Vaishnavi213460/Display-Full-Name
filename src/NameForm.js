import React, {useState} from "react";

function NameForm() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [fullName, setFullName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(firstName && lastName){
            setFullName(`${firstName} ${lastName}`)
        }
    }


    return (
        <>
            <div>
                <h3>Full Name Display</h3>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>First Name:</label>
                        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required/>
                    </div>
                    <div>
                        <label>Last Name:</label>
                        <input type="text" value={lastName} onChange={(e)=> setLastName(e.target.value)} required/>
                    </div>
                    <div>
                        <button type="submit">Submit</button>
                    </div>
                    

                </form>
                
                {fullName && (
                        <p>Full Name: {fullName}</p>
                )}
            </div>

        </>
    );
}

export default NameForm;