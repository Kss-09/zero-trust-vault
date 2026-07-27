export default function Button({
                                   children,
                                   onClick,
                                   disabled = false
                               }) {

    return (

        <button
            onClick={onClick}
            disabled={disabled}
            className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            disabled:bg-slate-400
            text-white
            py-3
            rounded-xl
            font-semibold
            transition
            "
        >
            {children}
        </button>

    );
}