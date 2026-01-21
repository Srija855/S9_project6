import { Link } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/profile.jpeg";


function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Page</h1>

      <img src={profile} alt="Profile" className="profile-img" />

      <p>Name: Srija</p>
      <p>Email: srija@gmail.com</p>

      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Contact;
