'use client';

import { useState } from 'react';
import { uploadAction } from './actions';
import { useRouter } from 'next/navigation';
import styles from "./upload_image.module.css";

export default function Upload_Image() {
  const [error, setError] = useState<string | null>(null);
  const _2MB = 2 * 1024 * 1024;   // 2 megabytes

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const image = e.target.files?.[0];
    if(image && image.size > _2MB) {
      setError("Image is more than 2 megabytes");
    } 
    else {
      setError(null);
    }
  };

  const router = useRouter();

  const logout = () => {
    router.push('../'); 
  };

  return (
    <div className={styles.main}>
      <h1>UPLOAD IMAGE</h1>
      <p>Any file type, less than 2 megabytes</p><br/>

      <form action={uploadAction}>
        <input type="file" name="image" onChange={handleFileChange} required accept="*/*"/><br/>
        {error && <p className={styles.error}>{error}</p>}<br/>
        <button className={styles.submit} type="submit" disabled={!!error}>Upload</button>
      </form><br/><br/>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
