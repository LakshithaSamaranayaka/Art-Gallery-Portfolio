import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../api/adminApi";

const INITIAL_FORM = {
  title: "",
  category: "Portrait",
  imageUrl: "",
  description: "",
  year: "2026",
  medium: "Pencil Drawing",
};

function AdminUpload() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login", { replace: true });
  };

  const handleChange = (e) => {
    setStatus({ type: "", message: "" });
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!localStorage.getItem("adminToken")) {
      navigate("/admin-login", { replace: true });
      return;
    }

    const title = formData.title.trim();
    const category = formData.category.trim();
    const imageUrl = formData.imageUrl.trim();

    if (!title || !category || !imageUrl) {
      setStatus({
        type: "error",
        message: "Please provide Title, Category, and Image URL before uploading.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await adminApi.post("/api/artworks", {
        title,
        category,
        imageUrl,
        description: formData.description.trim(),
        medium: formData.medium.trim() || "Pencil Drawing",
        year: Number(formData.year) || new Date().getFullYear(),
      });

      setStatus({ type: "success", message: "Artwork uploaded successfully." });
      setFormData(INITIAL_FORM);
    } catch (error) {
      const statusCode = error.response?.status;
      if (statusCode === 401 || statusCode === 403) {
        return;
      }

      const resp = error.response?.data;
      const details = resp?.errors
        ? Object.values(resp.errors).map((err) => err.message).join("; ")
        : "";
      const message = resp?.message || error.message || "Failed to upload artwork.";

      setStatus({
        type: "error",
        message: details ? `${message}: ${details}` : message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="pt-32 min-h-screen">
      <section className="max-w-3xl mx-auto px-6">
        <button
          type="button"
          onClick={handleLogout}
          className="mb-6 border border-gold text-gold px-5 py-2 rounded-full hover:bg-gold hover:text-black transition"
        >
          Logout
        </button>

        <div className="glass-card rounded-[3rem] p-10">
          <h1 className="text-4xl font-display text-gold">Upload Artwork</h1>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            {status.message && (
              <p
                className={`text-sm rounded-xl px-4 py-3 border ${
                  status.type === "success"
                    ? "text-emerald-300 bg-emerald-950/40 border-emerald-500/30"
                    : "text-red-400 bg-red-950/40 border-red-500/30"
                }`}
              >
                {status.message}
              </p>
            )}

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Artwork Title"
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
            >
              <option value="Portrait">Portrait</option>
              <option value="Movie Art">Movie Art</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Custom">Custom</option>
            </select>

            <input
              name="medium"
              value={formData.medium}
              onChange={handleChange}
              placeholder="Medium (e.g. Pencil Drawing)"
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              name="imageUrl"
              type="url"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Image URL"
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
              required
            />

            {formData.imageUrl.trim() && (
              <div className="overflow-hidden rounded-2xl border border-gold/20 bg-black/40 p-3">
                <img
                  src={formData.imageUrl.trim()}
                  alt="Artwork preview"
                  className="max-h-64 w-full object-contain rounded-xl"
                />
              </div>
            )}

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              rows="5"
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
            />

            <input
              name="year"
              type="number"
              value={formData.year}
              onChange={handleChange}
              placeholder="Year"
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
            />

            <button
              type="submit"
              disabled={submitting}
              className="bg-gold text-black py-4 rounded-2xl font-bold hover:bg-cream transition disabled:opacity-60"
            >
              {submitting ? "Uploading..." : "Upload Artwork"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default AdminUpload;