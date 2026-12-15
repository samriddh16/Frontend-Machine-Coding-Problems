import Button from "./Button.jsx";
import InputText from "./InputText.jsx";
import Suggestions from "./Suggestions.jsx";
import { useCallback, useState } from "react";

function debounce(callback, delay) {
    let timeoutId = "";

    return function (...args) {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

function AutoComplete({
                          debounceInput = false,
                          isLoading,
                          suggestions,
                          onChange = () => {},
                      }) {
    const [query, setQuery] = useState("");
    const [showList, setShowList] = useState(false);

    const debouncedFunction = useCallback(debounce(onChange, 200), [onChange]);

    function handleQueryChange(value) {
        setQuery(value);
        setShowList(true);
        manageDebouncing(value);
    }

    function manageDebouncing(value) {
        if (debounceInput) {
            debouncedFunction(value);
        } else {
            onChange(value);
        }
    }

    function handleClear() {
        setQuery("");
    }

    function handleSuggestionSelect(selectedSuggestion) {
        setQuery(selectedSuggestion);
        manageDebouncing(selectedSuggestion);
        setShowList(false);
    }

    const filteredQuery = suggestions.filter((suggestion) => {
        return suggestion.toLowerCase().includes(query.toLowerCase());
    });

    let showSuggestionsWithLoader = !!query.length && showList;

    if (isLoading && query.length) {
        showSuggestionsWithLoader = true;
    }

    return (
        <div className="relative flex flex-col gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900 p-2 shadow-xl shadow-black/20 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all">
                <div className="pl-3 text-slate-400">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24f 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path strokeLinecap="round" d="m20 20-4-4" />
                    </svg>
                </div>

                <InputText
                    value={query}
                    onChange={handleQueryChange}
                    placeholder="Search fruits..."
                    className="w-full bg-transparent py-3 text-white outline-none placeholder:text-slate-500"
                />

                <Button
                    onClick={handleClear}
                    label="Clear"
                    className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                />
            </div>

            {showSuggestionsWithLoader && (
                <Suggestions
                    isLoading={isLoading}
                    suggestions={filteredQuery}
                    onSelect={handleSuggestionSelect}
                    selectedSuggestion={query}
                />
            )}
        </div>
    );
}

export default AutoComplete;