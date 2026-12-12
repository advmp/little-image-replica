import { createHash, timingSafeEqual } from "node:crypto";

// Hash both sides to equal-length digests so timingSafeEqual never leaks the
// expected password's length through a length-mismatch exception.
export function passwordMatches(input: string, expected: string): boolean {
  const inputDigest = createHash("sha256").update(input, "utf8").digest();
  const expectedDigest = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(inputDigest, expectedDigest);
}
