// --------------------------------------------------
// SCENES
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// 1) add fields for each scene, as relevant, to match your mockup
// 2) customize the scenes to fit your story
// 3) add any new fields to the function below
// --------------------------------------------------

// First, we create a variable for the current scene being displayed
let currentScene = "prologue";

// Then, we create an object that stores the data for each scene,
const scenes = {
  // See "prologue" for the first example
  prologue: {
    title: "Prologue",
    image: "Sad face of grandma ",
    character: "Interviewee: none",
    text: "It’s Grandpa’s 80th birthday. The lights go out during dinner. When they come back on, his 100-year-old gold watch is gone. Three people were close enough to take it. You have until midnight to find out who. Marta, the cook. Been with the family 20 years. In and out of the kitchen all night. Sam, the gardener. Dropped off flowers for the party. Standing near the dessert table when the lights went out. Dave, the cousin. Showed up late. Sat closest to Grandpa. Short on money lately.",
    // you can choose how many choices to include
    // each choice can have text, an action, and/or nextScene
    choices: [
      {
        text: "Start looking in the Study",
        nextScene: "study"
      },
      {
        text: "Go to the Library",
        nextScene: "library"
      },
      {
        text: "Go to the Garden",
        nextScene: "garden"
      }
    ]
  },

  study: {
    title: "Location: The Study",
    character: "Interviewee: none",
    text: "There are books everywhere. Grandpa's desk is by the window. One drawer is open.",
    choices: [
      {
        text: "Look in the desk drawer (-10 HP, you're nervous about snooping)",
        action: function () {
          if (!inventory.includes("brass key")) {
            updateHealth(-10);
            pickUpItem("brass key");
          }
        },
        nextScene: "study"
      },
      {
        text: "Go to the Library",
        nextScene: "library"
      },
      {
        text: "Go to the Garden",
        nextScene: "garden"
      }
    ]
  },

  library: {
    title: "The Library",
    character: "Interviewee: none",
    text: "Tall shelves rise to the ceiling. A torn note lies on the reading table. It says, 'Meet me at the cellar. Bring the key.'",
    choices: [
      {
        text: "Go to the Kitchen",
        nextScene: "kitchen"
      },
      {
        text: "Go to the Study",
        nextScene: "study"
      }
    ]
  },

  garden: {
    title: "The Garden",
    character: "Interviewee: Sam",
    text: "It is dark and cool outside. Sam is fixing the roses. He says, 'I saw Dave near the cellar door. He looked scared.'",
    choices: [
      {
        text: "Follow the muddy footprints to the Kitchen",
        nextScene: "kitchen"
      },
      {
        text: "Go to the Study",
        nextScene: "study"
      }
    ]
  },

  kitchen: {
    title: "The Kitchen",
    character: "Interviewee: Marta",
    text: "It smells like soup. Marta is cooking, but she looks worried. There is a big door in the back.",
    choices: [
      {
        text: "Try the cellar door",
        action: unlockDoor
      },
      {
        text: "Go to the Library",
        nextScene: "library"
      }
    ]
  },

  cellar: {
    title: "The Cellar",
    character: "Interviewee: none",
    text: "It is dark and dusty. There are boxes on the floor. A metal box sits on a barrel.",
    choices: [
      {
        text: "Open the metal box",
        action: function () {
          pickUpItem("gold watch");
        },
        nextScene: "attic"
      }
    ]
  },

  attic: {
    title: "The Attic",
    character: "Interviewee: Sam",
    text: "Sam is standing by the window. It's time to decide who you think did it.",
    choices: [
      {
        text: "Say Sam did it",
        action: accuseSam
      },
      {
        text: "Say Marta did it",
        nextScene: "wrongPerson"
      },
      {
        text: "Say Dave did it",
        nextScene: "wrongPerson"
      }
    ]
  },

  solution: {
    title: "I Solved It",
    character: "Interviewee: none",
    text: "You show Sam the watch and the glove. He admits he owed money and planned to sell it. Grandpa forgives him, but Sam has to pay it back. THE END.",
    choices: []
  },

  wrongPerson: {
    title: "Wrong Person",
    character: "Interviewee: none",
    text: "You pick the wrong person. While everyone is distracted, Sam sneaks out with the watch. It's gone for good. THE END.",
    choices: []
  },

  noProof: {
    title: "No Proof",
    character: "Interviewee: none",
    text: "You say Sam did it, but you have no proof. He shows you his empty pockets. The watch is still missing. THE END.",
    choices: []
  }
};

