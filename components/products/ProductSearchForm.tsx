import { useState } from "react";
import styles from "./ProductSearchForm.module.css";

export default function ProductSearchForm({ onSearch }: { onSearch: (query: string) => void }) {
    const [query, setQuery] = useState("");
    return (
        <section className={styles.hero}>
            <h1 className={styles.title}>비슷한 향, 더 좋은 가격</h1>
            <p className={styles.description}>좋아하는 향수를 고르면 비슷하고 더 싼 향수를 찾아 줘요</p>
            <form className={styles.searchForm}
                onSubmit={(e) => {
                    e.preventDefault();
                    onSearch(query.trim());
                }}>
                <input className={styles.searchInput}
                    placeholder="좋아하는 향수나 노트를 입력하세요" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={styles.searchButton}>찾기</button>
            </form>
        </section>
    );
}
