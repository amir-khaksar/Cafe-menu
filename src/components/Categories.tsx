import { useState } from "react";

export type Category = "all" | "breakfast" | "lunch" | "shakes";

type CategoriesProps = {
    categories: Category[];
    filterMenus: (category: Category) => void;
};

const Categories = ({ categories, filterMenus }: CategoriesProps) => {
    const [mainCategory, setMainCategory] = useState<Category>("all");

    return (
        <div className="btn-container">
            {categories.map((category) => (
                <button
                    key={category}
                    type="button"
                    className={
                        category === mainCategory
                            ? "filter-btn highlight"
                            : "filter-btn"
                    }
                    onClick={() => {
                        setMainCategory(category);
                        filterMenus(category);
                    }}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default Categories;
