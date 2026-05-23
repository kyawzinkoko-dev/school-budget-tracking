import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { Calendar, Filter, Search, ArrowRightLeft } from "lucide-react";

export default function Index({ transactions, stats, currentMonth }) {
    const formatCurrency = (num) => `K ${new Intl.NumberFormat().format(num)}`;

    return (
        <AuthenticatedLayout header="History">
            <Head title="Transactions" />

            <div className="max-w-4xl mx-auto p-4 pb-32 space-y-6">
                {/* FILTER BAR */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                    <div className="bg-[#1e1e1e] border border-gray-800 rounded-xl px-4 py-2 flex items-center gap-2 shrink-0">
                        <Calendar size={16} className="text-red-500" />
                        <input
                            type="month"
                            className="bg-transparent border-none text-white text-xs font-bold focus:ring-0 p-0"
                            value={currentMonth}
                            onChange={(e) =>
                                (window.location.href = route(
                                    "transactions.index",
                                    { month: e.target.value },
                                ))
                            }
                        />
                    </div>
                    <button className="bg-[#1e1e1e] border border-gray-800 rounded-xl px-4 py-2 text-xs font-bold text-gray-400 flex items-center gap-2">
                        <Filter size={16} /> Filter
                    </button>
                </div>

                {/* TRANSACTION LIST */}
                <div className="space-y-3">
                    {transactions.length > 0 ? (
                        transactions.map((t) => (
                            <div
                                key={t.id}
                                className="bg-[#1e1e1e] border border-gray-800 p-4 rounded-2xl flex justify-between items-center group transition-all hover:border-gray-600"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-gray-500 group-hover:text-red-500 transition-colors">
                                        <ArrowRightLeft size={20} />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-bold text-sm text-gray-200">
                                                {t.category?.name}
                                            </p>
                                            <span className="text-[8px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-500 uppercase font-black tracking-tighter">
                                                {t.type}
                                            </span>
                                        </div>
                                        <p className="text-[10px] text-gray-500 uppercase mt-0.5">
                                            {t.account?.name} • {t.date}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p
                                        className={`font-black text-lg ${t.type === "income" ? "text-green-500" : "text-white"}`}
                                    >
                                        {t.type === "income" ? "+" : "-"}{" "}
                                        {formatCurrency(t.amount)}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-[#1e1e1e] border-2 border-dashed border-gray-800 rounded-[32px]">
                            <p className="text-gray-600 text-sm">
                                No transactions found for this period.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
