import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "@/lib/api";
import Carousel, { SlideItem } from "@/components/onboarding/Carousel";
import FormStep from "@/components/onboarding/FormStep";

/**
 * Fixed card, same outer size for both steps.
 */
export default function Login() {
    const router = useRouter();

    // 0 = carousel, 1 = form
    const [step, setStep] = useState<0 | 1>(0);

    // form state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // if already logged in
    useEffect(() => {
        const token = localStorage.getItem("raven_token");
        if (token) router.replace("/dashboard");
    }, [router]);

    const slides: SlideItem[] = [
        {
            image: { src: "/onboarding/welcome.svg" },
            title: "Welcome to Rightway",
            subtitle: "Your guide to improving your health.",
        },
        {
            image: { src: "/onboarding/doctor.png" },
            title: "Looking for a doctor?",
            subtitle: "We help you find the best doctor and book your appointment.",
        },
        {
            image: { src: "/onboarding/bill.png" },
            title: "Questions about a bill?",
            subtitle: "If something looks wrong, we'll dispute it for you.",
        },
        {
            image: { src: "/onboarding/help.png" },
            title: "Need help now?",
            subtitle:
                "Rightway is like having a doctor in your family. Chat with us today.",
        },
    ];

    async function doLogin(credsEmail: string, credsPassword: string) {
        setLoading(true);
        setError("");
        try {
            const { data } = await api.post("/auth/login", {
                email: credsEmail,
                password: credsPassword,
            });
            const token = data?.access_token || data?.token;
            if (!token) {
                setError("Unexpected response from server.");
                return;
            }
            localStorage.setItem("raven_token", token);
            router.push("/dashboard");
        } catch {
            setError("Invalid email or password.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
            <div
                className={[
                    "w-full bg-white",
                    "max-w-[31.25rem] rounded-[2.75rem]",
                    "shadow-[0_8px_30px_rgba(0,0,0,0.06)]",
                    "p-[2.5rem] pb-[1.625rem]",
                ].join(" ")}
            >
                {step === 0 && (
                    <Carousel
                        slides={slides}
                        autoMs={5000}
                        onStart={() => setStep(1)}
                        startText="Get started"
                    />
                )}

                {step === 1 && (
                    <FormStep
                        initialEmail={email}
                        initialPassword={password}
                        loading={loading}
                        error={error}
                        onBack={() => setStep(0)}
                        onSubmit={(e, p) => {
                            setEmail(e);
                            setPassword(p);
                            doLogin(e, p);
                        }}
                    />
                )}
            </div>
        </div>
    );
}
