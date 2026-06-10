import { useState, useCallback } from "react";

const API_KEY = "49u_CrE3F1wj7L4otkocIvS9RSwv6fPN3vja5ajp7LI";
const PER_PAGE = 20;

export default function ImageSearchApp() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [theme, setTheme] = useState("light");
  const [selectedImg, setSelectedImg] = useState(null);

  const isDark = theme === "dark";

  const search = useCallback(async (pageNum = 1) => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&page=${pageNum}&per_page=${PER_PAGE}&client_id=${API_KEY}`
      );
      const data = await res.json();
      setImages(data.results || []);
      setTotalPages(data.total_pages || 0);
      setPage(pageNum);
    } catch {
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") search(1);
  };

  const handleNext = () => {
    if (page < totalPages) search(page + 1);
  };

  const handlePrev = () => {
    if (page > 1) search(page - 1);
  };

  const bg = isDark ? "#0f0f0f" : "#f5f5f0";
  const cardBg = isDark ? "#1a1a1a" : "#ffffff";
  const textPrimary = isDark ? "#f0f0f0" : "#111111";
  const textSecondary = isDark ? "#888" : "#666";
  const inputBg = isDark ? "#1e1e1e" : "#fff";
  const inputBorder = isDark ? "#333" : "#ddd";
  const accent = "#e05d2e";

  return (
    <div style={{
      minHeight: "100vh",
      background: bg,
      color: textPrimary,
      fontFamily: "'Georgia', serif",
      transition: "background 0.3s, color 0.3s",
    }}>
      {/* Header */}
      <header style={{
        padding: "2rem 2rem 1.5rem",
        borderBottom: `1px solid ${isDark ? "#222" : "#e0e0da"}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        maxWidth: 1200,
        margin: "0 auto",
      }}>
        <div>
          <div style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: accent,
            fontFamily: "monospace",
            marginBottom: 4,
          }}>Titans · Sukkur</div>
          <h1 style={{
            margin: 0,
            fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}>Image Gallery</h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: textSecondary }}>
            Powered by Unsplash API
          </p>
        </div>

        {/* Theme Toggle — TASK 4 */}
        <button
          onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
          style={{
            background: isDark ? "#222" : "#eee",
            border: "none",
            borderRadius: 40,
            padding: "8px 18px",
            cursor: "pointer",
            color: textPrimary,
            fontSize: 14,
            fontFamily: "monospace",
            letterSpacing: "0.05em",
            transition: "background 0.2s",
          }}
        >
          {isDark ? "☀ Light" : "☾ Dark"}
        </button>
      </header>

      {/* Search Bar */}
      <div style={{ maxWidth: 700, margin: "2.5rem auto 0", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}  /* TASK 3 */
            placeholder="Search for images... (press Enter)"
            style={{
              flex: 1,
              padding: "14px 18px",
              fontSize: 15,
              borderRadius: 8,
              border: `1.5px solid ${inputBorder}`,
              background: inputBg,
              color: textPrimary,
              outline: "none",
              fontFamily: "inherit",
              transition: "border 0.2s",
            }}
          />
          {/* BONUS: Disable button while loading */}
          <button
            onClick={() => search(1)}
            disabled={loading}
            style={{
              padding: "14px 24px",
              background: loading ? "#aaa" : accent,
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.03em",
              transition: "background 0.2s",
            }}
          >
            {loading ? "..." : "Search"}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main style={{ maxWidth: 1200, margin: "2rem auto", padding: "0 1.5rem" }}>

        {/* TASK 1 — Loading State */}
        {loading && (
          <div style={{
            textAlign: "center",
            padding: "4rem 0",
            color: textSecondary,
          }}>
            <div style={{
              display: "inline-block",
              width: 36,
              height: 36,
              border: `3px solid ${isDark ? "#333" : "#ddd"}`,
              borderTop: `3px solid ${accent}`,
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              marginBottom: 16,
            }} />
            <p style={{ margin: 0, fontSize: 15, fontFamily: "monospace" }}>Loading...</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {/* TASK 2 — No Results Found */}
        {!loading && searched && images.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "4rem 0",
            color: textSecondary,
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 18, fontWeight: 600, color: textPrimary, margin: "0 0 8px" }}>
              No images found
            </p>
            <p style={{ fontSize: 14, margin: 0 }}>
              Try a different search term
            </p>
          </div>
        )}

        {/* Image Grid */}
        {!loading && images.length > 0 && (
          <>
            {/* BONUS: Page number */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
            }}>
              <p style={{ margin: 0, fontSize: 13, color: textSecondary }}>
                Showing page <strong>{page}</strong> of <strong>{totalPages}</strong>
              </p>
              <p style={{ margin: 0, fontSize: 13, color: textSecondary }}>
                {images.length} images
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 16,
            }}>
              {images.map(img => (
                <div
                  key={img.id}
                  onClick={() => setSelectedImg(img)}
                  style={{
                    background: cardBg,
                    borderRadius: 10,
                    overflow: "hidden",
                    cursor: "pointer",
                    border: `1px solid ${isDark ? "#252525" : "#e8e8e2"}`,
                    transition: "transform 0.15s, box-shadow 0.15s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = `0 12px 32px ${isDark ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.12)"}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <img
                    src={img.urls.small}
                    alt={img.alt_description || img.description || "Unsplash image"}
                    style={{ width: "100%", height: 200, objectFit: "cover", display: "block" }}
                    loading="lazy"
                  />
                  <div style={{ padding: "10px 12px" }}>
                    <p style={{
                      margin: 0,
                      fontSize: 12,
                      color: textSecondary,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      📷 {img.user?.name || "Unknown"}
                    </p>
                    <p style={{
                      margin: "4px 0 0",
                      fontSize: 11,
                      color: textSecondary,
                      fontFamily: "monospace",
                    }}>
                      ♥ {img.likes?.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* TASK 5 — Pagination */}
            <div style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 16,
              marginTop: 40,
              paddingBottom: 40,
            }}>
              <button
                onClick={handlePrev}
                disabled={page <= 1 || loading}
                style={{
                  padding: "10px 24px",
                  background: page <= 1 ? (isDark ? "#222" : "#eee") : cardBg,
                  color: page <= 1 ? textSecondary : textPrimary,
                  border: `1.5px solid ${inputBorder}`,
                  borderRadius: 8,
                  cursor: page <= 1 ? "not-allowed" : "pointer",
                  fontSize: 14,
                  fontFamily: "inherit",
                }}
              >
                ← Previous
              </button>

              <span style={{
                fontFamily: "monospace",
                fontSize: 14,
                color: textSecondary,
                minWidth: 100,
                textAlign: "center",
              }}>
                Page {page} / {totalPages}
              </span>

              <button
                onClick={handleNext}
                disabled={page >= totalPages || loading}
                style={{
                  padding: "10px 24px",
                  background: page >= totalPages ? (isDark ? "#222" : "#eee") : accent,
                  color: page >= totalPages ? textSecondary : "#fff",
                  border: "none",
                  borderRadius: 8,
                  cursor: page >= totalPages ? "not-allowed" : "pointer",
                  fontSize: 14,
                  fontFamily: "inherit",
                  fontWeight: 600,
                }}
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* Initial empty state */}
        {!loading && !searched && (
          <div style={{ textAlign: "center", padding: "5rem 0", color: textSecondary }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🖼</div>
            <p style={{ fontSize: 16, margin: 0 }}>Search for beautiful images above</p>
          </div>
        )}
      </main>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          onClick={() => setSelectedImg(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.88)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 20,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: cardBg,
              borderRadius: 12,
              overflow: "hidden",
              maxWidth: 900,
              width: "100%",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={selectedImg.urls.regular}
              alt={selectedImg.alt_description || ""}
              style={{ width: "100%", maxHeight: "72vh", objectFit: "contain", background: "#000" }}
            />
            <div style={{ padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 15, color: textPrimary }}>
                  {selectedImg.user?.name}
                </p>
                <p style={{ margin: "2px 0 0", fontSize: 12, color: textSecondary }}>
                  {selectedImg.likes?.toLocaleString()} likes
                </p>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <a
                  href={selectedImg.links?.download + "&force=true"}
                  download
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "8px 18px",
                    background: accent,
                    color: "#fff",
                    borderRadius: 8,
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Download
                </a>
                <button
                  onClick={() => setSelectedImg(null)}
                  style={{
                    padding: "8px 18px",
                    background: isDark ? "#333" : "#eee",
                    color: textPrimary,
                    border: "none",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 13,
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
