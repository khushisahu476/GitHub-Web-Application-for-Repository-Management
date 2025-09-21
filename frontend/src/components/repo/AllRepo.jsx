import React, { useEffect, useState } from "react";
import "./AllRepo.css";
import { useNavigate } from "react-router-dom";

const AllRepositories = () => {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const response = await fetch("http://localhost:3002/repo/all");
        if (!response.ok) {
          throw new Error("Failed to fetch repositories");
        }
        const data = await response.json();
        setRepositories(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepositories();
  }, []);

  if (loading) return <p>Loading repositories...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <section className="all-repo-container">
      <h2 className="all-repo-h2">All Repositories</h2>
      {repositories.length === 0 ? (
        <p>No repositories found.</p>
      ) : (
        <div className="repo-list">
          {repositories.map((repo) => (
            <div
              className="repo-card"
              key={repo._id}
              onClick={() => navigate(`/repo/${repo._id}`)}
              style={{ cursor: "pointer" }}
            >
              <h3 className="repo-title">{repo.name}</h3>
              {repo.description && (
                <p className="repo-description">{repo.description}</p>
              )}
              <div className="repo-meta">
                <p><strong>Owner:</strong> {repo.owner?.username || repo.owner}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AllRepositories;
