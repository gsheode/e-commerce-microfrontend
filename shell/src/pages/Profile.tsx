import styles from './Profile.module.css'

export default function Profile() {
  return (
    <div className={styles.profile}>
      <h1 className={styles.title}>User Profile</h1>
      <div className={styles.placeholder}>
        <p>Profile MFE will be mounted here</p>
      </div>
    </div>
  )
}
