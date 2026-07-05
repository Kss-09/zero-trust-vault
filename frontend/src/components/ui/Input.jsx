export default function Input({
                                  type = "text",
                                  placeholder,
                                  value,
                                  onChange
                              }) {

    return (

        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="
            w-full
            rounded-xl
            border
            border-slate-300
            px-4
            py-3
            outline-none
            focus:ring-2
            focus:ring-blue-500
            transition
            "
        />

    );
}