/** Turns a stored decision key such as "medical_poa" into readable words. */
export function decisionLabel(key: string): string {
  return key.replace(/_/g, " ").replace(/\bpoa\b/g, "power of attorney");
}
