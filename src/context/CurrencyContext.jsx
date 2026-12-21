import { createContext, useContext, useEffect, useState } from "react";
import { getExchangeRates } from "../services/exchangeRateService";
import { formatCurrency } from "../utils/currency";

const CurrencyContext = createContext(null);

const DEFAULT_CURRENCY = "USD";

export function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
    const [rates, setRates] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchRates() {
            try {
                setIsLoading(true);
                setError(null);

                const data = await getExchangeRates(DEFAULT_CURRENCY);

                setRates({
                    USD: 1,
                    ...data.rates,
                });
            } catch (error) {
                setError(error.message);
                console.error("Currency API error:", error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchRates();
    }, []);

    const convertPrice = (amount) => {
        const rate = rates[currency];

        if (!rate) return amount;

        return amount * rate;
    };

    const formatPrice = (amount) => {
        return formatCurrency(convertPrice(amount), currency);
    }

    const value = {
        currency,
        setCurrency,
        rates,
        isLoading,
        error,
        convertPrice,
        formatPrice,
    };

    return (
        <CurrencyContext.Provider value={value}>
            {children}
        </CurrencyContext.Provider>
    );
}

export function useCurrency() {
    const context = useContext(CurrencyContext);

    if (!context) {
        throw new Error(
            "useCurrency must be used within a CurrencyProvider"
        );
    }

    return context;
}