export function createOrderNumber(sequence: number, date = new Date()) {
  const stamp = date.toISOString().slice(0, 10).replace(/-/g, "");
  return `${stamp}-${String(sequence).padStart(3, "0")}`;
}

export function createOrderCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let value = "";
  for (let index = 0; index < 4; index += 1) {
    value += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `JAS-${value}`;
}
