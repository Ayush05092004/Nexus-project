import React, { useState } from "react";
import "../App.css";

const FeedbackForm = ({ onClose }) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      alert("Thanks for your feedback! (Simulated submission)");
      setSubmitted(false);
      setName("");
      setMsg("");
      setRating(5);
      onClose && onClose();
    }, 800);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h4>Leave Feedback</h4>
        <form onSubmit={submit} className="feedback-form">
          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Rating
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} ★
                </option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Tell us what you loved (or didn't)"
              required
            ></textarea>
          </label>

          <button className="btn submit" type="submit" disabled={submitted}>
            {submitted ? "Sending..." : "Send Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;