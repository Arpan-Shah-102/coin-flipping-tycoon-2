export function delayAlert(message, delay = 50) {
  setTimeout(() => {
    alert(message);
  }, delay);
}

export function moneyFormat(amount) {
  return `$${amount.toLocaleString()}`;
}