import { motion } from "framer-motion";

export default function StatCard({

                                     title,

                                     value,

                                     icon,

                                     color = "bg-blue-100 text-blue-600"

                                 }) {

    return (

        <motion.div

            whileHover={{
                y: -5,
                scale: 1.02
            }}

            transition={{
                duration: 0.2
            }}

            className="
                bg-white
                rounded-2xl
                border
                shadow-sm
                hover:shadow-lg
                transition
                p-6
            "

        >

            <div className="flex justify-between items-center">

                <div>

                    <p
                        className="
                            text-sm
                            text-slate-500
                            font-medium
                        "
                    >

                        {title}

                    </p>

                    <h2
                        className="
                            text-3xl
                            font-bold
                            mt-3
                            text-slate-900
                        "
                    >

                        {value}

                    </h2>

                </div>

                <div

                    className={`
                        h-14
                        w-14
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        text-2xl
                        ${color}
                    `}

                >

                    {icon}

                </div>

            </div>

        </motion.div>

    );

}