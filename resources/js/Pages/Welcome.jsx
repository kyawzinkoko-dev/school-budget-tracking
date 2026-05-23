import { Head, useForm } from "@inertiajs/react";
import InputError from "@/Components/InputError";

export default function Welcome() {
    const { data, setData, post, processing, errors } = useForm({
        name: "Main Account",
        type: "bank",
        balance: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("onboarding.store"));
    };

    return (
        <div className="min-h-screen bg-[#121212] text-white flex flex-col justify-center px-6">
            <Head title="Welcome" />

            <div className="max-w-md mx-auto w-full">
                <header className="mb-10 text-center">
                    <div className="w-20 h-20 bg-red-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-red-600/20">
                        <i className="fas fa-wallet text-3xl"></i>
                    </div>
                    <h1 className="text-3xl font-black italic">GET STARTED</h1>
                    <p className="text-gray-500 mt-2">
                        Let's set up your first money bucket.
                    </p>
                </header>

                <form
                    onSubmit={submit}
                    className="bg-[#1e1e1e] p-8 rounded-3xl border border-gray-800 shadow-2xl space-y-6"
                >
                    {/* Account Name */}
                    <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-1">
                            Account Name
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. KBZ Bank or Cash"
                            className="mt-2 block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-4 transition-all"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        <InputError message={errors.name} />
                    </div>

                    {/* Account Type Selector */}
                    <div className="grid grid-cols-3 gap-3">
                        {["bank", "cash", "savings"].map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setData("type", t)}
                                className={`py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${
                                    data.type === t
                                        ? "bg-red-600 border-red-600 text-white"
                                        : "bg-[#121212] border-gray-800 text-gray-500"
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Initial Balance */}
                    <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-1">
                            Current Balance (MMK)
                        </label>
                        <div className="relative mt-2">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">
                                K
                            </span>
                            <input
                                type="number"
                                placeholder="0.00"
                                className="block w-full bg-[#121212] border-gray-800 rounded-xl text-white focus:border-red-500 focus:ring-red-500/20 p-4 pl-10 text-2xl font-black transition-all"
                                value={data.balance}
                                onChange={(e) =>
                                    setData("balance", e.target.value)
                                }
                            />
                        </div>
                        <InputError message={errors.balance} />
                    </div>

                    <button
                        disabled={processing}
                        className="w-full py-5 bg-white text-[#121212] font-black rounded-2xl shadow-xl hover:bg-gray-200 transition-all transform active:scale-95 flex items-center justify-center gap-2"
                    >
                        COMPLETE SETUP{" "}
                        <i className="fas fa-chevron-right text-xs"></i>
                    </button>
                </form>

                <p className="text-center text-gray-600 text-xs mt-8 px-10">
                    You can add more accounts (like KBZPay, CB, or Wave) later
                    in the settings.
                </p>
            </div>
        </div>
    );
}
