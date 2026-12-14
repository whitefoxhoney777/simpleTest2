// Ponytail식 버전: 필요한 만큼만 쓴다. 프레임워크도, 클래스도 없다.
const RATES = { student: 0.1, senior: 0.15 };
export const finalPrice = (price, type) =>
  Math.round(price * (1 - (RATES[type] ?? 0)));
