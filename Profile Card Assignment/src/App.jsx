// import React from "react";
import ProfileCard from "./components/profile.jsx";

function App() {
  return (
    <div>
      <ProfileCard
        name="Ahmed Raza"
        role="Frontend Developer"
        location="Karachi, Pakistan"
        about="A frontend developer passionate about building responsive and user-friendly web applications."
        email="ahmed.raza@gmail.com"
        phone="+92 300 123 4567"
        image="https://static.vecteezy.com/system/resources/previews/048/216/761/non_2x/modern-male-avatar-with-black-hair-and-hoodie-illustration-free-png.png"
        facebook="https://www.facebook.com/ahmedraza"
        twitter="https://twitter.com/ahmedraza"
        instagram="https://www.instagram.com/ahmedraza"
        linkedin="https://www.linkedin.com/in/ahmedraza"
      />
    </div>
  );
}

export default App;
