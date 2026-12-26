// "Titel – Interpret". Weitere Jahre einfach als neue Zeile ergänzen.
export const SONGS = {
  2000: ['Oops!... I Did It Again – Britney Spears', 'The Real Slim Shady – Eminem', 'Stan – Eminem feat. Dido', "It's My Life – Bon Jovi", 'Bye Bye Bye – *NSYNC', 'Who Let the Dogs Out – Baha Men', 'Yellow – Coldplay', 'Ms. Jackson – OutKast', 'Music – Madonna', "I'm Outta Love – Anastacia"],
  2001: ['In the End – Linkin Park', "Can't Get You Out of My Head – Kylie Minogue", 'Whenever, Wherever – Shakira', 'Survivor – Destiny’s Child', "Fallin' – Alicia Keys", 'Clint Eastwood – Gorillaz', 'How You Remind Me – Nickelback', 'Lady Marmalade – Christina Aguilera, Lil’ Kim, Mýa, P!nk', 'Drops of Jupiter – Train', 'Hero – Enrique Iglesias'],
  2002: ['Lose Yourself – Eminem', 'Without Me – Eminem', 'Complicated – Avril Lavigne', 'Hot in Herre – Nelly', 'The Ketchup Song – Las Ketchup', 'Mensch – Herbert Grönemeyer', 'A Thousand Miles – Vanessa Carlton', 'Cry Me a River – Justin Timberlake', 'By the Way – Red Hot Chili Peppers', 'Dirrty – Christina Aguilera'],
};
export const YEARS = Object.keys(SONGS);

export const allVoted = (players, votes) =>
  Object.keys(players).length > 0 && Object.keys(players).every(id => id in votes);

// Liefert [{ song, names }] für jeden Song, meiste Stimmen zuerst.
export const tally = (songs, players, votes) =>
  songs
    .map((song, i) => ({ song, names: Object.keys(votes).filter(id => votes[id] === i).map(id => players[id] ?? '?') }))
    .sort((a, b) => b.names.length - a.names.length);
