import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../api/adminApi";

function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("adminToken")) {
      navigate("/admin-upload", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setErrorMsg("");
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await adminApi.post("/api/admin/login", {
        email: formData.email.trim(),
        password: formData.password,
      });

      const token = res.data?.token;
      if (!token) {
        setErrorMsg("Login succeeded, but no token was returned by the server.");
        return;
      }

      localStorage.setItem("adminToken", token);
      navigate("/admin-upload", { replace: true });
    } catch (error) {
      const status = error.response?.status;
      if (status === 400 || status === 401) {
        setErrorMsg(error.response?.data?.message || "Invalid email or password.");
      } else if (error.request) {
        setErrorMsg("Cannot reach the server. Check your connection or CORS settings.");
      } else {
        setErrorMsg("Something went wrong while logging in.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-32 min-h-screen">
      <section className="max-w-md mx-auto px-6">
        <div className="glass-card rounded-[2rem] p-8">
          <h1 className="text-4xl font-display text-gold mb-6">Admin Login</h1>

          <form onSubmit={handleLogin} className="grid gap-5">
            {errorMsg && (
              <p className="text-sm text-red-400 bg-red-950/40 border border-red-500/30 rounded-xl px-4 py-3">
                {errorMsg}
              </p>
            )}

            <input
              type="email"
              name="email"
              placeholder="Admin Email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Admin Password"
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              className="bg-black/40 border border-gold/20 rounded-2xl px-5 py-4 outline-none"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-gold text-black py-4 rounded-2xl font-bold hover:bg-cream transition disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default AdminLogin;