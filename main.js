// Each instrument: its checkbox, its timing box, and its sound.
// To add an instrument, add its HTML (checkbox + timing box), put the mp3
// in sounds/, and add one line here.
const INSTRUMENTS = [
    { checkbox: '#kick',        timing: '#kick-drum-timing',   sound: 'sounds/kick.mp3' },
    { checkbox: '#snare',       timing: '#snare-drum-timing',  sound: 'sounds/snare.mp3' },
    { checkbox: '#highHat',     timing: '#high-hat-timing',    sound: 'sounds/hiHat.mp3' },
    { checkbox: '#sax1',        timing: '#sax1-timing',        sound: 'sounds/sax1.mp3' },
    { checkbox: '#sax2',        timing: '#sax2-timing',        sound: 'sounds/sax2.mp3' },
    { checkbox: '#sax3',        timing: '#sax3-timing',        sound: 'sounds/sax3.mp3' },
    { checkbox: '#flute1',      timing: '#flute1-timing',      sound: 'sounds/flute1.mp3' },
    { checkbox: '#flute2',      timing: '#flute2-timing',      sound: 'sounds/flute2.mp3' },
    { checkbox: '#turkishDrum', timing: '#turkishDrum-timing', sound: 'sounds/turkishDrum.mp3' },
];

// Look up each instrument's elements and load its sound once
const instruments = INSTRUMENTS.map(function (instrument) {
    const checkbox = document.querySelector(instrument.checkbox);
    const timing = document.querySelector(instrument.timing);
    // Give each timing box a hint and a name for screen readers
    // ("kick-drum timing"), taken from its checkbox's label
    const label = document.querySelector(`label[for="${checkbox.id}"]`);
    timing.placeholder = 'e.g. 1, 2.5, 4';
    timing.setAttribute('aria-label', `${label.textContent} timing`);
    return { checkbox, timing, sound: new Audio(instrument.sound) };
});

const beatDisplay = document.querySelector('h1');
const metronome = document.querySelector('#metronome');
const tick = new Audio('sounds/tick.mp3');
const tock = new Audio('sounds/tock.mp3');

// Play a sound from the start. Rewinding is quicker than load(), which
// fetched the file again on every hit. Browsers block sound until the
// visitor clicks the page once; catch() keeps those blocked attempts from
// filling the console with errors.
function play(sound) {
    sound.currentTime = 0;
    sound.play().catch(function () {});
}

// The swinging arm only moves while the metronome is on
const metronomeArm = document.querySelector('.arm');
function updateArm() {
    metronomeArm.classList.toggle('swinging', metronome.checked);
}
metronome.addEventListener('change', updateArm);
updateArm();

// "1, 2.5, 4.75" => [1, 2.5, 4.75]
function parseTimings(text) {
    return text.split(',').map(Number);
}

// Each update moves a quarter of a beat: 1, 1.25, 1.5, 1.75, 2, ... 8.75,
// then back to 1. Starting at 0.75 makes the first update land on 1.
// Quarter steps are what allow off-beat (syncopated) notes.
let count = 0.75;

function update() {
    count += .25;
    if (count > 8.75) {
        count = 1;
    }

    // Show the beat number on whole beats only
    if (count % 1 === 0) {
        beatDisplay.innerText = count;
    }

    // tick on beats 1-7, tock on beat 8 (the last beat of the loop)
    if (metronome.checked && count === 8) {
        play(tock);
    } else if (metronome.checked && count % 1 === 0) {
        play(tick);
    }

    // Play every checked instrument whose timing box includes this count
    for (const instrument of instruments) {
        if (instrument.checkbox.checked && parseTimings(instrument.timing.value).includes(count)) {
            play(instrument.sound);
        }
    }
}

// Update every 150ms: a quarter beat, so a whole beat is 600ms (100 BPM)
function setupUpdate() {
    setInterval(update, 150);
}

// Call setupUpdate() once after 300ms
setTimeout(setupUpdate, 300);
