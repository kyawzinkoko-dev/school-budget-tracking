import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { TrendingUp, TrendingDown, Wallet, ChevronRight } from "lucide-react";

export default function Dashboard({ stats, recentTransactions }) {
    const formatCurrency = (num) => `K ${new Intl.NumberFormat().format(num)}`;

    return (
        <AuthenticatedLayout header="Dashboard">
            <Head title="Dashboard" />

            <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
                {/* HERO BALANCE CARD */}
                <div className="bg-gradient-to-br from-[#1e1e1e] to-[#161616] border border-gray-800 rounded-[32px] p-8 relative overflow-hidden shadow-2xl">
                    <div className="relative z-10">
                        <span className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">
                            Total Balance
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white mt-2 tracking-tight">
                            {formatCurrency(stats.totalBalance)}
                        </h2>
                    </div>
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-600/10 blur-[80px] rounded-full"></div>
                </div>

                {/* MINI STATS */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#1e1e1e] border border-gray-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="p-2 bg-green-500/10 rounded-xl text-green-500">
                            <TrendingDown size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase font-black">
                                Income
                            </p>
                            <p className="text-lg font-bold text-green-500">
                                {formatCurrency(stats.monthlyIncome)}
                            </p>
                        </div>
                    </div>
                    <div className="bg-[#1e1e1e] border border-gray-800 p-5 rounded-2xl flex items-center gap-4">
                        <div className="p-2 bg-red-500/10 rounded-xl text-red-500">
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase font-black">
                                Expense
                            </p>
                            <p className="text-lg font-bold text-red-500">
                                {formatCurrency(stats.monthlyExpense)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* RECENT ACTIVITY */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center px-1">
                        <h3 className="text-lg font-bold text-white">
                            Recent Activity
                        </h3>
                        <Link
                            href={route("transactions.index")}
                            className="text-red-500 text-xs font-black uppercase flex items-center gap-1"
                        >
                            See All <ChevronRight size={14} />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {recentTransactions.map((t) => (
                            <div
                                key={t.id}
                                className="bg-[#1e1e1e]/50 border border-gray-800/50 p-4 rounded-2xl flex justify-between items-center"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                                        <Wallet size={18} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-gray-200">
                                            {t.category?.name}
                                        </p>
                                        <p className="text-[10px] text-gray-500 uppercase font-medium">
                                            {t.account?.name}
                                        </p>
                                    </div>
                                </div>
                                <p
                                    className={`font-black ${t.type === "income" ? "text-green-500" : "text-white"}`}
                                >
                                    {t.type === "income" ? "+" : "-"}{" "}
                                    {formatCurrency(t.amount)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
