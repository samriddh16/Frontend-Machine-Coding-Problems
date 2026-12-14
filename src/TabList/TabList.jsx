import Button from "./Button.jsx";
import { useState } from "react";

function TabList({ tabs, defaultSelection = 3, onChange = () => {} }) {
    const [selectedIndex, setSelectedIndex] = useState(defaultSelection);

    function handleTabChange(index) {
        return () => {
            setSelectedIndex(index);
            onChange(index);
        };
    }

    const Component = tabs[selectedIndex].Component;

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 mx-12 bg-white shadow-xl shadow-slate-200/60">

            {/* Tab Navigation */}
            <div
                role="tablist"
                aria-label="Component selection"
                className="flex flex-wrap justify-between gap-2 border-b border-slate-200 bg-slate-50 p-3 sm:p-4"
            >
                {tabs.map((tab, index) => {
                    const isSelected = index === selectedIndex;

                    return (
                        <Button
                            key={tab.id}
                            onClick={handleTabChange(index)}
                            label={tab.label}
                            role="tab"
                            id={`tab-${tab.id}`}
                            aria-controls={`tabpanel-${tab.id}`}
                            aria-selected={isSelected}
                            data-selected={isSelected}
                            className={`
                rounded-xl px-5 py-2.5 text-sm font-semibold
                transition-all duration-200 ease-in-out
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-indigo-500
                focus-visible:ring-offset-2
                cursor-pointer

                ${
                                isSelected
                                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                                    : "bg-transparent text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                            }
              `}
                        />
                    );
                })}
            </div>

            {/* Selected Tab Content */}
            <div
                role="tabpanel"
                id={`tabpanel-${tabs[selectedIndex].id}`}
                aria-labelledby={`tab-${tabs[selectedIndex].id}`}
                className="min-h-64 p-6 sm:p-10 text-center"
            >
                <Component />
            </div>

        </div>
    );
}

export default TabList;