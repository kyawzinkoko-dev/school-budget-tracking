import InputError from "@/Components/InputError";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <div className="min-h-screen bg-[#121212] flex flex-col justify-center items-center px-6 py-12">
            <Head title="Register" />

            <div className="w-full max-w-md bg-[#1e1e1e] p-8 rounded-3xl border border-gray-800 shadow-2xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-black text-white">Join Us</h2>
                    <p className="text-gray-500 text-sm mt-2">
                        Start your financial journey today
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            className="mt-1 block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-3"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            className="mt-1 block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-3"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                                Password
                            </label>
                            <input
                                type="password"
                                className="mt-1 block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-3"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">
                                Confirm
                            </label>
                            <input
                                type="password"
                                className="mt-1 block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-3"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData(
                                        "password_confirmation",
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                    </div>
                    <InputError message={errors.password} className="mt-1" />
                    <InputError
                        message={errors.password_confirmation}
                        className="mt-1"
                    />

                    <button
                        className="w-full mt-4 py-4 bg-red-500 text-white hover:bg-red-700 font-black rounded-2xl shadow-xl  transition-all transform active:scale-95"
                        disabled={processing}
                    >
                        CREATE ACCOUNT
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        Already have an account?{" "}
                        <Link
                            href={route("login")}
                            className="text-red-500 font-bold underline"
                        >
                            Log In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
