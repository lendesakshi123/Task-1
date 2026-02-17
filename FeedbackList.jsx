import "./FeedbackList.css";

function FeedbackList({ feedbacks }) {
  return (
    <div className="table-container">
      <h2>Admin Feedback List</h2>

      {feedbacks.length === 0 ? (
        <p>No feedback available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Rating</th>
              <th>Message</th>
              <th>Date/Time</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((fb, index) => (
              <tr key={index}>
                <td>{fb.name}</td>
                <td>{fb.email}</td>
                <td>{fb.rating}</td>
                <td>{fb.message}</td>
                <td>{fb.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FeedbackList;
