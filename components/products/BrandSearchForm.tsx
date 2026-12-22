"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import ProductCardForm from "@/components/products/ProductCardForm";
import { families, type Product } from "@/app/products/product";
import styles from "@/components/products/BrandSearchForm.module.css";

const seasons = ["봄", "여름", "가을", "겨울"];
const seasonalFamilies = [
    [0, 1, 5],
    [0, 5],
    [2, 4, 5],
    [2, 3, 4],
];
const longevity = ["약함", "보통", "좋음", "매우 좋음"];
const concentrationLevels: Record<string, number> = {
    코롱: 0,
    "오 드 뚜왈렛": 1,
    "코롱 인텐스": 1,
    "오 드 퍼퓸": 2,
    퍼퓸: 3,
    "퍼퓸 도": 3,
};
const pageSize = 9;

function unitPrice(p: Product) {
    return p.price !== null && p.volume && p.volume > 0 ? p.price / p.volume : Infinity;
}

export default function BrandSearchForm({ products }: { products: Product[] }) {
    const [input, setInput] = useState("");
    const [query, setQuery] = useState("");
    const [filters, setFilters] = useState<Record<string, string[]>>({});
    const [sort, setSort] = useState("unit");
    const [page, setPage] = useState(1);
    const [liked, setLiked] = useState<string[]>([]);
    const [cart, setCart] = useState<Record<string, number>>({});
    const brands = [...new Set(products.map((p) => p.label).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ko"));
    const groups = [
        { name: "브랜드", items: brands },
        { name: "노트", items: families.map((f) => f.name) },
        { name: "계절", items: seasons, hint: "향 노트 기준" },
        { name: "지속력", items: longevity, hint: "농도 기준 예상" },
    ];
    function accepts(group: string, values: string[]) {
        return !filters[group]?.length || values.some((value) => filters[group].includes(value));
    }
    const results = products
        .filter(
            (p) =>
                [p.name, p.label].some((value) => value.toLowerCase().includes(query.toLowerCase())) &&
                accepts("브랜드", [p.label]) &&
                accepts(
                    "노트",
                    p.familyIds.map((id) => families[id].name),
                ) &&
                accepts(
                    "계절",
                    seasons.filter((_, i) => p.familyIds.some((id) => seasonalFamilies[i].includes(id))),
                ) &&
                accepts("지속력", p.concentration ? [longevity[concentrationLevels[p.concentration]]] : []),
        )
        .sort((a, b) => {
            const difference = sort === "unit" ? unitPrice(a) - unitPrice(b) : sort === "price" ? (a.price ?? Infinity) - (b.price ?? Infinity) : 0;
            return difference || a.name.localeCompare(b.name, "ko");
        });
    const pages = Math.ceil(results.length / pageSize);
    function toggle(group: string, value: string) {
        setFilters((prev) => {
            const values = prev[group] ?? [];
            return { ...prev, [group]: values.includes(value) ? values.filter((v) => v !== value) : [...values, value] };
        });
        setPage(1);
    }

    const title = query ? `“${query}” 검색 결과 ${results.length}개` : "향수 둘러보기";
    const start = (page - 1) * pageSize;
    const visibleProducts = results.slice(start, start + pageSize);
    const pageNumbers = Array.from({ length: pages }, (_, index) => index + 1);

    function handleSearch(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setQuery(input.trim());
        setPage(1);
    }

    function resetFilters() {
        setFilters({});
        setPage(1);
    }

    function handleSort(event: ChangeEvent<HTMLSelectElement>) {
        setSort(event.target.value);
        setPage(1);
    }

    function toggleLike(productId: string) {
        setLiked((previous) => (previous.includes(productId) ? previous.filter((id) => id !== productId) : [...previous, productId]));
    }

    function addToCart(productId: string) {
        // setCart((previous) => ({ ...previous, [productId]: (previous[productId] ?? 0) + 1 }));
    }

    const filterFields = groups.map(({ name, hint, items }) => (
        <fieldset className={styles.filterGroup} key={name}>
            <legend className={styles.legend}>
                {name} {hint && <small className={styles.hint}>{hint}</small>}
            </legend>
            {items.map((value) => (
                <label className={styles.option} key={value}>
                    <input className={styles.checkbox} type="checkbox" checked={filters[name]?.includes(value) ?? false} onChange={() => toggle(name, value)} />
                    {value}
                </label>
            ))}
        </fieldset>
    ));

    const productCards = visibleProducts.map((product) => (
        <ProductCardForm
            key={product.id}
            product={product}
            liked={liked.includes(product.id)}
            quantity={cart[product.id] ?? 0}
            onLike={() => toggleLike(product.id)}
            onAdd={() => addToCart(product.id)}
        />
    ));

    return (
        <>
            <section className={styles.hero}>
                <div className={styles.inner}>
                    <h1 className={styles.title}>{title}</h1>
                    <form className={styles.searchForm} onSubmit={handleSearch}>
                        <input
                            className={styles.searchInput}
                            autoFocus
                            type="search"
                            placeholder="향수 이름이나 브랜드를 검색해 보세요"
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                        />
                        <button className={styles.searchButton}>검색</button>
                    </form>
                </div>
            </section>
            <div className={styles.layout}>
                <aside className={styles.filters}>
                    {filterFields}
                    <button className={styles.resetButton} onClick={resetFilters}>
                        필터 초기화
                    </button>
                </aside>
                <section>
                    <div className={styles.toolbar}>
                        <strong className={styles.count}>
                            {results.length}개
                        </strong>
                        <select className={styles.sort} value={sort} onChange={handleSort}>
                            <option value="unit">ml당 낮은 가격순</option>
                            <option value="price">낮은 가격순</option>
                            <option value="name">이름순</option>
                        </select>
                    </div>
                    <div className={styles.cards}>{productCards}</div>
                    {!results.length && <p className={styles.empty}>검색 결과가 없어요. 검색어나 필터를 바꿔 보세요.</p>}
                    {pages > 1 && (
                        <nav className={styles.pages}>
                            <button className={styles.pageButton} disabled={page === 1} onClick={() => setPage(page - 1)}>
                                이전
                            </button>
                            {pageNumbers.map((number) => (
                                <button className={styles.pageButton} key={number} data-current={number === page ? "page" : undefined} onClick={() => setPage(number)}>
                                    {number}
                                </button>
                            ))}
                            <button className={styles.pageButton} disabled={page === pages} onClick={() => setPage(page + 1)}>
                                다음
                            </button>
                        </nav>
                    )}
                </section>
            </div>
        </>
    );
}
