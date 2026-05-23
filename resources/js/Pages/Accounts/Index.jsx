import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import {
    Landmark,
    Wallet,
    Smartphone,
    PiggyBank,
    Plus,
    Trash2,
} from "lucide-react";

export default function Index({ accounts }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: "",
        type: "bank",
        balance: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("accounts.store"), { onSuccess: () => reset() });
    };

    const getIcon = (type) => {
        switch (type) {
            case "bank":
                return <Landmark className="text-blue-500" />;
            case "cash":
                return <Wallet className="text-green-500" />;
            case "ewallet":
                return <Smartphone className="text-purple-500" />;
            default:
                return <PiggyBank className="text-red-500" />;
        }
    };

    return (
        <AuthenticatedLayout header="My Wallets">
            <Head title="Accounts" />

            <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
                {/* ACCOUNT CARDS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {accounts.map((account) => (
                        <div
                            key={account.id}
                            className="bg-[#1e1e1e] border border-gray-800 rounded-3xl p-6 shadow-xl relative group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-[#121212] rounded-2xl">
                                    {getIcon(account.type)}
                                </div>
                                <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest bg-[#121212] px-2 py-1 rounded">
                                    {account.type}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-white">
                                    {account.name}
                                </h3>
                                <p className="text-2xl font-black text-white mt-1">
                                    K{" "}
                                    {new Intl.NumberFormat().format(
                                        account.balance,
                                    )}
                                </p>
                            </div>

                            {/* Delete Action */}
                            <button
                                onClick={() =>
                                    confirm("Delete account?") &&
                                    route("accounts.destroy", account.id)
                                }
                                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-500 transition-all"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* ADD NEW ACCOUNT FORM */}
                <div className="bg-[#1e1e1e] border border-gray-800 rounded-[32px] p-8">
                    <h3 className="text-xl font-black italic uppercase tracking-widest mb-6">
                        Add New Wallet
                    </h3>
                    <form
                        onSubmit={submit}
                        className="grid grid-cols-1 md:grid-cols-4 gap-4"
                    >
                        <div className="md:col-span-2">
                            <input
                                type="text"
                                placeholder="Name (e.g. KBZ Bank, WavePay, Cash)"
                                className="w-full bg-[#121212] border-gray-800 rounded-2xl text-white p-4 focus:ring-red-500 focus:border-red-500"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                required
                            />
                        </div>
                        <select
                            className="w-full bg-[#121212] border-gray-800 rounded-2xl text-white p-4 focus:ring-red-500 focus:border-red-500"
                            value={data.type}
                            onChange={(e) => setData("type", e.target.value)}
                        >
                            <option value="bank">Bank Account</option>
                            <option value="cash">Cash / Wallet</option>
                            <option value="ewallet">
                                E-Wallet (KPay/Wave)
                            </option>
                            <option value="savings">Savings</option>
                        </select>
                        <input
                            type="number"
                            placeholder="Current Balance"
                            className="w-full bg-[#121212] border-gray-800 rounded-2xl text-white p-4 focus:ring-red-500 focus:border-red-500"
                            value={data.balance}
                            onChange={(e) => setData("balance", e.target.value)}
                            required
                        />
                        <button
                            className="md:col-span-4 w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-gray-200 transition-all shadow-xl flex items-center justify-center gap-2"
                            disabled={processing}
                        >
                            <Plus size={20} /> CREATE ACCOUNT
                        </button>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
