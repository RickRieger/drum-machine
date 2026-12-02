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
    return {
        checkbox: document.querySelector(instrument.checkbox),
        timing: document.querySelector(instrument.timing),
        sound: new Audio(instrument.sound),
    };
});

const beatDisplay = document.querySelector('h1');
const metronome = document.querySelector('#metronome');
const tick = new Audio('sounds/tick.mp3');
const tock = new Audio('sounds/tock.mp3');

// Play a sound from the start
function play(sound) {
    sound.load();
    sound.play();
}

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
