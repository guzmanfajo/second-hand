export function formatCurrency(amount, currency) {
    return new Intl.NumberFormat("es", {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}