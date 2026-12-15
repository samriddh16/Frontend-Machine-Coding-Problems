import { useEffect, useState } from "react";
import AutoComplete from "./AutoComplete.jsx";
import Suggestions from "./mockData.js"

function App_TypeaheadSearch() {
    const [suggestions, setSuggestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);

        new Promise((resolve) => {
            setTimeout(() => {
                resolve(Suggestions);
            }, 4000);
        }).then((data) => {
            setSuggestions(data);
            setIsLoading(false);
        });
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
            <div className="w-full max-w-lg">
                <div className="mb-8 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-400 mb-3">
                        Frontend Machine Coding
                    </p>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Typeahead Search
                    </h1>
                    <p className="text-slate-400 mt-3">
                        Search for your favourite fruits.
                    </p>
                </div>

                <AutoComplete
                    suggestions={suggestions}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
}

export default App_TypeaheadSearch;