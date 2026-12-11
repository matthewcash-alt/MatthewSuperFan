console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var j1;
var j2;
var j3;
var j4;

imagesToPreload.forEach(function (imagePath) {
  const image = new Image();
  image.src = imagePath;
});

const imagesToPreload = [
  "images/SpiderMan.jpg",
  "images/SpiderMan2.jpg",
  "images/MilesMorales.jpg",
  "images/MilesMorales2.jpg",
  "images/TonyStarkOne.jpg",
  "images/TonyStarkDos.jpg",
  "images/TonyStark3.jpg",
  "images/Ultron1.jpg",
  "images/Ultron2.jpg",
  "images/InfinityUltron.jpg",
  "images/Superman.jpg",
  "images/Superman2.jpg",
  "images/Superman3.jpg",
  "images/Batman.jpg",
  "images/Batman2.jpg",
  "images/Batman3.jpg",
  "images/Joker.jpg",
  "images/Joker2.jpg",
  "images/Joker3.jpg",

];
imagesToPreload.forEach(function (imagePath) {
  const image = new Image();
  image.src = imagePath;
});

function marvelText() {
  document.getElementById("textBox1").textContent =
    " Marvel is a popular company known for creating superheroes such as Spider-Man, Hulk, and the Avengers. Through comics, movies, and T.V shows, Marvel tells stories about both heroes and villains.Marvel, founded in 1939 by publisher Martin Goodman. It became known as Marvel Comics in the 1960s";
}
function clearText1() {
  document.getElementById("textBox1").textContent = "";
}
function spiderManName() {
  document.getElementById("nameBox1").textContent = "Spider Man";
}
function spiderEffect1() {
  // First Spider-Man image appears
  document.getElementById("Marvel").src = "images/SpiderMan.jpg";

  // Original Spider-Man description appears
  document.getElementById("textBox1").textContent =
    "Spider-Man is a superhero created by Stan Lee and Steve Ditko. First appearing in 1962, Peter Parker uses his spider abilities to protect New York City from criminals and dangerous villains. Dependent on different variations of SpiderMan, he either creates his own webs biologically, or artificially makes them, along with his web shooters. His main enemies are Doc Ock, Venom, and Green Goblin";

  // Prepare for the next click
  document.getElementById("Marvel").onclick = spiderEffect2;
}

function spiderEffect2() {
  // Second Spider-Man image appears
  document.getElementById("Marvel").src = "images/SpiderMan2.jpg";

  // Keep the same description
  // No textBox1 code is needed here!

  // Prepare for the Miles Morales image
  document.getElementById("Marvel").onclick = milesMoralesEffect;
}

function milesMoralesEffect() {
  // Miles Morales image appears
  document.getElementById("Marvel").src = "images/MilesMorales.jpg";

  // Change the description to Miles Morales
  document.getElementById("textBox1").textContent =
    "Miles Morales is a young superhero who takes up the mantle of Spider-Man. First appearing in 2011, Miles has also has special powers such as invisibility and bio-electric venom blasts, while protecting New York and following in Peter Parker's footsteps. He actually became Spider Man because of an anomaly in his universe, and learned how to use his powers under Peter Parkers teaching.";
  document.getElementById("Marvel").onclick = milesMoralesEffect2;
}
function milesMoralesEffect2() {
  // Miles Morales image appears
  document.getElementById("Marvel").src = "images/MilesMorales2.jpg";
  document.getElementById("Marvel").onclick = spiderEffect1;
}
function ironManName() {
  document.getElementById("nameBox1").textContent = "Iron Man";
}
function ironManEffect1() {
  // First Iron Man image appears
  document.getElementById("Marvel").src = "images/TonyStarkOne.jpg";

  // Iron Man description appears
  document.getElementById("textBox1").textContent =
    "Iron Man is a superhero created by Stan Lee, Larry Lieber, Don Heck, and Jack Kirby. First appearing in 1963, billionare Tony Stark uses his armored suit created with advanced technology  to protect the world. He is actually one of the leading memebers of the Avengers, and was the creator of Ultron, though he had good intention. ";

  // Prepare for the next click
  document.getElementById("Marvel").onclick = ironManEffect2;
}

function ironManEffect2() {
  // Second Iron Man image appears
  document.getElementById("Marvel").src = "images/TonyStarkDos.jpg";

  // Keep the same description
  document.getElementById("Marvel").onclick = ironManEffect3;
}

function ironManEffect3() {
  // Third Iron Man image appears
  document.getElementById("Marvel").src = "images/TonyStark3.jpg";

  // Return to the first Iron Man image
  document.getElementById("Marvel").onclick = ironManEffect1;
}
function UltronName() {
  document.getElementById("nameBox1").textContent = "Ultron";
}

function UltronEffect1() {
  // First Ultron image appears
  document.getElementById("Marvel").src = "images/Ultron1.jpg";

  // Original Ultron description appears
  document.getElementById("textBox1").textContent =
    "Ultron is a powerful artificial intelligence villain created by Tony Stark and Bruce Banner (The Hulk) in the Marvel Cinematic Universe. First appearing in Avengers: Age of Ultron (2015), Ultron believes humanity is a threat to peace and seeks to destroy every human on the planet. He uses advanced technology from Tony Stark and intelligence to challenge the Avengers. He commands an army of robots that he can take charge of with his own mind, and creates the body of the vision. With the visions body, he aims to finally gain world ending power";

  // Prepare for the next click
  document.getElementById("Marvel").onclick = UltronEffect2;
}

