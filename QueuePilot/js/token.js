export const services = [
  "General Enquiry",
  "Document Verification",
  "Fee Assistance",
];
export function token(category, sequence, now) {
  if (!services.includes(category)) throw Error("Select a valid service.");
  return {
    id: crypto.randomUUID(),
    number: "A" + String(sequence).padStart(3, "0"),
    category,
    created: now,
    counter: null,
    status: "WAITING",
    start: null,
    end: null,
  };
}
