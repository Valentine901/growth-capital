
import { useContext, createContext, useState, useEffect, useCallback, useRef } from "react";
import { APIInvest } from "../../constants/API";

const AuthContext = createContext();
const STORAGE_KEY = "invest_user";
const NO_REFRESH_URLS = ["/investment/user-login", "/investment/refresh-token"];

const getErrorMessage = (error, fallback = "Something went wrong") => {
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) return detail.map((d) => d.msg).join(", ");
    if (error.request && !error.response) return "No response from server, check your network";
    return fallback;
};

const getSavedUser = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
        return null;
    }
};

const asArray = (value) => (Array.isArray(value) ? value : []);

const InvestAuthProvider = ({ children }) => {
    const [plans, setPlans] = useState([]);
    const [withdrawals, setWithdrawals] = useState([]);
    const [completedWithdrawals, setCompletedWithdrawals] = useState([]);
    const [wallet, setWallet] = useState(null);
    const [investments, setInvestments] = useState([]);
    const [profits, setProfits] = useState([]);
    const [totalReferrals, setTotalReferrals] = useState(0);
    const [totalCommission, setTotalCommission] = useState(0);
    const [referredUsers, setReferredUsers] = useState([]);
    const [giftcards, setGiftcards] = useState([]);
    const [userData, setUserData] = useState(getSavedUser);
    const [errorMessage, setErrorMessage] = useState("");
    const [pending, setPending] = useState(0);
    const [authChecked, setAuthChecked] = useState(false);
    const refreshRequest = useRef(null);

    const loading = !authChecked || pending > 0;

    const handleAxiosError = useCallback((error, fallback) => {
        setErrorMessage(getErrorMessage(error, fallback));
    }, []);

    // session
    const SaveUserData = useCallback((data) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setUserData(data);
    }, []);

    const clearSession = useCallback(() => {
        localStorage.removeItem(STORAGE_KEY);
        setUserData(null);
        setPlans([]);
        setWithdrawals([]);
        setCompletedWithdrawals([]);
        setWallet(null);
        setInvestments([]);
        setProfits([]);
        setGiftcards([]);
        setTotalReferrals(0);
        setTotalCommission(0);
        setReferredUsers([]);
    }, []);

    const RefreshToken = useCallback(async () => {
        try {
            const { data } = await APIInvest.get("/investment/refresh-token");
            setUserData((user) => {
                if (!user) return user;
                const updated = { ...user, access_token_expires_at: data.access_token_expires_at };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
                return updated;
            });
            return data;
        } catch (error) {
            if (error.response?.status === 401) clearSession();
            throw error;
        }
    }, [clearSession]);

    const getCurrentUser = useCallback(async () => {
        setErrorMessage("");
        try {
            const { data } = await APIInvest.get("/investment/me");
            SaveUserData(data);
            return data;
        } catch (error) {
            if (error.response?.status === 401) clearSession();
            else handleAxiosError(error, "Failed to authenticate session");
        } finally {
            setAuthChecked(true);
        }
    }, [SaveUserData, clearSession, handleAxiosError]);

    const logout = async () => {
        try {
            await APIInvest.post("/investment/logout");
            clearSession();
        } catch (error) {
            handleAxiosError(error, "Couldn't log out");
        }
    };

    // data fetching
    const request = async (url, onSuccess, fallback) => {
        setPending((n) => n + 1);
        try {
            const { data } = await APIInvest.get(url);
            onSuccess(data);
        } catch (error) {
            handleAxiosError(error, fallback);
        } finally {
            setPending((n) => n - 1);
        }
    };
    
    const handleFetchPlans = () =>
        request("/plans/", (d) => setPlans(asArray(d)), "Couldn't load plans");
    const handleFetchGiftcards = () => {
        request("/tesla/giftcards", (d) => setGiftcards(asArray(d)), "Couldn't load giftcards");
    }
    const handleFetchUserWallet = () =>
        request("/wallets/user-wallet", setWallet, "Couldn't load wallet");
    const handleFetchUserProfits = () =>
        request("/profits/", (d) => setProfits(asArray(d)), "Couldn't load profits");
    const handleFetchUserInvestments = () =>
        request("/transactions/transaction-type/investment", (d) => setInvestments(asArray(d)), "Couldn't load investments");
    const handleFetchUserWithdrawals = () =>
        request("/withdrawals/", (d) => setWithdrawals(asArray(d)), "Couldn't load withdrawals");
    const handleFetchUserCompletedWithdrawals = () =>
        request("/withdrawals/completed", (d) => setCompletedWithdrawals(asArray(d)), "Couldn't load withdrawals");
    const handleFetchTotalReferral = () =>
        request("/referrals/count", setTotalReferrals, "Couldn't load referrals");
    const handleFetchTotalCommission = () =>
        request("/commission/secured/total-commission/", setTotalCommission, "Couldn't load commission");
    const handleFetchReferredUsers = () =>
        request("/commission/secured/referred-user/", (d) => setReferredUsers(asArray(d)), "Couldn't load referred users");

    // refresh the token on 401, then retry once
    useEffect(() => {
        const interceptor = APIInvest.interceptors.response.use(
            (response) => response,
            async (error) => {
                const original = error.config;
                const canRetry =
                    error.response?.status === 401 &&
                    !original._retry &&
                    !NO_REFRESH_URLS.some((url) => original.url.includes(url));

                if (!canRetry) return Promise.reject(error);
                original._retry = true;

                // parallel 401s share one refresh call
                refreshRequest.current ??= RefreshToken().finally(() => {
                    refreshRequest.current = null;
                });
                await refreshRequest.current;
                return APIInvest(original);
            }
        );
        return () => APIInvest.interceptors.response.eject(interceptor);
    }, [RefreshToken]);

    useEffect(() => {
        getCurrentUser();
    }, [getCurrentUser]);

    useEffect(() => {
        if (!userData?.id) return;
        setErrorMessage("");
        handleFetchPlans();
        handleFetchUserWallet();
        handleFetchUserProfits();
        handleFetchUserInvestments();
        handleFetchUserWithdrawals();
        handleFetchUserCompletedWithdrawals();
        handleFetchTotalReferral();
        handleFetchTotalCommission();
        handleFetchReferredUsers();
        handleFetchGiftcards();
    }, [userData?.id]);

    return (
        <AuthContext.Provider value={{
            errorMessage, loading, userData, getCurrentUser, SaveUserData, handleAxiosError, logout,
            plans, wallet, withdrawals, completedWithdrawals, investments, profits,
            totalReferrals, totalCommission, referredUsers, giftcards,
            handleFetchPlans, handleFetchUserWallet, handleFetchUserProfits, handleFetchUserInvestments,
            handleFetchUserWithdrawals, handleFetchUserCompletedWithdrawals, handleFetchGiftcards
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export default InvestAuthProvider;

export const useInvestAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useInvestAuth must be used within InvestAuthProvider");
    }
    return context;
};