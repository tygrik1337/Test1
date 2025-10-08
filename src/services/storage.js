const KEY = "address_book_v1";

export const loadBooks = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveBooks = (books) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(books));
  } catch (e) {
    console.error("Storage save error", e);
  }
};
