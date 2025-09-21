import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./RepoIssues.css";


const RepoIssues = () => {
  const { id } = useParams(); // repo id from URL
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchIssues = async () => {
    try {
      const response = await fetch(`http://localhost:3002/repo/${id}/issues`);
      if (!response.ok) {
        throw new Error("Failed to fetch issues");
      }
      const data = await response.json();
      setIssues(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [id]);

  if (loading) return <p>Loading issues...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (issues.length === 0) return <p>No issues found for this repository.</p>;

  return (
    <section className="issues-container">
      <h2 className="issues-title">Issues</h2>
      <ul className="issues-list">
        {issues.map((issue) => (
          <li key={issue._id} className="issue-card">
            <h3 className="issue-title">{issue.title}</h3>
            <p className="issue-description">{issue.description}</p>
            <p className="issue-status">
              <strong>Status:</strong> {issue.status || "Open"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RepoIssues;
