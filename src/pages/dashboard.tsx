import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "@/lib/api";
import Navbar from "@/components/Navbar";
import { CircularProgress, Card, Typography } from "@mui/material";

export default function Dashboard() {
    const router = useRouter();
    const [policies, setPolicies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("raven_token");
        if (!token) {
            router.push("/login");
            return;
        }

        api.get("/insurance")
            .then((res) => setPolicies(res.data || []))
            .catch(() => console.error("Error loading policies"))
            .finally(() => setLoading(false));
    }, []);

    if (loading)
        return (
            <div className="flex items-center justify-center h-screen">
                <CircularProgress />
            </div>
        );

    return (
        <>
            <Navbar />
            <div className="p-8">
                <Typography variant="h5" className="mb-4 font-semibold text-gray-800">
                    Insurance Policies
                </Typography>
                {policies.length === 0 ? (
                    <p>No policies found.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {policies.map((p, i) => (
                            <Card key={i} className="p-4 shadow-sm border border-gray-100">
                                <Typography variant="subtitle1">{p.name || "Unnamed Policy"}</Typography>
                                <p className="text-sm text-gray-500">{p.type}</p>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
