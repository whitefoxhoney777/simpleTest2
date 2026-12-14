// 일부러 과하게 만든 버전: 작은 문제에 클래스와 설정 객체를 잔뜩 붙였다.
export class DiscountPolicyFactory {
  static create(type) {
    if (type === "student") return new StudentDiscountPolicy();
    if (type === "senior") return new SeniorDiscountPolicy();
    return new NoDiscountPolicy();
  }
}
class StudentDiscountPolicy { rate() { return 0.1; } }
class SeniorDiscountPolicy { rate() { return 0.15; } }
class NoDiscountPolicy { rate() { return 0; } }
export function finalPrice(price, type) {
  const policy = DiscountPolicyFactory.create(type);
  return Math.round(price * (1 - policy.rate()));
}
