export const formatDate = (dateString: string): string =>
  new Date(dateString).toLocaleDateString();

export const formatCurrency = (amount: number): string =>
  `$${amount.toFixed(2)}`;
