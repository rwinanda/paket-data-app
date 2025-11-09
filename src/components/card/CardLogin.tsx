import { useState } from "react";
import { LoginAPI } from "../../services/userService"
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../redux/store";
import { useNavigate } from "react-router-dom";
import { setUser } from "../../redux/slice/authSlice";

const CardLogin = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        if (!email || !password) {
            setError("Please fill in all fields");
            setIsLoading(false);
            return;
        }

        if (!email.includes("@")) {
            setError("Please enter a valid email address");
            setIsLoading(false);
            return;
        }

        try {
            const res = await LoginAPI(email);

            if (res.length > 0) {
                const user = res[0];
                dispatch(setUser(user));
                
                setTimeout(() => {
                    navigate("/", { replace: true });
                }, 2000);
            } else {
                setError("Email or password are incorrect");
            }
        } catch (err) {
            console.error(err);
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleLogin}
            className="flex flex-col w-100 h-100 bg-[#1f1f25] text-white px-4 py-8 rounded-lg outline outline-white gap-2 ">
            <h1 className="text-3xl font-bold text-center mb-8 text-white dark:text-zinc-50">
                Login
            </h1>
            <div>
                <label
                    htmlFor="email"
                    className="font-semibold text-[16px]"
                >
                    Masukkan Email
                </label>
                <input
                    className="bg-white w-full px-2 py-2 rounded-2xl text-black" placeholder="example@gmail.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                />
            </div>

            <div>
                <label
                    htmlFor="password"
                    className="font-semibold text-[16px]"
                >
                    Masukkan Password
                </label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white w-full px-2 py-2 rounded-2xl text-black"
                    disabled={isLoading}
                />
            </div>

            {error && (
                <div className="text-red-400 rounded-lg text-sm transition">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={isLoading}
                className="mt-12 flex text-white font-bold text-xl bg-gray-500 hover:bg-gray-700 p-2 rounded-lg items-center justify-center"
            >
                {isLoading ? 'Logging in...' : 'LOGIN'}
            </button>
        </form>
    )
}

export default CardLogin