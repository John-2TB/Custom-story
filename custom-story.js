const storyContainer = document.querySelector('.container');
const storyTitle = document.querySelector('.story-title');
const storyText = document.querySelector('.story-text')
const choiceBtn = document.querySelector('.choice-btn');
const choiceBtn2 = document.querySelector('.choice-btn-2');
const lightningSound = new Audio('lightning.mp3');

let currentScene = 0;

// Each scene text
let sceneText = [
  // Opening scene
  {
    text: 'You are sitting in your bedroom at 11:30 PM when you hear a heavy thud on your front porch. You peek out the window and see a strange, glowing green box sitting on your doormat. There is no delivery truck in sight.',
    optionA: 'Open the front door and bring the box inside.',
    nextA: 1,
    optionB: 'Ignore it, lock the window, and go to bed.',
    nextB: 2
  },

  // OptionA text
  {
    text: "You open the door, grab the box, and bring it into the kitchen. It’s surprisingly warm to the touch, and you can hear a faint, rhythmic ticking sound coming from inside. Written on the top in silver ink is the word: OPEN.",
    optionA: 'Tear off the tape and open the box immediately.',
    nextA: 3,
    optionB: 'Grab a broom and poke the box from a safe distance.',
    nextB: 4
  },

  // OptionB text
  {
    text: 'You decide it’s a prank, lock your window, and pull the blankets over your head. Ten minutes pass. Suddenly, your phone buzzes on your nightstand. It’s a text from an unknown number: “Why are you ignoring my gift? Look behind you."',
    optionA: 'Jump out of bed and sprint out of the room.',
    nextA: 5,
    optionB: 'Slowly turn around to look at the dark corner of your room.',
    nextB: 6
  },

  // Ending for OptionA-1
  {
    text: 'You rip open the box. Inside is a glowing, futuristic alarm clock and a plate of warm chocolate chip cookies with a note: "Happy Birthday from the Year 3026! Sorry we got the time-drop slightly wrong"'
  },

  // Ending for OptionB-1
  {
    text: 'You poke the box with the broom. The top pops open, and a giant jack-in-the-box spring shoots out, slapping you right in the face with a fake plastic spider. You hear your older brother laughing  from the bushes outside.'
  },

  // Ending for OptionA-2
  {
    text: 'You sprint downstairs, burst out the front door, and trip right over the glowing green box. It turns out the text was a group-chat typo from your mom, who forgot her keys and was trying to get your attention from the driveway.'
  },

  // Ending for OptionB-2
  {
    text: 'You slowly turn around. Standing in the corner is... your cat, who accidentally stepped on your iPad, causing it to send a pre-written draft text to your phone. But wait—if the cat is there, who is knocking on your window right now?'
  },

  
];

choiceBtn.addEventListener('click', function () {

  currentScene = sceneText[currentScene].nextA;

  displayScene()
});

choiceBtn2.addEventListener('click', function () {

  currentScene = sceneText[currentScene].nextB;

  displayScene()
});


function displayScene() {
  storyText.innerHTML = sceneText[currentScene].text;
  choiceBtn.innerHTML = sceneText[currentScene].optionA;
  choiceBtn2.innerHTML = sceneText[currentScene].optionB;

  if (currentScene === 2) {
    setTimeout(function () {
      lightningSound.play();

      const tl = gsap.timeline();

      tl.to("body", {
        backgroundColor: "#ffffff",
        duration: 0.08
      })
      .to("body", {
        backgroundColor: "#121214",
        duration: 0.15
      })
      .to("body", {
        backgroundColor: "#ffffff",
        duration: 0.05
      })
      .to("body", {
        backgroundColor: "#121214",
        duration: 0.2
      })
      .to(".container", {
        boxShadow: "0 0 80px white",
        duration: 0.08
      })
      .to(".container", {
        boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
        duration: 0.2
      });

    }, 1500);

    const pause = setTimeout(function () {
      lightningSound.pause()
    }, 6000)

  };

  if (!sceneText[currentScene].optionA && !sceneText[currentScene].optionB) {
    choiceBtn.style.display = "none";
    choiceBtn2.style.display = "none";
  } else {
    choiceBtn.style.display = "inline-block";
    choiceBtn2.style.display = "inline-block";
  }
};

displayScene();

console.log(typeof lightningSound)



