// The BleepLore word lists: the same ones the browser extension uses.
// Word stems to blur. Case-insensitive; also catches endings (-ing, -ed, -er, -s).
export const GRACE_BLUR_WORDS = [
  "fuck","shit","bitch","bastard","asshole","goddamn","crap","piss","dick","cock",
  "pussy","cunt","slut","whore","motherfuck","bullshit","jackass","dumbass","badass","smartass","fatass","wtf","stfu"
];
// Words that also appear in scripture. "Verse-safe" mode (on by default) leaves these alone.
export const GRACE_BLUR_SCRIPTURE = ["hell","damn","dammit","ass"];
// Normal words that start like a curse word. Never blurred.
export const GRACE_BLUR_SAFE = /^(ass(?!(es|hole\w*|hat\w*|wipe\w*)?$)\w+|hello\w*|hellen\w*|hellebore\w*|cockpit\w*|cocktail\w*|cockroach\w*|cockatoo\w*|cockatiel\w*|cockle\w*|cocky|cockier|cockiest|cockily|cockiness|cocker|cockers|cockerel\w*|cockney\w*|cockade\w*|cockatrice\w*|cockcrow\w*|cockeyed|cocksure|cockscomb\w*|cockspur\w*|dickens\w*|dickinson\w*|dickey\w*|dicker\w*|crappie\w*|crape\w*|pissarro|pussycat\w*|pussyfoot\w*|shittim|shittah|damnation)$/i;
