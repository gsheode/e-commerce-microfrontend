import { ReactNode, Suspense, lazy } from 'react'
import styles from './Layout.module.css'

const Header = lazy(() => import('header/Header'))

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Suspense fallback={<div className={styles.headerPlaceholder}>Loading header...</div>}>
        <Header />
      </Suspense>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>&copy; 2024 E-Commerce Microfrontend Demo</p>
      </footer>
    </div>
  )
}
