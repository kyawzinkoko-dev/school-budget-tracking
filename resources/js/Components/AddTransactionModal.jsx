import { useForm, usePage } from "@inertiajs/react";
import { X, Plus, Calendar, Tag, CreditCard, Type } from "lucide-react";
import InputError from "@/Components/InputError";
import { useEffect } from "react";

export default function AddTransactionModal({ isOpen, onClose }) {
    const { accounts, categories } = usePage().props;
    console.log(accounts,categories)
    const { data, setData, post, processing, reset, errors } = useForm({
        amount: "",
        type: "expense",
        category_id: "",
        account_id: accounts?.[0]?.id || "",
        date: new Date().toISOString().split("T")[0],
        description: "",
    });

    useEffect(() => {
        if (!isOpen) reset();
    }, [isOpen]);

    const submit = (e) => {
        e.preventDefault();
        post(route("transactions.store"), {
            onSuccess: () => {
                reset();
                onClose();
            },
            preserveScroll: true,
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4">
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                onClick={onClose}
            />

            <div className="relative w-full max-w-lg bg-[#1e1e1e] border-t md:border border-gray-800 rounded-t-[40px] md:rounded-[32px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                        Add Entry
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-800 rounded-full text-gray-400"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={submit} className="p-8 space-y-6">
                    {/* AMOUNT */}
                    <div className="text-center">
                        <input
                            type="number"
                            autoFocus
                            placeholder="0"
                            className="bg-transparent border-none text-white text-6xl font-black text-center focus:ring-0 w-full p-0 placeholder-gray-800"
                            value={data.amount}
                            onChange={(e) => setData("amount", e.target.value)}
                        />
                        <p className="text-[10px] text-gray-600 font-bold uppercase mt-2">
                            Amount in Myanmar Kyat
                        </p>
                        <InputError message={errors.amount} />
                    </div>

                    {/* TYPE SWITCH */}
                    <div className="flex bg-[#121212] p-1 rounded-2xl border border-gray-800">
                        {["expense", "income"].map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setData("type", t)}
                                className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                    data.type === t
                                        ? t === "expense"
                                            ? "bg-red-600 text-white"
                                            : "bg-green-600 text-white"
                                        : "text-gray-500"
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* SELECTS */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-500 uppercase flex items-center gap-2">
                                <Tag size={12} /> Category
                            </label>
                            <select
                                className="w-full bg-[#121212] border-gray-800 rounded-2xl text-white p-4 text-sm focus:border-red-500 focus:ring-0"
                                value={data.category_id}
                                onChange={(e) =>
                                    setData("category_id", e.target.value)
                                }
                            >
                                <option value="">Select</option>
                                {categories
                                    ?.filter((c) => c.type === data.type)
                                    .map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.name}
                                        </option>
                                    ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-500 uppercase flex items-center gap-2">
                                <CreditCard size={12} /> Account
                            </label>
                            <select
                                className="w-full bg-[#121212] border-gray-800 rounded-2xl text-white p-4 text-sm focus:border-red-500 focus:ring-0"
                                value={data.account_id}
                                onChange={(e) =>
                                    setData("account_id", e.target.value)
                                }
                            >
                                {accounts?.map((a) => (
                                    <option key={a.id} value={a.id}>
                                        {a.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* SUBMIT */}
                    <button
                        className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                            data.type === "expense"
                                ? "bg-red-600 shadow-lg shadow-red-900/20"
                                : "bg-green-600 shadow-lg shadow-green-900/20"
                        }`}
                        disabled={processing}
                    >
                        <Plus size={18} />{" "}
                        {processing ? "SAVING..." : "CONFIRM TRANSACTION"}
                    </button>
                </form>
            </div>
        </div>
    );
}
