var sentences = [
  `"Be yourself; everyone else is already taken."
   `,
  `"People will only listen if you are also good in that"
`,
  `"Let yourself be drawn by the stronger pull of that which you truly love."
`,

  `"Believe in me, there is something good god had planned for you."
`,

  `"Always tries to be perfect tjg trtuwret irhjdf ."
`,

  `"We fight on our own thoughts nueehydhy yehuwj "
`,

  `"The bigger the victory, the bigger the fatigue"
`,
  `"If everybody likes you, you are doing it wrong."
`,

  `"Only when I'm dancing can I feel this free irhrej."
`,

  `"Every impulse we strangle will only poison us."
`,

  `"Do your own thing on your own terms and get what you came here for"
`,

  `"Never dull your shine for somebody else uduiw udkhifhue."
`,

  `"Follow your inner moonlight; don't hide the madness."
`,
];

var camel = [
  `--Oscar Wilde`,

  `--Dr. Poison King`,

  `--Rumi`,

  `--Dr poison king`,

  `--Dr poison king`,

  `--Dr. Poison King`,

  `--Dr poison king`,
  `--Ben Michaelis `,

  `--Madonna`,

  `--Oscar Wilde, The Picture`,

  `--Oliver James`,

  `--Tyra Banks`,

  `--Allen Ginsberg`,
];
function getSentence() {
  var randomIndex = Math.floor(Math.random() * sentences.length);
  var randomSentence = sentences[randomIndex];
  document.getElementById("content").innerText = randomSentence;

  var randomIndex = Math.floor(Math.random() * camel.length);
  var randomSentence = camel[randomIndex];
  document.getElementById("result").innerText = randomSentence;
}
