import landing from "../asset/landing.jpg";
import "../Styles/Home.css";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div>
      <img src={landing} alt="Landing" className="landing-image" />
      <section>
        <h1>Welcome to Quickrent</h1>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
        />
        <input
          type="password"
          name="password"
          id="password"
          placeholder="password"
        />
        <button type="submit">Login</button>
        <p>
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
        <div>
          <button type="button">Continue with phone</button>
          <button type="button">Continue with Google</button>
        </div>
      </section>
    </div>
  );
}
