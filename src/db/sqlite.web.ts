export const getDb = () => {
    console.warn("SQLite not supported on Web. Using in-memory fallback.");
    return null;
  };
  