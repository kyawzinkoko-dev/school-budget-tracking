import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage } from "@inertiajs/react";
import { ShieldCheck, UserCircle, AlertCircle, LogOut } from "lucide-react";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import DeleteUserForm from "./Partials/DeleteUserForm";

export default function Edit({ mustVerifyEmail, status }) {
    const { accounts, budgets } = usePage().props;
    return (
        <AuthenticatedLayout header="Account Settings">
            <Head title="My Profile" />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* --- 1. PROFILE HEADER CARD --- */}
                <div className="bg-[#1e1e1e] border border-gray-800 rounded-[32px] p-8 overflow-hidden relative">
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 bg-gradient-to-tr from-red-700 to-red-500 rounded-[32px] flex items-center justify-center text-4xl font-black text-white shadow-2xl mb-4">
                            {usePage().props.auth.user.name[0]}
                        </div>
                        <h2 className="text-2xl font-black italic uppercase text-white">
                            {usePage().props.auth.user.name}
                        </h2>
                        <p className="text-gray-500 font-bold text-xs uppercase tracking-widest mt-1">
                            {usePage().props.auth.user.email}
                        </p>

                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-1 gap-4 w-full mt-8">
                            <div className="bg-[#121212] p-4 rounded-2xl border border-gray-800 text-center">
                                <p className="text-xl font-black text-white">
                                    {accounts?.length || 0}
                                </p>
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">
                                    Wallets
                                </p>
                            </div>
                            {/* <div className="bg-[#121212] p-4 rounded-2xl border border-gray-800 text-center">
                                <p className="text-xl font-black text-white">
                                    {budgets?.length || 0}
                                </p>
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">
                                    Budgets
                                </p>
                            </div> */}
                        </div>
                    </div>
                    {/* Decorative Background Blob */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[80px] rounded-full"></div>
                </div>

                {/* --- 2. PERSONAL INFO --- */}
                <section className="bg-[#1e1e1e] border border-gray-800 rounded-[32px] p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <UserCircle className="text-red-500" />
                        <h3 className="text-lg font-black italic uppercase tracking-widest">
                            Personal Info
                        </h3>
                    </div>
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                    />
                </section>

                {/* --- 3. SECURITY --- */}
                <section className="bg-[#1e1e1e] border border-gray-800 rounded-[32px] p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck className="text-red-500" />
                        <h3 className="text-lg font-black italic uppercase tracking-widest">
                            Security
                        </h3>
                    </div>
                    <UpdatePasswordForm />
                </section>

                {/* --- 4. DANGER ZONE --- */}
                {/* <section className="bg-red-950/10 border border-red-900/20 rounded-[32px] p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <AlertCircle className="text-red-600" />
                        <h3 className="text-lg font-black italic uppercase tracking-widest text-red-600">
                            Danger Zone
                        </h3>
                    </div>
                    <DeleteUserForm />
                </section> */}
            </div>
        </AuthenticatedLayout>
    );
}
