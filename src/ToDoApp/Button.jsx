
function Button({
                    className = "",
                    onClick = () => {},
                    label,
                    type = "button",
                    ...rest
                }) {
    return (
        <button
            type={type}
            className={`cursor-pointer transition-all duration-200 ${className}`}
            onClick={onClick}
            {...rest}
        >
            {label}
        </button>
    );
}

export default Button;
