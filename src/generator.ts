import { getRandomInteger, getRandomElement } from "./utils"

export const generateRandomEmojis = (min: number, max: number, isMono: boolean, emojis: string[]) => {
  const count = getRandomInteger(min, max);

  if (isMono) {
    const emoji = getRandomElement(emojis);

    return emoji.repeat(count);
  }

  return [...Array(count)]
    .map(() => getRandomElement(emojis))
    .join('');
}

export const generateMotivationalPhrase = (motivationalPhrases: string[]) => {
  return getRandomElement(motivationalPhrases);
}
