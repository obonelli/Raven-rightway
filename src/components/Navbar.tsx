import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useRouter } from "next/router";

export default function Navbar() {
    const router = useRouter();

    const logout = () => {
        localStorage.removeItem("raven_token");
        router.push("/login");
    };

    return (
        <AppBar position="static" color="inherit" elevation={0}>
            <Toolbar className="flex justify-between border-b border-gray-200">
                <div className="flex items-center space-x-2">
                    <Typography variant="h6" className="text-blue-700 font-bold">
                        Raven Rightway
                    </Typography>
                </div>
                <Button onClick={logout} variant="outlined" size="small">
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    );
}
