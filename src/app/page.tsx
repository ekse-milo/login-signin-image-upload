'use client';

import { useRouter } from 'next/navigation';
import styles from "./page.module.css";

export default function Home() {
  const router = useRouter();

  const submit = (event: React.SubmitEvent) => {
    event.preventDefault();
    router.push('/upload_image'); 
  };

  return (
    <div className={styles.main}>
      <h1>SIGNIN / LOGIN</h1><br/>

      <form onSubmit={submit}>
        <label htmlFor="username">Username</label><br/>
        <input type="text" id="username" name="username"/><br/><br/>
        <label htmlFor="password">Password</label><br/>
        <input type="password" id="password" name="password"/><br/><br/>
        <button className={styles.submit} type="submit">Submit</button>
      </form>
    </div>
  );
}
