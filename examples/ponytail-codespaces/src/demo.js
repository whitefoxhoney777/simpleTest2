import { finalPrice as overbuilt } from "./overbuilt.js";
import { finalPrice as ponytail } from "./ponytail.js";

for (const type of ["student", "senior", "guest"]) {
  console.log(type, overbuilt(10000, type), ponytail(10000, type));
}
console.log("같은 결과, 훨씬 적은 코드.");
