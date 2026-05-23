import AddTransactionModal from "@/Components/AddTransactionModal";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link, usePage } from "@inertiajs/react";
import {
    CreditCard,
    History,
    LayoutDashboard,
    PieChart,
    Plus,
    User,
    Settings,
    LogOut,
    Bell,
} from "lucide-react";
import { useState } from "react";

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const { url } = usePage();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#121212] text-gray-200 antialiased">
            {/* --- DESKTOP SIDEBAR --- */}
            <aside className="hidden md:flex flex-col w-72 bg-[#1e1e1e] fixed h-full border-r border-gray-800">
                <div className="p-8">
                    <ApplicationLogo className="h-8 w-auto fill-current text-red-600" />
                </div>

                <nav className="flex-1 px-6 space-y-2">
                    <SidebarLink
                        href={route("dashboard")}
                        active={url === "/dashboard"}
                        icon={<LayoutDashboard size={22} />}
                        label="Dashboard"
                    />
                    <SidebarLink
                        href={route("transactions.index")}
                        active={url.startsWith("/transactions")}
                        icon={<History size={22} />}
                        label="History"
                    />
                    <SidebarLink
                        href={route("accounts.index")}
                        active={url.startsWith("/accounts")}
                        icon={<CreditCard size={22} />}
                        label="Accounts"
                    />
                    <SidebarLink
                        href={route("budgets.index")}
                        active={url.startsWith("/budget")}
                        icon={<PieChart size={22} />}
                        label="Budgets"
                    />
                </nav>

                {/* Desktop Profile Section (Non-Dropdown) */}
                <div className="m-6 p-4 bg-[#121212] border border-gray-800 rounded-[24px]">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-red-900/20">
                            {user.name[0].toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-black text-white truncate uppercase tracking-wider">
                                {user.name}
                            </p>
                            <p className="text-[10px] text-gray-500 truncate font-bold uppercase">
                                {user.email}
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link
                            href={route("profile.edit")}
                            className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg flex justify-center text-gray-400 transition-all"
                        >
                            <Settings size={16} />
                        </Link>
                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="flex-1 py-2 bg-red-900/10 hover:bg-red-900/20 rounded-lg flex justify-center text-red-500 transition-all"
                        >
                            <LogOut size={16} />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* --- MAIN CONTENT --- */}
            <div className="md:pl-72 flex flex-col min-h-screen">
                {/* Mobile Top Header */}
                <header className="md:hidden bg-[#121212]/80 backdrop-blur-xl border-b border-gray-800 px-6 py-5 flex justify-between items-center sticky top-0 z-40">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-xs font-black text-white">
                            {user.name[0]}
                        </div>
                        <h1 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                            {header}
                        </h1>
                    </div>
                    <Bell size={20} className="text-gray-500" />
                </header>

                <main className="flex-1 p-4 md:p-10 pb-32">{children}</main>

                {/* Floating Action Button */}
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="fixed bottom-24 right-6 w-16 h-16 bg-red-600 text-white rounded-full shadow-2xl shadow-red-900/40 flex items-center justify-center z-[60] hover:scale-110 active:scale-95 transition-all md:bottom-10 md:right-10"
                >
                    <Plus
                        size={32}
                        className={`transition-transform duration-300 ${isModalOpen ? "rotate-45" : ""}`}
                    />
                </button>

                {/* --- MOBILE BOTTOM NAV --- */}
                <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1e1e1e] border-t border-gray-800 px-2 py-4 flex justify-around items-center z-50">
                    <MobileNavLink
                        href={route("dashboard")}
                        active={url === "/dashboard"}
                        icon={<LayoutDashboard size={20} />}
                        label="Home"
                    />
                    <MobileNavLink
                        href={route("transactions.index")}
                        active={url.startsWith("/transactions")}
                        icon={<History size={20} />}
                        label="History"
                    />
                    <MobileNavLink
                        href={route("accounts.index")}
                        active={url.startsWith("/accounts")}
                        icon={<CreditCard size={20} />}
                        label="Wallets"
                    />
                    <MobileNavLink
                        href={route("budgets.index")}
                        active={url.startsWith("/budget")}
                        icon={<PieChart size={20} />}
                        label="Goals"
                    />
                    <MobileNavLink
                        href={route("profile.edit")}
                        active={url.startsWith("/profile")}
                        icon={<User size={20} />}
                        label="Profile"
                    />
                </nav>
            </div>

            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}

// Reusable Sub-components
function SidebarLink({ href, active, icon, label }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-4 px-4 py-4 rounded-[20px] transition-all duration-300 ${
                active
                    ? "bg-red-600 text-white shadow-lg shadow-red-900/20 font-bold"
                    : "text-gray-500 hover:bg-gray-800 hover:text-gray-300"
            }`}
        >
            {icon}
            <span className="text-sm uppercase tracking-widest">{label}</span>
        </Link>
    );
}

function MobileNavLink({ href, active, icon, label }) {
    return (
        <Link
            href={href}
            className={`flex flex-col items-center gap-1 flex-1 transition-all ${active ? "text-red-500" : "text-gray-600"}`}
        >
            {icon}
            <span className="text-[9px] font-black uppercase tracking-tighter">
                {label}
            </span>
        </Link>
    );
}
