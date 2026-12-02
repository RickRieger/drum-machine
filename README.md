# Drum Machine

### 🔗 Live site: **[rickrieger.github.io/drum-machine](https://rickrieger.github.io/drum-machine/)**

<img src="drumMachine.gif" alt="The drum machine page: a swinging metronome above a list of instrument checkboxes with timing boxes" width="500"/>

A browser drum machine from the **Code Immersives** bootcamp in New York City (**April 2021**). It was forked from the instructor's repo. Click the page once (browsers block sound until you do), tick an instrument, and type the beats it should play on: `1, 3, 5, 7` for the kick drum, say, and `2, 4, 6, 8` for the snare. The loop is 8 beats long, and each beat splits into quarters (`1.25`, `1.5`, `1.75`), so off-beat notes work too. I came back in **December 2021** to add the demo GIF, a link to the code, favicons and the on-page instructions. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

Beyond the assignment, I did several of its stretch goals: six more sounds (three saxophone riffs, two flute riffs and a Turkish drum), several beats per instrument (`2, 3`), and a longer count (8 beats instead of 4). On top of that, I added my own quarter-beat timing.

## What it practices

**A clock made from `setInterval`.** The page runs `update()` every 150ms. Each call moves the count forward a quarter beat, so a whole beat is 600ms (100 beats per minute):

```js
count += .25;          // 1, 1.25, 1.5, 1.75, 2, ... 8.75
if (count > 8.75) {
    count = 1;         // back to the start of the loop
}
```

Quarters (0.25, 0.5, 0.75) are stored exactly in binary, so comparing with `===` is safe here. A step like 0.1 wouldn't be.

**Data instead of copy-paste.** Every instrument is one line in a list (its checkbox, its timing box and its sound), and one loop handles them all:

```js
for (const instrument of instruments) {
    if (instrument.checkbox.checked && parseTimings(instrument.timing.value).includes(count)) {
        play(instrument.sound);
    }
}
```

`parseTimings("1, 2.5, 4")` splits the text on commas and turns each piece into a number: `[1, 2.5, 4]`. `Number(" 2.5")` ignores the spaces.

**CSS animation in step with JavaScript.** The metronome arm is a CSS `@keyframes` swing. Its duration (1.2s) is two beats, so it stays in time with the tick. JavaScript just adds or removes the class that runs it when the metronome is switched on or off.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My April 2021 commits ("oh boy" and "wowzers") built all three parts and the extra sounds, and the December update added the instructions and the GIF. Testing it again turned up a few bugs.

**1. Clicking four of the labels did nothing**

*Why:* a `<label for="...">` has to match its checkbox's `id`. The metronome label said `for="vehicle1"`, left over from an example, and kick-drum, snare-drum and high-hat pointed at ids that don't exist. So clicking those words didn't tick the box, and screen readers couldn't tell which label went with which checkbox.

**2. The last quarter beat (8.75) never played**

*Why:* on reaching 8.75, the count was reset to 0.75 **in the same step**. That slot played whatever was set for `0.75`, and anything typed as `8.75` never sounded. Now the count runs 1, 1.25, … 8.75 and then back to 1, so all 32 quarter beats play in order.

Before:

```js
count += .25;
if (count === 8.75){
    count = .75;
};
```

**3. Beat 8 played tick and tock on top of each other**

*Why:* the assignment's metronome goes "tick tick tick tock": the last beat plays tock **instead of** tick. My tick check matched every whole beat, including 8, so beat 8 played both at once.

**4. The instructions' example values didn't work**

*Why:* the page said example values were `1, 2.3, 4.5, 6, 7.8`. But the beat moves in quarters, so `2.3` and `7.8` never match anything, and a sound set that way never plays. The instructions now explain the quarter beats and give an example that works.

**5. Tidied `main.js`**

*Why:* each of the nine instruments had its own checkbox lookup, sound, input lookup, two parsing lines and `if` block, identical except for the names. That was about 100 lines of copy-paste. Now one list describes the instruments and one loop plays them. Adding an instrument is one line. I also removed a `console.log` that ran every 150ms, and replaced an eight-way `count === 1 || count === 2 || …` check with `count % 1 === 0`.

To check the tidy-up changed nothing, I swapped the real sounds for fakes that record what plays. Then I ran the old and new code for 70 steps in 5 different setups. The same sounds played and the same beat showed at every step.

**6. Sound, the metronome arm, and the layout**

*Why:* four smaller problems.

