import { useState } from "react";
import InputField from "../components/InputField";
import "../App.css";

export default function FormPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    agree: false,
    gender: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Form submit
  const submitForm = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 3000); // Success message remove after 3 sec
  };

  return (
    <div className="form-box">
      <h1>Reusable Form</h1>

      {submitted && (
        <div className="success-box">
          ✅ Form Submitted Successfully!
        </div>
      )}

      <form onSubmit={submitForm} style={{ display: "flex", flexDirection: "column" }}>

        <InputField
          label="Full Name"
          name="name"
          value={form.name}
          placeholder="Enter your name"
          onChange={handleChange}
        />

        <InputField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          placeholder="Enter your email"
          onChange={handleChange}
        />

        <InputField
          label="Message"
          type="textarea"
          name="message"
          value={form.message}
          placeholder="Write something..."
          onChange={handleChange}
        />

        <InputField
          label="Agree to Terms & Conditions"
          type="checkbox"
          name="agree"
          value={form.agree}
          onChange={handleChange}
        />

        <InputField
          label="Gender"
          type="radio"
          name="gender"
          value={form.gender}
          options={["Male", "Female", "Other"]}
          onChange={handleChange}
        />

        <button className="btn">Submit</button>
      </form>
    </div>
  );
}
