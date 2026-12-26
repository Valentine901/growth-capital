// import { useContext, createContext, useState, useEffect, useCallback } from "react";
// import { APIInvest } from "../../constants/API"

// const AuthContext = createContext();

// const InvestAuthProvider = ({ children }) => {
//     const [plans, setPlans] = useState([])
//     const [withdrawals, setWithdrawals] = useState([]);
//     const [completedWithdrawals, setCompletedWithdrawals] = useState([]);
//     const [wallet, setWallet] = useState(null);
//     const [investments, setInvestments] = useState([]);
//     const [profits, setProfits] = useState([]);
//     const [totalReferrals, setTotalReferrals] = useState(0);
//     const [totalCommission, setTotalCommission] = useState(0);
//     const [referredUsers, setReferredUsers] = useState([]);
//     const [userData, setUserData] = useState(() => {
//         const savedUser = localStorage.getItem("invest_user");
//         if (savedUser) {
//             try {
//                 return JSON.parse(savedUser);
//             } catch (error) {
//                 return null;
//             }
//         } else {
//             return null;
//         }
//     });
//     const [errorMessage, setErrorMessage] = useState("");
//     const [loading, setLoading] = useState(true);

//     // wallet logic
//     const handleFetchUserWallet = async () => {
//         setLoading(false);
//         try {
//             const response = await APIInvest.get("/wallets/user-wallet");
//             setWallet(response.data);
//         } catch (error) {
//             console.log(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // referral handler 
//     const handleFetchTotalReferral = async () => {
//         setLoading(true);
//         setErrorMessage("");

//         try {
//             const response = await APIInvest.get("/referrals/count")
//             setTotalReferrals(response.data)
//             console.log(response.data)
//         } catch (error) {
//             console.log(error.response.data.detail)
//             setErrorMessage(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // commission handler 
//     const handleFetchTotalCommission = async () => {
//         setLoading(true);
//         setErrorMessage("");

//         try {
//             const response = await APIInvest.get("/commission/secured/total-commission/")
//             const commissionData = response.data
//             console.log(commissionData)
//             setTotalCommission(response.data)

//         } catch (error) {
//             console.log(error.response.data.detail)
//             setErrorMessage(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // referredUser handler 
//     const handleFetchReferredUsers = async () => {
//         setLoading(true);
//         setErrorMessage("");

//         try {
//             const response = await APIInvest.get("/commission/secured/referred-user/")
//             setReferredUsers(response.data)

//         } catch (error) {
//             console.log(error.response.data.detail)
//             setErrorMessage(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // profit handler
//     const handleFetchUserProfits = async () => {
//         setLoading(false);
//         try {
//             const response = await APIInvest.get("/profits/");
//             setProfits(response.data);
//             console.log(response.data);
//         } catch (error) {
//             console.log(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // investment handler
//     const handleFetchUserInvestments = async () => {
//         setLoading(false);
//         try {
//             let type = "investment"
//             const response = await APIInvest.get(`/transactions/transaction-type/${type}`);
//             setInvestments(response.data);
//         } catch (error) {
//             console.log(error.response.data.detail)
//         } finally {
//             setLoading(false);
//         }
//     }

//     // user withdrawal handler
//     const handleFetchUserCompletedWithdrawals = async () => {
//         setLoading(true);
//         setErrorMessage("");
//         try {
//             const response = await APIInvest.get("/withdrawals/completed")
//             console.log(response.data);
//             setCompletedWithdrawals(Array.isArray(response.data) ? response.data : []);

//         } catch (error) {
//             handleAxiosError(error);
//         } finally {
//             setLoading(false)
//         }
//     }

//     const handleFetchUserWithdrawals = async () => {
//         setLoading(true);
//         setErrorMessage("");
//         try {
//             const response = await APIInvest.get("/withdrawals/")
//             setWithdrawals(response.data);

//         } catch (error) {
//             handleAxiosError(error);
//         } finally {
//             setLoading(false)
//         }
//     }

//     const handleFetchPlans = async () => {
//         setLoading(true);
//         setErrorMessage("");
//         try {
//             const response = await APIInvest.get("/plans/")
//             setPlans(response.data);
//         } catch (error) {
//             handleAxiosError(error);
//         } finally {
//             setLoading(false)
//         }
//     }

//     const RefreshToken = useCallback(async () => {
//         setLoading(true);
//         try {

//             const response = await APIInvest.get("/investment/refresh-token");

