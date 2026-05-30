import styles from './Checkout.module.css'

export default function Checkout() {
  return (
    <div className={styles.checkout}>
      <h1 className={styles.title}>Checkout</h1>
      <div className={styles.placeholder}>
        <p>Checkout MFE will be mounted here</p>
      </div>
    </div>
  )
}
