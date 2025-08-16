// Profanity filter utility for frontend (TypeScript)
// Mimics better_profanity: censors bad words as f***

const PROFANE_WORDS = [
  // Add more words as needed
  'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'piss', 'cunt', 'cock', 'pussy', 'damn', 'fag', 'slut', 'douche', 'bollocks', 'bugger', 'bloody', 'bollocks', 'arse', 'wank', 'twat', 'prick', 'crap', 'darn', 'hell', 'jerk', 'whore', 'motherfucker', 'nigger', 'nigga', 'spic', 'kike', 'chink', 'gook', 'gyp', 'tranny', 'faggot', 'retard', 'spazz', 'spastic', 'homo', 'dyke', 'queer', 'coon', 'tard', 'skank', 'slag', 'slut', 'whore', 'bimbo', 'git', 'minger', 'munter', 'nonce', 'pillock', 'scrubber', 'tosser', 'twat', 'wanker', 'yob', 'yobbo'
];

function censorWord(word: string): string {
  if (word.length <= 1) return '*';
  return word[0] + '*'.repeat(word.length - 2) + word[word.length - 1];
}

export function censorProfanity(text: string): string {
  if (!text) return text;
  const regex = new RegExp(`\b(${PROFANE_WORDS.join('|')})\b`, 'gi');
  return text.replace(regex, (match) => {
    // Always censor as f*** for 'fuck', else use censorWord
    if (/^f\w{2,}k$/i.test(match)) return 'f***';
    return censorWord(match);
  });
}