//             if (userData) {
//                 const updatedUser = {
//                     ...userData,
//                     access_token_expires_at: response.data.access_token_expires_at
//                 };
//                 SaveUserData(updatedUser);
//                 setUserData(updatedUser);
//             }
//             return response.data;
//         } catch (error) {
//             // setUserData(null);
//             // localStorage.removeItem("invest_user")
//             throw error;
//         } finally {
//             setLoading(false);
//         }
//     }, [])

//     const SaveUserData = useCallback((data) => {
//         localStorage.setItem("invest_user", JSON.stringify(data));
//         setUserData(data);
//     }, []);

//     const handleAxiosError = (error, fallbackMessage) => {
//         if (error.response?.data?.detail) {
//             setErrorMessage(error.response.data.detail);
//         } else if (error.request) {
//             setErrorMessage("No response from server, Check your network")
//         } else {
//             setErrorMessage(fallbackMessage);
//         }
//     }

//     const getCurrentUser = useCallback(async () => {
//         setErrorMessage("");
//         setLoading(true);
//         try {
//             const response = await APIInvest.get("/investment/me");
//             setUserData(response.data);
//             SaveUserData(response.data);
//             return response.data;

//         } catch (error) {
//             // setUserData(null)
//             // localStorage.removeItem("invest_user");
//             handleAxiosError(error, "Failed to authenticate session");
//         } finally {
//             setLoading(false);
//         }
//     }, []);


//     const logout = async () => {
//         try {
//             await APIInvest.post("/investment/logout");
//             setUserData(null)
//             localStorage.removeItem("invest_user")
//         } catch (err) {
//             console.log(err.response?.data?.detail ?? "Could not reach server")
//         }
//     }



//     useEffect(() => {
//         const responseInterceptor = APIInvest.interceptors.response.use(
//             // if success, continue smoothly with app
//             (response) => response,

//             // if error, check and know if token expires
//             async (error) => {
//                 const originalRequest = error.config;
//                 // copy the original request and check if error is 401 or  user already tried the original request
//                 if (error.response?.status === 401 && !originalRequest._retry) {
//                     // check if user was tryimg to access loginor refresh-token endpint unauthorized
//                     if (originalRequest.url.includes("/investment/user-login") || originalRequest.url.includes("/investment/refresh-token")) {
//                         // send them normal 401 error not authorized
//                         return Promise.reject(error);
//                     }
//                     // if user haven't tried original request, let them try
//                     originalRequest._retry = true;
//                     originalRequest.baseURL = APIInvest.defaults.baseURL;
//                     try {
//                         // create new access toke
//                         await RefreshToken();
//                         // retry their original request
//                         return API(originalRequest);
//                     } catch (refreshError) {
//                         return Promise.reject(refreshError);
//                     }
//                 }
//                 return Promise.reject(error);
//             }
//         );

//         return () => {
//             APIInvest.interceptors.response.eject(responseInterceptor)
//         }
//     }, [RefreshToken])

//     useEffect(() => {
//         getCurrentUser;
//         handleFetchTotalReferral();
//         handleFetchTotalCommission();
//         handleFetchReferredUsers()
//     }, [])

//     useEffect(() => {
//         if (!userData?.id) return;
//         handleFetchPlans();
//         handleFetchUserWallet();
//         handleFetchUserProfits();
//         handleFetchUserInvestments();
//         handleFetchUserCompletedWithdrawals();
//         handleFetchUserWithdrawals();
//     }, [userData?.id])



//     return (
//         <AuthContext.Provider value={{ errorMessage, loading, userData, getCurrentUser, SaveUserData, handleAxiosError, plans, handleFetchPlans, wallet, withdrawals, investments, profits, completedWithdrawals, handleFetchUserCompletedWithdrawals, handleFetchUserProfits, handleFetchUserWallet, handleFetchUserWithdrawals, handleFetchUserInvestments, logout, totalReferrals, totalCommission, referredUsers }}>
//             {children}
//         </AuthContext.Provider>
//     )

// }


// export default InvestAuthProvider;
// export const useInvestAuth = () => {
//     const context = useContext(AuthContext);
//     if (!context) {
//         throw new Error("useAuth must be used within an AuthProvider")
//     }

//     return context;
// };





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
    }, [userData?.id]);

    return (
        <AuthContext.Provider value={{
            errorMessage, loading, userData, getCurrentUser, SaveUserData, handleAxiosError, logout,
            plans, wallet, withdrawals, completedWithdrawals, investments, profits,
            totalReferrals, totalCommission, referredUsers,
            handleFetchPlans, handleFetchUserWallet, handleFetchUserProfits, handleFetchUserInvestments,
            handleFetchUserWithdrawals, handleFetchUserCompletedWithdrawals,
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