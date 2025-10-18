import { expect, test } from 'vitest'
import { nadir } from '../src'


test('format', () => {
  const emojiOnly = nadir({
    format(emoji, phrase) {
      return emoji;
    },
  });

  const [emoji] = emojiOnly.split('\n');

  expect(emojiOnly).toBe(emoji);

  const phraseOnly = nadir({
    format(emoji, phrase) {
      return phrase;
    },
  });

  const [phrase] = phraseOnly.split('\n');

  expect(phraseOnly).toBe(phrase)
});

test('custom sources', () => {
  const emojis = ['1', '2'];
  const motivationalPhrases = ['3', '4'];

  const result = nadir({ 
    source: { emojis, motivationalPhrases },
    format(emoji, phrase) {
      return `${emoji} ${phrase}`;
    },
  });

  const [emoji, phrase] = result.split(' ');

  expect(emoji[0]).oneOf(emojis);
  expect(phrase).oneOf(motivationalPhrases);
})

test('isMonoBouquet', () => {
  const EMOJIS = [
    '🌸', '🌺'
  ];
  
  const emoji = nadir({ 
    minEmoji: 1,
    maxEmoji: 1,
    isMonoBouquet: true,
    source: { emojis: EMOJIS },
    format(emoji) {
      return emoji;
    },
  });

  expect(emoji).oneOf(EMOJIS);
})

test('minEmoji and maxEmoji', () => {
  const EMOJIS = [
    '🌸',
  ];
  
  const emoji = nadir({ 
    minEmoji: 2,
    maxEmoji: 8,
    source: { emojis: EMOJIS },
    format(emoji) {
      return emoji;
    },
  });

  const zeroEmoji = nadir({
    minEmoji: 0,
    maxEmoji: 0,
    format(emoji) {
      return emoji;
    },
  });

  expect(emoji).length.greaterThanOrEqual(2 * EMOJIS[0].length).lessThanOrEqual(8 * EMOJIS[0].length);
  expect(zeroEmoji).lengthOf(0);
  expect(() => nadir({ minEmoji: 10, maxEmoji: 4})).toThrowError('`maxEmoji` should be more or equal to `minEmoji`');
  expect(() => nadir({ minEmoji: -1, maxEmoji: 0})).toThrowError('`maxEmoji` and `minEmoji` should be more or equal to 0');
  expect(() => nadir({ minEmoji: -10, maxEmoji: -5})).toThrowError('`maxEmoji` and `minEmoji` should be more or equal to 0');
  expect(() => nadir({ minEmoji: -10, maxEmoji: -50})).toThrowError('`maxEmoji` and `minEmoji` should be more or equal to 0');
})

