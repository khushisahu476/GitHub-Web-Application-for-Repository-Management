
export const toggleStarRepo = async (repoId) => {
  const response = await fetch(`/api/repo/${repoId}/star`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // important if using cookies/session
  });

  if (!response.ok) {
    throw new Error("Failed to star/unstar repo");
  }

  return response.json(); // { message, starsCount, isStarred }
};

export const fetchAllRepos = async () => {
  const res = await fetch("/api/repo/all", { credentials: "include" });
  return res.json();
};
