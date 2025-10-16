import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase.js";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

   
      await setDoc(doc(db, "users", user.uid), {
        firstName,
        lastName,
        email,
        password  
      });

      alert("Registration successful!");
      navigate("/login"); 
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
      <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", width: "350px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
        <input type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required style={{ marginBottom: "15px", padding: "10px", 
          borderRadius: "5px", border: "1px solid #aaa" }} />
        <input type="text" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required style={{ marginBottom: "15px", padding: "10px", 
          borderRadius: "5px", border: "1px solid #aaa" }} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ marginBottom: "15px", padding: "10px", 
          borderRadius: "5px", border: "1px solid #aaa" }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ marginBottom: "15px", padding: "10px", 
          borderRadius: "5px", border: "1px solid #aaa" }} />
        <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required style={{ marginBottom: "15px", 
          padding: "10px", borderRadius: "5px", border: "1px solid #aaa" }} />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#333", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;
