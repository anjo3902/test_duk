// Profanity filter utility for frontend (TypeScript)
// Mimics better_profanity: censors bad words as f***


const PROFANE_WORDS = [
  'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'piss', 'cunt', 'cock', 'pussy', 'damn', 'fag', 'slut', 'douche', 'bollocks', 'bugger', 'bloody', 'bollocks', 'arse', 'wank', 'twat', 'prick', 'crap', 'darn', 'hell', 'jerk', 'whore', 'motherfucker', 'nigger', 'nigga', 'spic', 'kike', 'chink', 'gook', 'gyp', 'tranny', 'faggot', 'retard', 'spazz', 'spastic', 'homo', 'dyke', 'queer', 'coon', 'tard', 'skank', 'slag', 'slut', 'whore', 'bimbo', 'git', 'minger', 'munter', 'nonce', 'pillock', 'scrubber', 'tosser', 'twat', 'wanker', 'yob', 'yobbo'
];
const PROFANE_SET = new Set(PROFANE_WORDS);

function isProfane(word: string): boolean {
  return PROFANE_SET.has(word.toLowerCase());
}


function censorWord(word: string): string {
  // Replace the entire word with asterisks, like movie subtitles
  return '*'.repeat(word.length);
}

export function censorProfanity(text: string): string {
  if (!text) return text;
  // Match words with optional leading/trailing punctuation, case-insensitive
  return text.replace(/\b(\w+)\b/gi, (match, word) => {
    if (isProfane(word)) {
      return censorWord(word);
    }
    return match;
  });
}
