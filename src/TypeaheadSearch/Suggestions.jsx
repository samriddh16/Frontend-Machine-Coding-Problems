import Button from "./Button.jsx";

function Suggestions({ isLoading, suggestions, onSelect, selectedSuggestion }) {
    if (isLoading) {
        return (
            <div className="absolute top-full left-0 z-10 mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-center gap-3 text-sm text-slate-400">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-indigo-400" />
                    Loading suggestions...
                </div>
            </div>
        );
    }

    return (
        <div className="absolute top-full left-0 z-10 mt-2 flex w-full flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-2 shadow-2xl shadow-black/30">
            {suggestions.length > 0 ? (
                suggestions.map((suggestion) => (
                    <ListItem
                        onSelect={onSelect}
                        suggestion={suggestion}
                        key={suggestion}
                        selectedSuggestion={selectedSuggestion}
                    />
                ))
            ) : (
                <p className="px-4 py-5 text-center text-sm text-slate-500">
                    No matching suggestions found.
                </p>
            )}
        </div>
    );
}

export default Suggestions;

function ListItem({ suggestion, onSelect, selectedSuggestion }) {
    function handleSelect() {
        onSelect(suggestion);
    }

    const isSelected =
        suggestion.toLowerCase() === selectedSuggestion.toLowerCase();

    return (
        <Button
            data-selected={isSelected}
            onClick={handleSelect}
            label={suggestion}
            className={`w-full cursor-pointer rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                isSelected
                    ? "bg-indigo-500/15 text-indigo-300"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
        />
    );
}