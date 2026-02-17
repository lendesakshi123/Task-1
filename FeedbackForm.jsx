import { useState } from "react";
import "./FeedbackForm.css";

function FeedbackForm({ feedbacks, setFeedbacks }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState("1");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFeedback = {
      name,
      email,
      message,
      rating,
      date: new Date().toLocaleString(),
    };

    setFeedbacks([...feedbacks, newFeedback]);
    setSuccess("Feedback submitted successfully!");

    setName("");
    setEmail("");
    setMessage("");
    setRating("1");
  };

  return (
    <div className="form-container">
      <h2>Feedback Form</h2>

      {success && <p className="success-msg">{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Feedback Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FeedbackForm;
