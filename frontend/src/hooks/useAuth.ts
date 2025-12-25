import {useEffect, useState} from "react";
import {jwtDecode} from "jwt-decode";

interface JwtPayload {
    id: number;
    sub: string;
    exp: number;
}

export const COFFEE_ROBOT_JWT = "COFFEE_ROBOT_JWT";

export function useAuth() {
    const [user, setUser] = useState<JwtPayload | null>(null);

    useEffect(() => {
        const token = localStorage.getItem(COFFEE_ROBOT_JWT);
        if (token) {
            try {
                // @ts-ignore
                const decoded: JwtPayload = jwtDecode(token);
                if (decoded.exp * 1000 > Date.now()) {
                    setUser(decoded);
                } else {
                    localStorage.removeItem(COFFEE_ROBOT_JWT);
                    setUser(null);
                }
            } catch (err) {
                console.error("Invalid JWT:", err);
                setUser(null);
            }
        }
    }, []);

    return user;
}
