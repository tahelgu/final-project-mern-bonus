export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>My Shop App</h4>
          <p>אתר דוגמה לפרויקט גמר – ניהול תוכן, מועדפים, והרשאות.</p>
        </div>
        <div>
          <h4>יצירת קשר</h4>
          <ul>
            <li><a href="mailto:info@example.com">info@example.com</a></li>
            <li><a href="https://www.example.com" target="_blank" rel="noreferrer">example.com</a></li>
          </ul>
        </div>
        <div>
          <h4>עקבו אחרינו</h4>
          <ul>
            <li><a href="#" aria-label="Facebook">Facebook</a></li>
            <li><a href="#" aria-label="Instagram">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="container small">© {new Date().getFullYear()} כל הזכויות שמורות.</div>
    </footer>
  )
}
