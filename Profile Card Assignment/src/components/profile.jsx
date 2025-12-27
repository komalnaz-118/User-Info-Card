// import React from "react";
import "../style/style.css";

const ProfileCard = (props) => {
  return (
    <div className="card">
      <div className="card-header">
        <img src={props.image} alt={props.name} className="avatar" />
      </div>

      <div className="card-body">
        <h2>{props.name}</h2>
        <p className="role">{props.role}</p>
        <p className="location">{props.location}</p>

        <p className="about">{props.about}</p>

        <div className="contact">
          <p>📧 {props.email}</p>
          <p>📞 {props.phone}</p>
        </div>

        <div className="social-icons">
          {props.facebook && (
            <a href={props.facebook} target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                alt="Facebook"
              />
            </a>
          )}
          {props.twitter && (
            <a href={props.twitter} target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                alt="Twitter"
              />
            </a>
          )}
          {props.instagram && (
            <a href={props.instagram} target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                alt="Instagram"
              />
            </a>
          )}
          {props.linkedin && (
            <a href={props.linkedin} target="_blank" rel="noopener noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                alt="LinkedIn"
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;