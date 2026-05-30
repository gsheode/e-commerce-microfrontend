import styles from './Cart.module.css'

export default function Cart() {
  return (
    <div className={styles.cart}>
      <h1 className={styles.title}>Shopping Cart</h1>
      <div className={styles.placeholder}>
        <p>Cart MFE will be mounted here</p>
      </div>
    </div>
  )
}
