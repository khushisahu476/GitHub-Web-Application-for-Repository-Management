import React, { useState } from "react";
import "./CreateRepo.css";
import Navbar from "../user/Navbar";

const CreateRepository = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    visibility: true, // default: public
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    // handle boolean for visibility
    if (name === "visibility") {
      newValue = value === "true"; // "true" -> true, "false" -> false
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const owner = localStorage.getItem("userId"); // attach logged-in user

      // split content by new line -> array of strings
      const contentArray = formData.content
        ? formData.content.split("\n").map((line) => line.trim()).filter(Boolean)
        : [];

      const response = await fetch("http://localhost:3002/repo/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          visibility: formData.visibility,
          content: contentArray,
          owner,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Repository created successfully!");
        setFormData({
          name: "",
          description: "",
          visibility: true,
          content: "",
        });
      } else {
        setMessage(`❌ ${data.error || "Failed to create repository"}`);
      }
    } catch (err) {
      console.error("Error creating repository:", err);
      setMessage("⚠️ Server error while creating repository.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <section id="create-repo">
        <h2>Create New Repository</h2>
        <form onSubmit={handleSubmit}>
          <label>Repository Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            required
            onChange={handleChange}
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <label>Visibility</label>
          <select
            name="visibility"
            value={formData.visibility}
            onChange={handleChange}
          >
            <option value="true">Public</option>
            <option value="false">Private</option>
          </select>

          <label>Initial Content (one per line)</label>
          <textarea
            name="content"
            value={formData.content}
            placeholder="file1.js\nREADME.md\nindex.html"
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Repository"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </section>
    </>
  );
};

export default CreateRepository;