- **Sound:** Sounds rewind instead of calling `load()`, which fetched the file again on every hit. Browsers block sound until the visitor clicks the page once. Those blocked attempts no longer fill the console with errors.
- **Metronome arm:** It swung every 1.1 seconds forever, out of step with the 600ms beat, and even with the metronome switched off. It now swings once every two beats, and only while the metronome is on.
- **Layout:** The page was a fixed `100vh` tall with its content centered. So on a short window the top was cut off and couldn't be scrolled to, which is why the tip had a 200–300px top margin. The page now grows and scrolls normally. I checked at 375px wide: no sideways scrolling.
- **Small fixes:** Each timing box has an example placeholder and a screen-reader name. The phone and PNG icon links started with `/`, which on GitHub Pages pointed at my portfolio's icons. The script and stylesheet links have a version tag.

**7. Housekeeping**

*Why:* I removed two experiment pages the site never linked to (`index2.html` and `index3.html`, with their stylesheets) and a `.vscode` editor setting. They're still in the history. My 2021 commit had also deleted a closing ` ``` ` from the instructor's `GUIDANCE.md`, so that's restored. I had put the demo GIF inside the instructor's README text, so it's now at the top of this section, and the instructor's text below is unchanged.

The metronome starts **unchecked**. The assignment asks for it to start checked, but I switched it off on purpose in December 2021, so I left that alone.

---

## Original assignment (from the instructor)

### Drum machine

In this project, you'll be creating a drum machine that runs in the browser! 

Check out the starting point for this project here: https://ci-wdi-900.github.io/drum-machine/

We're given a ticking metronome that plays a sound every 600ms. In this assignment, we'll transform this simple metronome into a drum machine that lets us make a variety of different beats!

**Make at least one commit per part of this assignment.**

Check out [GUIDANCE.md](GUIDANCE.md) for more specifics on how to accomplish the following tasks.

## Part 1: Improving the metronome

#### 1A: Playing `tock.mp3`

The first thing to do for this assignment is to improve the metronome. Right now, the metronome only plays the 'tick.mp3' sound. Lets improve this to play the 'tock.mp3' sound every fourth beat. The metronome should continue to play 'tick.mp3' for the three prior beats.

`i.e.: tick tick tick tock tick tick tick tock ...`

#### 1B: Metronome count

Additionally, let's display the current count in the metronome. This count should start at 1 and increment everytime the metronome ticks. After 4, it whould reset back to 1.

`i.e.: 1 2 3 4 1 2 3 4 ...`

## Part 2: Adding user input

We've improved the metronome, now lets allow users to make the drum machine play different instruments.

#### 2A: Adding checkboxes

In the HTML, create a new element. This element will contain inputs that the user can use to control the drum machine.

Inside this container, add more HTML (this can also be done via Javscript) that creates four checkboxes labelled "metronome", "kick drum", "snare drum", and "hi hat". By default, "metronome" should be the only checkbox that is checked.

#### 2B: Toggling the metronome

Make it so that if the "metronome" checkbox is un-ticked, the metronome sounds stop playing.

#### 2C: Toggling the instruments

Additionally, make it so that if "kick drum" is checked, `kick-drum.mp3` is played every beat.

Do the same for `hi-hat.mp3` nd `snare-drum.mp3`.

## Part 3: Timing

Now that we have custom instruments, lets allow users of our drum machine to choose when their sounds are played.

#### 3A: Adding inputs

Next to each checkbox (excluding "metronome"), add a number input. 

#### 3B: Customizing instrument timing

Now write some Javascript so that if the input beside an instrument contains "1", that instrument only plays on the 1st metronome count (out of 4).

If the input contains 3, that instrument will play on the third metronome count.

## Stretch goals

* Customize the look of the page! Use Bootstrap and your CSS skills to make the page look nice. Consider switching out the metronome for a different animation.

* Add more sounds! You can find loads of sounds at https://freesound.org/ (you'll need to make an account to download)

* Add an input to the page that allows the user to change the drum machine's tempo! To do this, you'll need to modify both the Javascript and the CSS that controls the metronome animation.

* Allow the timing inputs to contain multiple values. For example, allow a user to input "2, 3" to play an instrument on both counts 2 and 3.

* Add an input to the page that allows a user to change maximum metronome count. For example, this could allow the metronome to count up to 5 instead of 4.

* Create your own feature(s)! Think up a feature that you'd like to add and implement it!

* Make it look nice on mobile devices.
