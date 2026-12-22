import "server-only";
import { pool } from "@/lib/db";

import { families, type Product } from "@/app/products/product";

const samples = [
    { name: "베르가못 가든", label: "Bergamot Garden", note: 0, price: 48000 },
    { name: "로즈 페탈", label: "Rose Petal", note: 1, price: 52000 },
    { name: "시더 포레스트", label: "Cedar Forest", note: 2, price: 45000 },
    { name: "소프트 리넨", label: "Soft Linen", note: 3, price: 39000 },
    { name: "앰버 스파이스", label: "Amber Spice", note: 4, price: 56000 },
    { name: "피그 리프", label: "Fig Leaf", note: 5, price: 46000 },
];

const familyPatterns = [
    /시트러스|베르가못|레몬|오렌지|자몽|만다린|라임/i,
    /플로럴|로즈|장미|프리지아|피오니|아이리스|은방울꽃|자스민|재스민/i,
    /우디|우드|시더|파출리|베티버|삼나무/i,
    /머스크|머스키|암브레트/i,
    /스파이시|페퍼|후추|시나몬|카다멈|정향/i,
    /프루티|페어|복숭아|살구|무화과|사과|베리/i,
];

type ProductRow = {
    product_id: string;
    product_name: string;
    brand: string | null;
    price: string | null;
    volume_ml: string | null;
    image_url: string | null;
    concentration: string | null;
    sold_out: boolean;
    top_notes: unknown;
    middle_notes: unknown;
    base_notes: unknown;
};

export async function getProducts(): Promise<Product[]> {
    const { rows } = await pool.query<ProductRow>(`
        SELECT product_id, product_name, brand, price, volume_ml, image_url, concentration,
               top_notes, middle_notes, base_notes,
               (status = 'SOLD_OUT' OR stock <= 0) AS sold_out
        FROM public.products
        WHERE status IN ('ON_SALE', 'SOLD_OUT')
        ORDER BY is_recommended DESC NULLS LAST, product_id
    `);

    if (!rows.length) {
        const result = await pool.query("SELECT EXISTS (SELECT 1 FROM public.products) AS has_products");
        if (!result.rows[0].has_products) {
            return samples.map((sample) => ({
                ...sample,
                id: `sample-${sample.note}`,
                notes: [families[sample.note].name],
                familyIds: [sample.note],
                volume: 50,
                image: null,
                concentration: null,
                soldOut: false,
            }));
        }
    }
    return rows.map((row) => {
        const notes = [row.top_notes, row.middle_notes, row.base_notes].flatMap((group) => (Array.isArray(group) ? group.filter((note): note is string => typeof note === "string") : []));
        const familyIds = familyPatterns.flatMap((pattern, index) => (notes.some((note) => pattern.test(note)) ? [index] : []));
        return {
            id: String(row.product_id),
            name: row.product_name,
            label: row.brand ?? "",
            price: row.price === null ? null : Number(row.price),
            volume: row.volume_ml === null ? null : Number(row.volume_ml),
            image: row.image_url,
            concentration: row.concentration,
            notes,
            familyIds,
            soldOut: row.sold_out,
        };
    });
}
