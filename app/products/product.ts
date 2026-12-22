export const families = [
    { name: "시트러스", label: "Citrus", color: "#d6c879" },
    { name: "플로럴", label: "Floral", color: "#d3a49a" },
    { name: "우디", label: "Woody", color: "#8eaa92" },
    { name: "머스크", label: "Musk", color: "#beb6aa" },
    { name: "스파이시", label: "Spicy", color: "#c29167" },
    { name: "프루티", label: "Fruity", color: "#acaaa0" },
];

export type Product = {
    id: string;
    name: string;
    label: string;
    notes: string[];
    familyIds: number[];
    price: number | null;
    volume: number | null;
    image: string | null;
    concentration: string | null;
    soldOut: boolean;
};
