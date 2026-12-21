import { useState } from "react";
import styles from "@/app/products/products.module.css";

export default function ProductSearchForm({ onSearch }: { onSearch: (query: string) => void }) {
    const [query, setQuery] = useState("");
    return (
        <section className={styles.hero}>
            <h1>비슷한 향, 더 좋은 가격</h1>
            <p>좋아하는 향수를 고르면 비슷하고 더 싼 향수를 찾아 줘요</p>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    onSearch(query.trim());
                }}>
                <input aria-label="향수 이름 또는 노트" placeholder="좋아하는 향수나 노트를 입력하세요" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button>찾기</button>
            </form>
        </section>
    );
}
