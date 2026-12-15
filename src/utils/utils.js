export function delayAlert(message, delay = 50) {
  setTimeout(() => {
    alert(message);
  }, delay);
}

export function moneyFormat(amount) {
  if (isNaN(amount)) {
    return amount;
  }
  return `$${amount.toLocaleString()}`;
}