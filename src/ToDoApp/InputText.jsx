
function InputText({ value, onChange, className = "" }) {
    function handleChange(e) {
        onChange(e.target.value);
    }

    return (
        <input
            type="text"
            placeholder="What do you want to do today?"
            value={value}
            onChange={handleChange}
            className={className}
        />
    );
}

export default InputText;
