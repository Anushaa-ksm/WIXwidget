const BASE_URL = "http://localhost:5000/api";

export const api = {
  async getTodayNotes() {
    const res = await fetch(`${BASE_URL}/notes/today`);
    return res.json();
  },

  async createNote(content) {
    await fetch(`${BASE_URL}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
  }
};
