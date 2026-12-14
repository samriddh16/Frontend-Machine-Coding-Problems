function InputText({ value, onChange, ...rest }) {
    function handleChange(e) {
        onChange(e.target.value);
    }

    return (
        <input
            type="text"
            value={value}
            onChange={handleChange}
            autoComplete="off"
            {...rest}
        />
    );
}

export default InputText;