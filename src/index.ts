import { MOTIVATIONAL_PHRASES, EMOJIS } from './constants.js';

import { generateMotivationalPhrase, generateRandomEmojis } from './generator.js';

import { formatMotivationalText } from './utils.js';


type Source = {
  emojis?: string[];
  motivationalPhrases?: string[];
}

type Config = {
  minEmoji?: number;
  maxEmoji?: number;
  isMonoBouquet?: boolean;
  source?: Source;
  format?: (emoji: string, phrase: string) => string,
}

const DEFAULT_CONFIG: Required<Config> = {
  minEmoji: 5,
  maxEmoji: 8,
  isMonoBouquet: false,
  source: {
    emojis: EMOJIS,
    motivationalPhrases: MOTIVATIONAL_PHRASES,
  },
  format: formatMotivationalText,
}

const nadir = (config: Config = {}) => {
  const normalizedConfig = {
    ...DEFAULT_CONFIG,
    ...config,
    source: {
      ...DEFAULT_CONFIG.source,
      ...(config.source || {}),
    },
  };

  const {
    minEmoji,
    maxEmoji,
    isMonoBouquet,
    source,
    format,
  } = normalizedConfig;

  if (minEmoji < 0 || maxEmoji < 0) {
    throw new Error('`maxEmoji` and `minEmoji` should be more or equal to 0');
  }
  if (maxEmoji < minEmoji) {
    throw new Error('`maxEmoji` should be more or equal to `minEmoji`');
  }

  if (!Array.isArray(source.emojis)) {
    throw new Error('`source.emojis` should be a valid array`');
  }

  if (!Array.isArray(source.motivationalPhrases)) {
    throw new Error('`source.motivationalPhrases` should be a valid array`');
  }

  if (typeof format !== 'function') {
    throw new Error('`format` should be a valid function`');
  }

  const emojis = generateRandomEmojis(
    minEmoji,
    maxEmoji,
    isMonoBouquet,
    source.emojis,
  );

  const motivationalPhrase = generateMotivationalPhrase(source.motivationalPhrases);

  return format(emojis, motivationalPhrase);
}

export default nadir;
export {
  nadir,
  MOTIVATIONAL_PHRASES,
  EMOJIS,
}
