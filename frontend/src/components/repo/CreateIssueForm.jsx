import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./CreateIssueForm.css";

const CreateIssueForm = ({ onIssueCreated }) => {
  const { id } = useParams(); // repo id
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `http://localhost:3002/issue/create/${id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create issue");
      }

      const data = await response.json();
      setSuccess("Issue created successfully!");
      setTitle("");
      setDescription("");

      // tell parent to refresh issues
      if (onIssueCreated) {
        onIssueCreated();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-issue-container">
      <h2>Create New Issue</h2>
      <form onSubmit={handleSubmit} className="create-issue-form">
        <input
          type="text"
          placeholder="Issue title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Issue description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Issue"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </section>
  );
};

export default CreateIssueForm;
