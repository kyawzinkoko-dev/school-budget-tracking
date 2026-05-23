import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { Target, AlertCircle, Save, CheckCircle2 } from "lucide-react";

export default function Index({ budgets }) {
    const { post } = useForm();

    const formatCurrency = (num) => `K ${new Intl.NumberFormat().format(num)}`;

    const handleUpdate = (catId, amount) => {
        // Only save if a valid number is entered
        if (amount === "" || amount < 0) return;

        post(
            route("budgets.store", {
                category_id: catId,
                amount: amount,
            }),
            { preserveScroll: true },
        );
    };

    return (
        <AuthenticatedLayout header="Monthly Budget">
            <Head title="Budget" />

            <div className="max-w-4xl mx-auto p-4 md:p-8 pb-32 space-y-6">
                {/* Header Summary */}
                <div className="bg-[#1e1e1e] border border-gray-800 p-8 rounded-[32px] relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-white font-black italic uppercase tracking-[0.2em] flex items-center gap-2">
                            <Target className="text-red-500" /> Monthly Plan
                        </h2>
                        <p className="text-gray-500 text-[10px] font-bold uppercase mt-1">
                            Track your spending for{" "}
                            {new Date().toLocaleString("default", {
                                month: "long",
                            })}
                        </p>
                    </div>
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-600/5 blur-3xl rounded-full"></div>
                </div>

                <div className="grid gap-4">
                    {budgets.map((item) => {
                        const percent =
                            item.limit > 0
                                ? (item.spent / item.limit) * 100
                                : 0;
                        const isOver =
                            item.spent > item.limit && item.limit > 0;

                        return (
                            <div
                                key={item.category_id}
                                className="bg-[#1e1e1e] border border-gray-800 rounded-[28px] p-6 transition-all hover:bg-[#252525]"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-white text-lg">
                                            {item.category_name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] font-black uppercase text-gray-500">
                                                Spent:{" "}
                                                <span
                                                    className={
                                                        isOver
                                                            ? "text-red-500"
                                                            : "text-white"
                                                    }
                                                >
                                                    {formatCurrency(item.spent)}
                                                </span>
                                            </span>
                                            <span className="text-[10px] font-black text-gray-700">
                                                /
                                            </span>
                                            <span className="text-[10px] font-black uppercase text-gray-500">
                                                Limit:{" "}
                                                {item.limit > 0
                                                    ? formatCurrency(item.limit)
                                                    : "No Limit"}
                                            </span>
                                        </div>
                                    </div>
                                    {item.limit > 0 &&
                                        (isOver ? (
                                            <AlertCircle
                                                className="text-red-500 animate-pulse"
                                                size={20}
                                            />
                                        ) : (
                                            <CheckCircle2
                                                className="text-green-500"
                                                size={20}
                                            />
                                        ))}
                                </div>

                                {/* PROGRESS BAR */}
                                <div className="w-full h-3 bg-black/40 rounded-full mb-6 overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-1000 rounded-full ${isOver ? "bg-red-600" : "bg-red-500"}`}
                                        style={{
                                            width: `${Math.min(percent, 100)}%`,
                                        }}
                                    ></div>
                                </div>

                                {/* BUDGET INPUT */}
                                <div className="flex items-center bg-[#121212] rounded-2xl px-4 border border-gray-800 focus-within:border-red-500/50 transition-all">
                                    <span className="text-xs font-black text-gray-600 mr-2">
                                        SET MONTHLY LIMIT:
                                    </span>
                                    <input
                                        type="number"
                                        defaultValue={item.limit || ""}
                                        placeholder="0"
                                        className="bg-transparent border-none text-white text-sm font-black w-full focus:ring-0 p-3"
                                        onBlur={(e) =>
                                            handleUpdate(
                                                item.category_id,
                                                e.target.value,
                                            )
                                        }
                                    />
                                    <Save size={16} className="text-gray-700" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
