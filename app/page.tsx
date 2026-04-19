import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="page">
      <main className="main">
        <h1 className="title">Apologética</h1>
        <p className="description">
          Projeto de apologética cristã para o público brasileiro.
        </p>
      </main>
    </div>
  );
}
