'use client';

import { useRouter } from 'next/navigation';
import styles from "./upload_successful.module.css";

export default function Home() {
  const router = useRouter();

  const upload = () => {
    router.push('/upload_image'); 
  };

  const logout = () => {
    router.push('../'); 
  };

  return (
    <div className={styles.main}>
      <h1>Upload Successful</h1><br/>

      <button onClick={upload}>Upload New Image</button><br/><br/>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
