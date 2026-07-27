import { FaSearch } from "react-icons/fa";

export default function SearchBar({
                                      search,
                                      setSearch,
                                      sort,
                                      setSort
                                  }) {

    return (

        <div className="
            bg-white
            rounded-2xl
            border
            shadow-sm
            p-5
            flex
            flex-col
            md:flex-row
            gap-4
            justify-between
            items-center
        ">

            <div className="relative w-full md:w-96">

                <FaSearch
                    className="
                        absolute
                        left-4
                        top-1/2
                        -translate-y-1/2
                        text-gray-400
                    "
                />

                <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    placeholder="Search files..."
                    className="
                        w-full
                        rounded-xl
                        border
                        border-gray-300
                        py-3
                        pl-11
                        pr-4
                        outline-none
                        focus:ring-2
                        focus:ring-blue-500
                        transition
                    "
                />

            </div>

            <select
                value={sort}
                onChange={(e) =>
                    setSort(e.target.value)
                }
                className="
                    rounded-xl
                    border
                    border-gray-300
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    bg-white
                "
            >

                <option value="newest">
                    Newest First
                </option>

                <option value="oldest">
                    Oldest First
                </option>

                <option value="name">
                    Name (A-Z)
                </option>

                <option value="size">
                    Size
                </option>

            </select>

        </div>

    );
}