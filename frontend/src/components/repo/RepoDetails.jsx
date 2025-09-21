import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./RepoDetails.css";
import RepoIssues from './RepoIssues';
import CreateIssueForm from "./CreateIssueForm";

const RepoDetails = () => {
  const { id } = useParams();
  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshIssues, setRefreshIssues] = useState(false);

  useEffect(() => {
    const fetchRepo = async () => {
      try {
        const response = await fetch(`http://localhost:3002/repo/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch repository details");
        }
        const data = await response.json();
        setRepo(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRepo();
  }, [id]);

  if (loading) return <p>Loading repository details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!repo) return <p>No repository found.</p>;

  return (
    <section className="repo-page">
      {/* Header like GitHub */}
      <header className="repo-header">
        <h1 className="repo-title">{repo.owner?.username} / {repo.name}</h1>
        <p className="repo-description">
          {repo.description || "No description provided."}
        </p>
      </header>

      {/* Repo Metadata */}
      <div className="repo-meta">
        <span><strong>Owner:</strong> {repo.owner?.username}</span>
        <span><strong>Email:</strong> {repo.owner?.email}</span>
        <span><strong>Issues:</strong> {repo.issues?.length || 0}</span>
        <span><strong>Created:</strong> {new Date(repo.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="repo-content">
        {/* Left column: Issues */}
        <div className="issues-section">
          <h2>Issues</h2>
          <RepoIssues key={refreshIssues} />
        </div>

        {/* Right column: Create issue form */}
        <div className="create-issue-section">
          <CreateIssueForm onIssueCreated={() => setRefreshIssues(!refreshIssues)} />
        </div>
      </div>
    </section>
  );
};

export default RepoDetails;
