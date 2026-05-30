import { Link } from 'react-router-dom'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <Link to="/" className={styles.logo}>
          E-Commerce
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/cart" className={styles.navLink}>
            Cart
          </Link>
          <Link to="/checkout" className={styles.navLink}>
            Checkout
          </Link>
          <Link to="/profile" className={styles.navLink}>
            Profile
          </Link>
        </nav>
      </div>
    </header>
  )
}
