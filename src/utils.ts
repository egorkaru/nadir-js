export const getRandomInteger = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const getRandomElement = <T>(array: T[]) => {
  return array[Math.floor(Math.random() * array.length)];
}

export const formatMotivationalText = (emoji: string, phrase: string) => {
  if (!emoji) {
    return phrase;
  }

  return `${emoji}\n\n${phrase}`
};
