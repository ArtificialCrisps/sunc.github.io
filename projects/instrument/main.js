let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  // Start the audio system after a key is pressed
  await Tone.start();


  // Create the synthesizer after the first key press
  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }

  const now = Tone.now()
  // Store the key that was pressed
  let key = event.key.toLowerCase();


  // Display the key on the page
  keyDisplay.textContent = key+key+key+key+key+key;


  // Play a different note for each key
  if (key === "e") {
    synth.triggerAttackRelease("e7", "2n");
    synth.triggerAttackRelease("e7", "2n", now + 1);
    synth.triggerAttackRelease("e7", "2n", now + 1.5);
    synth.triggerAttackRelease("e7", "2n", now + 2);
    synth.triggerAttackRelease("e7", "2n", now + 2.5);
    synth.triggerAttackRelease("e7", "2n", now + 3);
  }

  else if (key === "c") {
    synth.triggerAttackRelease("d7", "2n");
    synth.triggerAttackRelease("d7", "2n", now + 1);
    synth.triggerAttackRelease("d7", "2n", now + 1.5);
    synth.triggerAttackRelease("d7", "2n", now + 2);
    synth.triggerAttackRelease("d7", "2n", now + 2.5);
    synth.triggerAttackRelease("d7", "2n", now + 3);

  }

  else if (key === "h") {
    synth.triggerAttackRelease("f#7", "2n");
    synth.triggerAttackRelease("f#7", "2n", now + 1);
    synth.triggerAttackRelease("f#7", "2n", now + 1.5);
    synth.triggerAttackRelease("f#7", "2n", now + 2);
    synth.triggerAttackRelease("f#7", "2n", now + 2.5);
    synth.triggerAttackRelease("f#7", "2n", now + 3);
  }

  else if (key === "o") {
    synth.triggerAttackRelease("b#7", "2n");
    synth.triggerAttackRelease("b#7", "2n", now + 1);
    synth.triggerAttackRelease("b#7", "2n", now + 1.5);
    synth.triggerAttackRelease("b#7", "2n", now + 2);
    synth.triggerAttackRelease("b#7", "2n", now + 2.5);
    synth.triggerAttackRelease("b#7", "2n", now + 3);
  }
}

// Listen for a keyboard press anywhere on the page
document.addEventListener("keydown", playSound);
