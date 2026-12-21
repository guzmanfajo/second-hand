const API_URL = "https://api.frankfurter.dev/v2";

export async function getExchangeRates(base = "USD") {
    const response = await fetch(
        `${API_URL}/rates?base=${base}`
    );

    if (!response.ok) {
        throw new Error(
            `Failed to fetch exchange rates: ${response.status}`
        );
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No exchange rates available.");
    }

    const rates = Object.fromEntries(
        data.map(({ quote, rate }) => [quote, rate])
    );

    return {
        base,
        rates,
        date: data[0].date,
    };
}