function UltronEffect2() {
  // Second Ultron image appears
  document.getElementById("Marvel").src = "images/Ultron2.jpg";

  // Keep the same description

  // Prepare for Infinity Ultron
  document.getElementById("Marvel").onclick = InfinityUltronEffect;
}

function InfinityUltronEffect() {
  // First Infinity Ultron image appears
  document.getElementById("Marvel").src = "images/InfinityUltron.jpg";

  // Change the description to Infinity Ultron
  document.getElementById("textBox1").textContent =
    "Infinity Ultron is an immensely powerful version of Ultron who obtains the Infinity Stones. He does this by combining his mind into the Visions body, and with the combined power of the stones, he becomes capable of threatening entire universes. After destroying the Universe, he even aims for the multiverse's destruction";

  // Prepare for the next click
  document.getElementById("Marvel").onclick = UltronEffect1;
}
function clearText2() {
  document.getElementById("textBox2").textContent = "";
}
function dcText() {
  document.getElementById("textBox2").textContent =
    "DC Comics is an American comic book company known for creating superheroes such as Superman, Batman, and Wonder Woman. It was founded in 1934 by Malcolm Wheeler-Nicholson under the name National Allied Publications. DC has now expanded into movies, T.V shows, and video games, becoming a world famous superhero entertainment company.";
}
function SupermanName() {
  document.getElementById("nameBox2").textContent = "Superman";
}

function SupermanEffect1() {
  document.getElementById("DC").src = "images/Superman.jpg";

  document.getElementById("textBox2").textContent =
    "Superman, also known as Clark Kent, is a powerful superhero from a destroyed planet Krypton, and was raised on Earth. He possesses superhuman abilities, including super strength, flight, and heat vision, which he chooses to use to protect humanity. Despite his immense power, Superman believes in justice, kindness, and using his abilities to help others. His main nemesis is Lex Luthor, who doesn't trust Superman and tries to constantly kill him. Another enemy of Superman is actually another Kryptonian, General Zod  ";
  document.getElementById("DC").onclick = SupermanEffect2;
}
function SupermanEffect2() {
  document.getElementById("DC").src = "images/Superman2.jpg";
  document.getElementById("DC").onclick = SupermanEffect3;
}

function SupermanEffect3() {
  document.getElementById("DC").src = "images/Superman3.jpg";
  document.getElementById("DC").onclick = SupermanEffect1;
}
function BatmanName() {
  document.getElementById("nameBox2").textContent = "Batman";
}
function batmanEffect() {
  // First Batman image appears
  document.getElementById("DC").src = "images/Batman.jpg";

  // Batman description appears
  document.getElementById("textBox2").textContent =
    "Batman is a superhero created by Bob Kane and Bill Finger.  First appearing in 1939, Bruce Wayne's parents were killed in front of him, and he promised vengeance on all crime in Gotham City. He is known as the world's greatest detective, and along with his advanced technology,  he aims to protect Gotham City from crime. He is also a billionare, owner of Wayne Enterprises, so any need of equipment is basically guaranteed. His greatest nemesis is the Joker, and others include Two Face and Bane";

  // Prepare for the next click
  document.getElementById("DC").onclick = batmanEffect2;
}

function batmanEffect2() {
  // Second Batman image appears
  document.getElementById("DC").src = "images/Batman2.jpg";

  // Keep the same description
  document.getElementById("DC").onclick = batmanEffect3;
}

function batmanEffect3() {
  // Third Batman image appears
  document.getElementById("DC").src = "images/Batman3.jpg";

  // Return to the first Batman image
  document.getElementById("DC").onclick = batmanEffect;
}
function JokerName() {
  document.getElementById("nameBox2").textContent = "The Joker";
}
function JokerEffect() {
  // First Batman image appears
  document.getElementById("DC").src = "images/Joker.jpg";

  // Batman description appears
  document.getElementById("textBox2").textContent =
    "The Joker is a phsycopathic and dangerous villain known for his pale white skin, green hair, and wide red smile. He's unpredictable, chaotic, and uses humor and tricks to create fear and destruction. Unlike other villains, the Joker actually enjoys causing chaos for the love of it. He is  Batman’s nemesis and is known for his twisted sense of humor and criminal mind. He doesn't want to kill Batman though, because he finds the constant fight between them fun and laughable. He'll go to any length for chaos, and even tries attacking Superman";

  // Prepare for the next click
  document.getElementById("DC").onclick = JokerEffect2;
}

function JokerEffect2() {
  // Second Batman image appears
  document.getElementById("DC").src = "images/Joker2.jpg";

  // Keep the same description
  document.getElementById("DC").onclick = JokerEffect3;
}

function JokerEffect3() {
  document.getElementById("DC").src = "images/Joker3.jpg";
  document.getElementById("DC").onclick = JokerEffect;
}
function resetAll() {
  // Restore the original Marvel image
  document.getElementById("Marvel").src = "images/Marvel-Image.png";
  document.getElementById("DC").src = "images/DC-Image.png";
  document.getElementById("Marvel").onclick = marvelText;
  document.getElementById("DC").onclick = dcText;
  document.getElementById("nameBox1").textContent = "";
  document.getElementById("nameBox2").textContent = "";
  document.getElementById("textBox1").textContent = "";
  document.getElementById("textBox2").textContent = "";
}
