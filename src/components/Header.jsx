import React from "react";

const HomeBox = () => {
  return (
    <div style={{
      margin: "50px auto",
      padding: "40px",
      maxWidth: "600px",
      backgroundColor: "#f0f0f0",
      borderRadius: "15px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      textAlign: "center"
    }}>
      <h1>Welcome to Our Site!</h1>
      <p>This is a passage describing the purpose of the site. You can write any content here to introduce the users to your platform.</p>
    </div>
  );
};

export default HomeBox;
