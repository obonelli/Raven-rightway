import React, { useMemo, useState } from "react";

type Props = {
    initialEmail?: string;
    initialPassword?: string;
    loading?: boolean;
    error?: string;
    onBack: () => void;
    onSubmit: (email: string, password: string) => void;
};

export default function FormStep({
    initialEmail = "",
    initialPassword = "",
    loading = false,
    error = "",
    onBack,
    onSubmit,
}: Props) {
    const [email, setEmail] = useState(initialEmail);
    const [password, setPassword] = useState(initialPassword);
    const [showPassword, setShowPassword] = useState(false);
    const [touchedEmail, setTouchedEmail] = useState(false);
    const [touchedPassword, setTouchedPassword] = useState(false);

    const emailOk = useMemo(
        () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()),
        [email]
    );
    const passwordOk = useMemo(() => password.trim().length >= 8, [password]);
    const formOk = emailOk && passwordOk;

    return (
        <div className="grid min-h-[36rem] h-[36rem] grid-rows-[auto,1fr,auto]">
            {/* Back button */}
            <div>
                <button
                    onClick={onBack}
                    className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm border border-gray-200 hover:bg-gray-100 cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B2346]/40"
                    aria-label="Back"
                    type="button"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M15 18l-6-6 6-6"
                            stroke="#0B2346"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>

            {/* Middle section */}
            <div className="flex flex-col">
                <h1 className="text-[28px] leading-8 font-semibold text-[#0B2346]">
                    Welcome to Rightway
                </h1>
                <p className="mt-2 text-gray-500">Enter your credentials to sign in.</p>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (!formOk || loading) return;
                        onSubmit(email.trim(), password);
                    }}
                    className="mt-8 space-y-5"
                    noValidate
                >
                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            className={[
                                "w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-[#0B2346]",
                                touchedEmail && !emailOk ? "border-red-500" : "border-gray-300",
                            ].join(" ")}
                            placeholder="you@example.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => setTouchedEmail(true)}
                            autoComplete="email"
                            aria-invalid={touchedEmail && !emailOk}
                        />
                        <p
                            className={[
                                "mt-1 text-xs min-h-[1.25rem]",
                                touchedEmail && !emailOk ? "text-red-600" : "invisible",
                            ].join(" ")}
                        >
                            Enter a valid email address.
                        </p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                className={[
                                    "w-full rounded-lg border px-4 py-2 pr-10 outline-none focus:ring-2 focus:ring-[#0B2346]",
                                    touchedPassword && !passwordOk
                                        ? "border-red-500"
                                        : "border-gray-300",
                                ].join(" ")}
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onBlur={() => setTouchedPassword(true)}
                                autoComplete="current-password"
                                aria-invalid={touchedPassword && !passwordOk}
                            />
                            {/* 👁 Toggle button */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#0B2346] cursor-pointer focus:outline-none"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    // Eye open
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path d="M1.458 12C2.732 7.943 6.662 5 12 5s9.268 2.943 10.542 7c-1.274 4.057-5.204 7-10.542 7S2.732 16.057 1.458 12z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                ) : (
                                    // Eye closed
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path d="M3 3l18 18M10.73 5.08A9.998 9.998 0 0121 12c-1.274 4.057-5.204 7-10.542 7-1.401 0-2.737-.23-3.958-.65M6.53 6.53A9.965 9.965 0 003 12c1.274 4.057 5.204 7 10.542 7 1.401 0 2.737-.23 3.958-.65" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        <p
                            className={[
                                "mt-1 text-xs min-h-[1.25rem]",
                                touchedPassword && !passwordOk ? "text-red-600" : "invisible",
                            ].join(" ")}
                        >
                            Use at least 8 characters.
                        </p>
                    </div>

                    {error && (
                        <p className="text-sm text-red-600 font-medium text-center">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !formOk}
                        aria-disabled={loading || !formOk}
                        title={!formOk ? "Complete the fields correctly to continue" : ""}
                        className={[
                            "w-full rounded-full py-3 font-medium text-white transition",
                            loading || !formOk
                                ? "bg-gray-300 cursor-not-allowed opacity-70"
                                : "bg-[#0B2346] hover:bg-[#1b3773] active:bg-[#09203a] cursor-pointer",
                        ].join(" ")}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>
            </div>

            {/* Footer */}
            <div className="mt-6 text-center text-xs text-gray-500 leading-snug">
                <p>
                    Any information contained in this application is personal and
                    confidential. At no time will any of your health data be shared with
                    your employer.
                </p>
                <p className="mt-2">
                    © {new Date().getFullYear()} Raven Rightway. All rights reserved.
                </p>
            </div>
        </div>
    );
}
