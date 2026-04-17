export type GreetingOptions = {
  punctuation?: "!" | "." | "?";
};

export const greet = (name: string, options: GreetingOptions = {}): string => {
  const punctuation = options.punctuation ?? "!";
  return `Hello, ${name}${punctuation}`;
};
export default greet;