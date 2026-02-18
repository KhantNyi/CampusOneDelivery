function normalizeLegacyPath(slug = []) {
  if (!Array.isArray(slug) || slug.length === 0) return "index.html";

  const parts = [...slug];
  const last = parts[parts.length - 1];

  if (!last.includes(".")) {
    parts[parts.length - 1] = `${last}.html`;
  }

  return parts.join("/");
}

export default function LegacyRoutePage({ params }) {
  const legacyPath = normalizeLegacyPath(params?.slug);

  return (
    <main className="legacy-shell">
      <iframe
        className="legacy-frame"
        src={`/legacy/${legacyPath}`}
        title="Campus One Delivery"
      />
    </main>
  );
}