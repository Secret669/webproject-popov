// Екранування тексту перед вставлянням у розмітку (захист від XSS, детально — тема 9)
const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => map[ch]);
}
