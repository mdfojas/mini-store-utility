// Test utilities and helpers

export const delay = async (ms: number = 1000): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

export const suiteName = (name: string): string => {
  return `[Integration] ${name}`;
};
