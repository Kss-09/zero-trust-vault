export default function AuthLayout({

                                       title,

                                       subtitle,

                                       children

                                   }) {

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold">

                    {title}

                </h1>

                <p className="text-slate-500 mt-2 mb-8">

                    {subtitle}

                </p>

                {children}

            </div>

        </div>

    );

}