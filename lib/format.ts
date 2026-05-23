export const formatPrice = (price: number): string =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(price);

export const formatRating = (rating: number): string =>
  rating.toFixed(1).replace(".", ",");
