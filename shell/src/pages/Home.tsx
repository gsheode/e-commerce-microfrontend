import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>Welcome to E-Commerce</h1>
      <p className={styles.description}>
        This is the Shell application for the microfrontend architecture demo.
        The Product Catalog microfrontend will be loaded here.
      </p>
      <div className={styles.placeholder}>
        <p>Product Catalog MFE will be mounted here</p>
      </div>
    </div>
  )
}
