import { useEffect } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import { Loader2, LockKeyhole, Mail } from "lucide-react";

// Shadcn Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset("password");
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route("login"));
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black p-4">
            <Head title="Business Login" />

            <Card className="w-full max-w-md border-slate-800 bg-slate-900/50 backdrop-blur-xl text-slate-50 shadow-2xl">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight text-center">
                        Welcome Back
                    </CardTitle>
                    <CardDescription className="text-center text-slate-400">
                        Enter your credentials to access the budget system
                    </CardDescription>
                </CardHeader>

                <form onSubmit={submit}>
                    <CardContent className="grid gap-4">
                        {status && (
                            <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
                                {status}
                            </div>
                        )}

                        {/* Email Field */}
                        <div className="grid gap-2">
                            <Label htmlFor="email" className="text-slate-300">
                                Email Address
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@business.com"
                                    value={data.email}
                                    className="pl-10 bg-slate-950 border-slate-800 focus-visible:ring-slate-700 text-slate-200"
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    required
                                />
                            </div>
                            {errors.email && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="password"
                                    name="Password"
                                    className="text-slate-300"
                                >
                                    Password
                                </Label>
                                {canResetPassword && (
                                    <Link
                                        href={route("password.request")}
                                        className="text-xs text-slate-500 hover:text-slate-200 transition-colors"
                                    >
                                        Forgot?
                                    </Link>
                                )}
                            </div>
                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    className="pl-10 bg-slate-950 border-slate-800 focus-visible:ring-slate-700 text-slate-200"
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    required
                                />
                            </div>
                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="remember"
                                checked={data.remember}
                                onCheckedChange={(checked) =>
                                    setData("remember", checked)
                                }
                                className="border-slate-700 data-[state=checked]:bg-slate-200 data-[state=checked]:text-slate-900"
                            />
                            <label
                                htmlFor="remember"
                                className="text-sm text-slate-400 cursor-pointer select-none"
                            >
                                Keep me logged in
                            </label>
                        </div>
                    </CardContent>

                    <CardFooter>
                        <Button
                            type="submit"
                            className="w-full bg-slate-100 text-slate-900 hover:bg-slate-200 font-semibold h-11 transition-all"
                            disabled={processing}
                        >
                            {processing ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
