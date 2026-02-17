import { useState } from "react";
import "./App.css";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="app-container">
      <h1>Online Course Feedback System</h1>

      <div className="button-group">
        <button onClick={() => setShowAdmin(false)}>User View</button>
        <button onClick={() => setShowAdmin(true)}>Admin View</button>
      </div>

      {showAdmin ? (
        <FeedbackList feedbacks={feedbacks} />
      ) : (
        <FeedbackForm feedbacks={feedbacks} setFeedbacks={setFeedbacks} />
      )}
    </div>
  );
}

export default App;