// --------------------------------------------------
// UPDATE SCENES
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// 1) add a new const variable for each new field you added above
// Make sure to match the ids used in your mock up with the fields 
// 2) set the .textContent of each variable to the corresponding field in the scene object
// Use sceneTitle as a model
// --------------------------------------------------

// First, we create variables to hold the references to the HTML elements
// Technically you could just use document.getElementById('id-name') 
// in the function itself, but that would be very wordy 
// and make the code harder to read
const sceneTitle = document.getElementById("scene-title");
const sceneText = document.getElementById("scene-text");
const choicesContainer = document.getElementById("choices-container");
const characterName = document.getElementById("character-name");

// Then, we create a function to update the scene,
function updateScene(sceneName) {

  //This update the variable currentScene with the new scene passed as a parameter
  currentScene = sceneName;

  //This accesses the scene object based on the scene name
  const scene = scenes[sceneName];

  // Here, for each html element, you change the textContent to match
  // the appropriate text from the scene object
  sceneTitle.textContent = scene.title;
  sceneText.textContent = scene.text;
  characterName.textContent = scene.character;

  // Clear the old buttons before creating new ones
  choicesContainer.innerHTML = "";

  // Loop through each choice in the scene, connecting an action and nextScene if included
  scene.choices.forEach(function (choice) {
    const button = document.createElement("button");

    button.textContent = choice.text;

    button.addEventListener("click", function () {
      if (choice.action) {
        choice.action();
      }

      if (choice.nextScene) {
        updateScene(choice.nextScene);
      }
    });

    choicesContainer.appendChild(button);
  });
}

// This updates the screen with the current scene
updateScene(currentScene);


// --------------------------------------------------
// HEALTH
// Read through the comments below to see what this section does
//
// TO CUSTOMIZE THIS SECTION
// Either customize the name from health to steps, stress, etc...
// OR
// create a copy of each step for each additional state you want to track throughout the game
// --------------------------------------------------

// Create a variable for health
let health = 100;

// Display current health
const healthDisplay = document.getElementById("health-display");

// Create a function to update health 
function updateHealth(amount) {
  health += amount;
  healthDisplay.textContent = health;
}

// This refreshes the health display
updateHealth(0);

// --------------------------------------------------
// INVENTORY
// Read through the comments below to see what this section does
//
// For now, you are probably leaving this section as is. 
// --------------------------------------------------

// Create a variable for inventory
let inventory = [];

// Display current inventory
const inventoryDisplay = document.querySelector("#inventory-display");
const messageDisplay = document.getElementById("message-display");

// Create a function to update inventory 
function pickUpItem(itemName) {
    // Add itemName to the inventory array
    // Show the updated inventory on the page
  inventory.push(itemName);
  inventoryDisplay.textContent = inventory.join(", ");
}

// --------------------------------------------------
// CONDITIONAL 
// Depending on how you want to implement the conditional logic, you may 
// simply adjust the names below or you may need to expand upon this section
// --------------------------------------------------

// Create a function that checks if the inventory contains one item and if so shows the cellar scene.
function unlockDoor() {
  if (inventory.includes("brass key")) {
    updateScene("cellar");
  } else {
    messageDisplay.textContent = "The door is locked.";
  }
}

// Create a function that checks if the inventory contains the watch before accusing Sam.
function accuseSam() {
  if (inventory.includes("gold watch")) {
    updateScene("solution");
  } else {
    updateScene("noProof");
  }
}