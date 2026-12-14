
function Button({
                    label,
                    onClick = () => {},
                    className = "",
                    ...rest
                }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={className}
            {...rest}
        >
            {label}
        </button>
    );
}

export default Button;
