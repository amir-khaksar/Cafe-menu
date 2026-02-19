import { useState } from "react";
import menus, { type menuType } from "./data";
import Menu from "./components/Menu";
import Categories, { type Category } from "./components/Categories";
import "./App.css";

const allCategories: any = [
    "all",
    ...new Set(menus.map((menu) => menu.category)),
];

function App() {
    const [allMenus, setAllMenus] = useState<menuType[]>(menus);
    const [categorize] = useState<Category[]>(allCategories);

    const filterManus = (category: Category): void => {
        if (category === "all") {
            setAllMenus(menus);
            return;
        }

        const filteredMenus = menus.filter(
            (menu) => menu.category === category,
        );

        setAllMenus(filteredMenus);
    };

    return (
        <main>
            <section className="menu section">
                <div className="title">
                    <h2>our menu</h2>
                    <div className="underline"></div>
                </div>

                <Categories categories={categorize} filterMenus={filterManus} />

                <Menu allMenus={allMenus} />
            </section>
        </main>
    );
}

export default App;
