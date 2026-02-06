import { useState, useEffect } from "react";
import styles from "../components/CatFacts.module.css";

export default function CatFacts() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [catFacts, setCatFacts] = useState([]);
  const [delayFacts, setDelayFacts] = useState(0);

  useEffect(() => {
    const fetchCatFacts = async () => {
      try {
        const response = await fetch("https://catfact.ninja/facts?limit=5");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const factsWithIds = data.data.map((fact, index) => ({
          ...fact,
          id: `cat-fact-${index}-${Date.now()}`,
        }));
        setCatFacts(factsWithIds);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (catFacts.length === 0) {
      fetchCatFacts();
    } else if (delayFacts < catFacts.length) {
      const timeout = setTimeout(() => {
        setDelayFacts((prev) => prev + 1);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [delayFacts, catFacts]);

  return (
    <>
      <section className={styles.CatFacts}>
        {loading && <p>Loading cat facts...</p>}
        {error && <p>Error!! Failed to load! {error}</p>}
        <ul>
          {catFacts.slice(0, delayFacts).map((facts) => (
            <li>{facts.fact}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
