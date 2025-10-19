import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
    const router = useRouter();
    useEffect(() => {
        const token = localStorage.getItem("raven_token");
        router.push(token ? "/dashboard" : "/login");
    }, []);
    return null;
}
