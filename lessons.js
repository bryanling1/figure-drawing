// Chapter | tempo | backing | FL Studio transfer | independent writing task.
// Each row has an audible target and a listening reason. Pitch numbering follows FL (MIDI 60 = C5).
window.MusicCourse=(()=>{
const raw=`
#First pattern|100|-|Open the Channel Rack. Choose a sound, open its Piano roll and work in PAT mode. In FL, Space starts and stops. Here, tap Play. Four small columns equal one beat.|Build a four-beat greeting. Leave beat four completely silent.
Find beat one|P 0C5/4|A bar is a group of beats. The first column is the downbeat. One note there gives your ear a place to land when the pattern repeats.
Hear the grid|P 0C5 4C5 8C5 12C5|Count one, two, three, four. Each note starts on a darker vertical line. Short notes let you hear the distance between starts.
Rise by steps|P 0C5 4D5 8E5 12F5|Moving right changes time. Moving up changes pitch. Use the white keys for this climb so you can hear the smaller jump from E to F.
Hold and release|P 0C5/8 8G5/4 12E5/2|Length changes how much air follows a sound. Set the length before tapping, then compare the long opening with the clipped ending.
Leave a rest|P 0C5/4 8E5/2 10D5/2 12C5/4|The empty second beat makes the answer easy to spot. If it feels crowded, check whether the first note runs too long.
Change the clock|tempo=132|Tempo is the number of quarter beats per minute. Increase it and listen to the same pitches move faster. The note positions stay fixed.

#Channel Rack drums|112|-|In the Channel Rack each row is a sound and each step is a sixteenth. Select a channel to edit its notes. Use Mixer mute to check what a layer contributes.|Program the same pulse with two different kick placements.
Four on the floor|K 0 4 8 12|A kick is the low thump. This even dance pulse gives a listener a reliable footstep beneath busier parts.
Backbeat|S 4 12|A snare is a short noisy crack. Count the clicks between hits. Placing it on two and four answers the weight of beats one and three.
Offbeat hats|H 2 6 10 14|The bright metal ticks sit exactly halfway between kicks. The alternation makes the groove move even when the bass stays still.
Eighth-note motor|H 0 2 4 6 8 10 12 14|Twice as many ticks make the beat feel faster without changing BPM. If every tick shouts, lower alternating velocities.
Pickup kick|K 0 6 8 14|The early hits on the and of two and four pull the ear into the next strong beat. Keep the snare steady so the push is audible.
Half-time snare|S 8|One snare on beat three stretches the perceived pulse. Producers use this contrast under a fast melody without slowing the whole project.

#Velocity and pocket|96|kit|In the Piano roll use the lower control lane for velocity. For timing, Alt-drag with snap bypassed in FL. Here Shift moves the entire channel and Swing delays alternating steps.|Make a mechanical beat feel played. Keep its strongest hit steady.
Accent the downbeat|H 0/1/100 2/1/50 4/1/80 6/1/50 8/1/90 10/1/50 12/1/80 14/1/50|Velocity is how hard a note is played. Make the first tick strongest so the bar has a clear beginning.
Ghost notes|S 3/1/30 4 10/1/30 12|Quiet taps around the backbeat suggest a drummer moving between accents. If the ghost competes with the snare, it is too loud.
Swing sixteenths|H.swing=35|Swing delays every second sixteenth here. Listen for long-short pairs against the straight kick. Too much delay makes the pair stumble.
Behind the beat|S.shift=25|A slightly late snare relaxes a groove. Keep the kick on the grid so you hear a deliberate difference.
Push the hats|H.shift=-20|An early high sound suggests urgency. Compare it with the centered snare rather than moving the whole pattern earlier.
Crescendo|S 8/1/30 10/1/50 12/1/70 13/1/80 14/1/90 15/1/100|A crescendo grows louder. The shrinking gaps and rising hits point toward the next downbeat together.

#Counting and syncopation|106|kit|Set Snap to step for sixteenths. FL also offers thirds for triplets. This roll stays in straight 4/4, so leave actual triplets for FL.|Write two rhythms with the same number of notes and different accents.
Three three two|K 0 6 12|Count eight eighths in groups of three, three and two. The last group is short, which makes the loop snap back to one.
Anticipate beat three|B 0C3/4 7G3/4 12C3/3|Starting one step early breaks the expected accent. Holding across beat three keeps the listener from hearing a second attack there.
Displaced accent|S 5 12|Move the first snare one small step late and leave the next alone. The return to a familiar beat makes the surprise readable.
Stop time|G 0C4/2 8C4/2 10G4/2|A band can punctuate a phrase with isolated hits. Silence separates them more clearly than another sustained guitar.
Double subdivision|H 0 2 4 6 8 10 12 13 14 15|Change from eighths to sixteenths only on the last beat. This tiny fill announces a boundary without interrupting the singer.
Crossing the bar|P 0C5 3E5 6G5 9C5 12E5 15G5/2 18C5 21E5 24G5 27C5 30E5|Keep counting in threes across two bars. Hold G through step 17 instead of striking a new note there. The next C lands two steps after the bar line. Listen for the accents shifting against the kick.

#Keys and gravity|102|root|In FL open Piano roll helpers for scale highlighting. Set C major first. This roll labels every pitch, with middle C shown as C5.|Write a phrase that circles home without landing until the end.
Home note|L 0G5 4E5 8D5 12C5/4|C feels settled over the low C. The falling steps make that last note sound like a full stop.
Leading tone|L 0G4/4 4B4/4 8C5/8 16G4/4 20B4/8 28C5/4|B sits a half step below C. Play the same climb twice. Hold B twice as long in bar two. Hear how waiting makes the final C feel more settled.
Major color|P 0C5/4 4E5/4 8G5/4 12E5/4|The third is the pitch that gives this open C and G pair its major quality. Sing E before you press Play.
Minor color|P 0C5/4 4D#5/4 8G5/4 12D#5/4|Lowering the third by one key makes C minor. The roll calls it D sharp. In this chord musicians usually write E flat.
Pentatonic hook|L 0C5 2D5 4E5/4 8G5 10A5 12G5/4|These five notes avoid the two half-step pairs in C major. That leaves space for a simple vocal or lead to move freely.
Approach note|L 0G5/4 6F#5/2 8G5/6|A note outside the key can point at a stable note. Keep F sharp brief so G sounds like the destination.

#Chords from intervals|94|root|Stack notes at the same start position in the Piano roll. In FL the Stamp tool can insert common chord shapes. Build these by hand first.|Turn a single root into three different colors without moving the bass.
Open fifth|P 0C5/8 0G5/8|Seven semitones make a perfect fifth. Without a third this strong pair leaves the major or minor choice open.
Major triad|P 0c/12|A triad uses three pitches. Stack C, E and G so the starts line up. A late middle note would sound like a strum.
Minor triad|P 0cm/12|Keep the outside notes fixed and slide E down one key. Isolating this one change trains your ear to recognize chord quality.
Suspend the third|P 0sus/8 8c/8|F replaces E, then falls back into place. The upper notes can create movement even while the bass stays put.
Major seventh|P 0maj7/12|B adds a soft tension just below the next C. Listen for a shimmer above the familiar triad.
Dominant to home|P 0g7/8 8c/8|The B and F in G7 pull toward C and E. A bass pedal makes the resolution less forceful than changing bass roots.

#Progressions in pop|112|kit|Place the chords in one pattern to compare quickly. In a production, stretch each chord to a bar or more, then vary how long it lasts.|Use one loop twice. Change the rhythm and top note on the repeat.
Four-chord family|P 0c/4 4g/4 8am/4 12f/4|I, V, vi, IV means chords rooted on scale steps one, five, six and four. Listen for this familiar pop cycle in the opening verse of Let It Be. This drill compresses the changes.
Minor starting point|P 0am/4 4f/4 8c/4 12g/4|Starting on vi shifts the weight toward A minor even though the same four chords return. The first sound frames the rest.
Doo-wop turn|P 0c/4 4am/4 8f/4 12g/4|The I, vi, IV, V family heard in Stand by Me turns back toward the first chord. This version uses C and a fast chord rhythm.
Two-chord vamp|P 0am/8 8g/8|A vamp is a short repeating backing. Fewer harmonic events make more room for detailed rhythm and vocal rhythm changes.
Borrowed minor four|P 0f/4 4fm/4 8c/8|A drops to A flat before the return to C. Borrowing a chord from the parallel minor adds a shaded detour.
Cadence|P 0dm/4 4g7/4 8c/8|A cadence is a closing gesture. In this ii, V, I sequence, a longer tonic gives the listener time to feel the arrival.

#Voice leading|88|kit|In FL select individual notes and move them by octaves. Preserve each chord’s pitch names while changing which one sits lowest.|Keep the top voice nearly still while the bass changes underneath.
First inversion|P 0c/8 8ce/8|An inversion puts a different chord tone at the bottom. Move the bottom C up an octave. The harmony stays C major.
Second inversion|P 0ce/8 8cg/8|Moving the low E up leaves G underneath. Listen for the more suspended weight of the fifth at the bottom.
Common tone|P 0c/8 8amc/8|C and E stay where they are. Moving only G to A makes the change feel connected.
Nearest path|P 0c/4 4gb/4 8amc/4 12fac/4|Let each part travel to a nearby chord tone. A keyboard player can keep the hand in one small area.
Spread voicing|P 0C4/12 0G4/12 0E5/12|Leaving a wide space above the lowest note helps the chord sound clear. Closely packed low thirds can sound cloudy.
Pedal on top|P 0C5/4 0E5/4 0G5/12 4B4/4 4D5/4 8A4/4 8E5/4|Holding G gives your ear a continuous thread while the notes underneath change.

#Bass and kick|116|kit|Keep bass and kick on separate Mixer inserts. Solo them together before adding chords. Check the note endings as well as the attacks.|Build a bass part with one silent downbeat and one shared kick accent.
Root map|B 0C3/4 4G3/4 8A3/4 12F3/4|The lowest notes can outline a chord progression without any keys. Hum the changes before adding a full chord.
Short bass gates|B 0C3 4C3 8C3 12C3|Gate length is the time a note stays open. These gaps leave room for each new kick attack.
Offbeat bass|B 2C3 6C3 10G3 14C3|Putting bass between kicks alternates the two lowest sounds. It is a common way to keep dance tracks clear.
Octave engine|B 0C3 2C4 6C4 8C3 10C4 14G3|Octaves add motion without changing the root. Compare the repeating register jumps with the bass-led groove of Daft Punk’s Around the World.
Walking approach|B 0C3/4 4E3/4 8F3/4 12F#3/4 16G3/8 24E3/4 28D3/4|Walk up from C. Hold F sharp until the bar line so G lands with the next kick. Descend through E and D to lead back to C when the two bars repeat.
Kick-triggered duck|B.duck=60|Lower the bass briefly when the kick hits. In FL route the kick as a sidechain to Fruity Limiter on the bass and adjust compression by ear.

#Hooks and motifs|108|pop|Loop one bar in the Piano roll. In FL clone the pattern before changing the answer. A motif is a small recognizable musical idea.|Sing a three-note idea, then write two answers without changing its opening.
Three-note cell|L 0E5 2G5 4A5/4 8E5 10G5 12A5/4|A short repeated shape gives the listener something to anticipate after just one hearing.
Change the ending|L 0E5 2G5 4A5/4 8E5 10G5 12C6/4|The first two notes identify the motif. A higher final note makes the second half feel like a reply.
Rhythmic identity|L 0E5/3 3E5/1 4E5/2 8G5/3 11G5/1 12G5/2|A long-short accent can be as memorable as a tune. Keep the rhythm and swap every pitch.
Sequence|L 0C5 2D5 4E5/4 8E5 10F5 12G5/4|A sequence repeats a shape from another height. The listener hears both familiarity and upward motion.
Leap and recover|L 0C5 4A5/3 8G5 10F5 12E5/4|A wide jump grabs attention. Small steps back give a singer a path away from the peak.
Hook with space|L 0G5/3 3E5/1 4C5/4 12G5/2 16G5/3 19E5/1 20C5/4 28D5/2 30C5/2|Repeat the opening in bar two. Keep beat three silent both times so a crowd can answer. Replace the high pickup with two steps down to C to close the phrase.

#Toplines and language|98|pop|A topline is the vocal tune and words over a backing. Record a scratch melody in FL with the input routed to a free Mixer insert. Here Voice models pitch and phrasing with a vowel sound.|Fit a sentence to the tune. Mark breaths and circle the word that deserves the high note.
Natural stress|V 0E5/3/100 3D5/1/50 4C5/4/90|Strong syllables sound conversational on strong beats. Give a quick connecting syllable less weight.
Anacrusis|V 12C5 14D5 0E5/6|Start listening at beat four. The two short pickup notes carry you over the loop into the long first syllable.
One-note verse|V 0E5 3E5/1 5E5 8E5/3 12D5|Speech-like repetition puts attention on the rhythm of the words. The last step down ends the sentence.
Chorus vowel|V 0E5 2G5 4A5/8|A long high vowel can carry a title. Keep consonants short so they do not take the held note’s time.
Melisma|V 0G5/6 6A5/1 7G5/1 8E5/4|Several pitches can share one syllable. Let a long stable note frame the quick decoration.
Breath plan|V 0C5 2E5 4G5/5 12E5/2|A real singer needs space. Try breathing in the gap and shorten the held note if the next word feels rushed.

#Countermelody and space|104|voice|Select another channel in FL and enable ghost notes to see the main tune faintly. Our roll shows the backing in gray. Play both before deciding which part to simplify.|Write an answer that disappears as soon as the singer returns.
Answer the voice|P 8G5 10E5 12D5/3|The voice rests after beat two. Entering there lets each melody have a moment alone.
Opposite direction|L 0G4 2F4 4E4/4|When the voice rises, a descending reply separates the lines even with shared rhythm.
Long against short|A 0C4/14|One steady tone anchors the changing melody. More activity here would blur its syllables.
Third below|P 0A4 2C5 4E5/4|Parallel thirds join into a single richer shape. Compare each pair against the bass before harmonizing an entire verse.
Delay the reply|G 10G4/1 12C5/3|Waiting an extra two steps gives the previous sound time to fade. Short replies keep the next phrase clear.
Low register answer|B 8C3 10G3 12C4/3|A response far below the singer sounds like a different character. Keep it above the lowest rumble so its shape is audible.

#Waves and harmonics|110|solo|In FL load 3x Osc. Turn down oscillators two and three to learn one shape first. The Oscillator panel shows one cycle. Harmonics are extra frequencies above the fundamental pitch.|Play one hook with three waves. Pick the least busy sound that still cuts through.
Pure sine|L.wave=0|A sine has one frequency. Listen for a round whistle with little edge. Small speakers may hide a very low sine.
Triangle body|L.wave=1|The triangle has quieter upper harmonics than a square. It leaves space above a soft melody.
Saw brightness|L.wave=2|A saw has a dense set of harmonics. It stays noticeable behind drums but can crowd a vocal.
Square hollow tone|L.wave=3|A square emphasizes odd harmonics. Its hollow buzz makes a short retro hook easy to identify.
Slight unison|L.detune=8|Two copies a few cents apart rise and fall against each other. A cent is one hundredth of a semitone.
Wide beating|L.detune=28|A bigger mismatch makes the pulsing faster. If the lead starts to sound out of tune, reduce the spread before adding another layer.

#Envelopes and articulation|104|solo|An envelope changes a sound over time. FL’s Sampler volume envelope offers attack, hold, decay, sustain and release. Here attack and release surround a preset middle shape.|Turn a short pluck into a wash, then make the first attack readable again.
Soft entrance|L.attack=120|Attack is the fade into a note. A longer fade softens the first edge and makes a melody seem farther away.
Pluck front|L.attack=10|A quick start helps short notes speak. Slow swells can hide the rhythm of a busy riff.
Dry ending|L.release=20|Release is the fade after the key lifts. A short tail reveals the gaps between notes.
Overlapping tails|L.release=600|A long tail blends notes into each other. Listen for two neighboring pitches ringing together.
Clipped motif|L 0C5/1 4G5/1 8E5/1 12G5/1|Short MIDI blocks can make the same patch sound percussive before you touch its controls.
Pad swell|A.attack=240|A slow chord blooms behind the beat. Start a pad early in FL if its loudest point needs to land on a scene change.

#Filters and motion|124|dance|A low-pass filter lets lows through and softens highs. Try cutoff and resonance in Fruity Filter. For a sweep, right-click the knob in FL and create an automation clip.|Make a dark verse open toward a bright chorus without changing the notes.
Close the filter|L.cutoff=800|The high buzz disappears first. The pitch survives because the fundamental is below the cutoff.
Open the filter|L.cutoff=8000|More high harmonics make the same riff feel closer. Compare brightness at similar loudness.
Resonant edge|L.res=5|Resonance emphasizes the band near the cutoff. A small peak makes filter movement easier to follow.
Bass focus|B.cutoff=600|Removing upper grit lets the lead keep the bright space. Too little grit makes bass vanish on phones.
Opening sweep|L.sweep=80|A rising cutoff uncovers more harmonics through the bar. The listener expects a change when the rise resets.
Slow pad lift|A.sweep=50|Opening a second layer more gently adds depth. Matching every sweep exactly can make the arrangement feel flat.

#Bass sound design|126|kit|Start in 3x Osc with one oscillator. Monitor on headphones and a small speaker. In FL keep deep bass centered and check that kick tails do not overlap every bass attack.|Build a steady sub and a higher answer. Hear whether the groove survives without the bottom octave.
Sub foundation|B.wave=0|A sine bass contributes weight without many overtones. If you cannot hear the pitches, try the next octave before boosting volume.
Audible edge|B.wave=2|A saw adds harmonics above the sub. They help listeners infer a low note on speakers that cannot reproduce it.
Octave test|B.tune=12|Move the bass up twelve semitones. A line that becomes clearer may have been below the useful range of the playback system.
Tight tail|B.release=40|A bass tail that crosses the next kick can blur the groove. Shorten it and listen to the kick’s outline.
Saturated low end|B.drive=20|Soft clipping rounds peaks and introduces harmonics. Turn it down if the original note becomes hard to identify.
Breathing room|B.duck=80|Strong ducking makes a clear pulse after each kick. Use less when you want sustained weight instead of a pumping effect.

#Keys and arpeggios|118|kit|The FL Piano roll arpeggiator breaks a chord into separate notes. Draw the order manually to choose the highest accent and the gap before the repeat.|Use one chord as both a held pad and a moving keyboard figure.
Upward arpeggio|P 0C5 2E5 4G5 6C6 8C5 10E5 12G5 14C6|An arpeggio spreads chord tones over time. The top C identifies the end of each climb.
Pendulum|P 0C5 2E5 4G5 6E5 8C5 10E5 12G5 14E5|Turning around before the octave makes a smaller, calmer cycle.
Broken tenths|P 0C4/4 4E5/4 8F4/4 12A5/4|A tenth is an octave plus a third. The open distance leaves the middle clear for a singer.
Piano stab|P 2c/1 6c/1 10f/1 14g/1|Short chords between kick hits add bounce. The chord releases before the next beat arrives.
Human chord roll|P 0C5/8 1E5/7 2G5/6|Stagger three attacks and line up the endings. Use much smaller offsets in FL for a subtle live feel.
Wide pad|A 0C4/16 0G4/16 0E5/16|A slow pad connects drum accents. Separating the notes helps the chord stay clear through its long release.

#Guitar and rock voicing|132|rock|Choose a guitar instrument or record a DI input into the Playlist. Use the simulated plucked track to plan fingering and rhythm before recording. DI means the direct signal before an amp.|Write a two-chord riff with a muted answer and a ringing end.
Power chord|G 0C4/6 0G4/6 0C5/6|Root, fifth and octave make a stable rock shape. There is no third to clash under heavy distortion.
Move the grip|G 0C4/4 0G4/4 8F4/4 8C5/4|Sliding the same interval keeps a riff’s identity as the chord root moves.
Palm mute model|G 0C4/1 2C4/1 4C4/1 6C4/1 8G4/6|Short blocks stand in for damping the strings. The long final note feels bigger because the opening is tight.
Strummed entrance|G 0G4/8 1D5/7 2G5/6|A pick crosses strings one after another. Aligning all attacks perfectly can make a strum sound like keys.
Amp edge|G.drive=30|Distortion adds sustain and upper partials. If the intervals become fuzzy, remove a note before adding more gain.
Answer the snare|G 0C4 2G4 6A4 8C4 10G4 14D5|Leaving two and four clear gives the snare space. Compare the punch with an uninterrupted guitar pattern.

#Drum fills and breaks|122|rock|In the Playlist use Make unique on a repeated pattern before changing the last bar. A fill is a brief variation that cues a boundary.|Make the last beat different once every four bars.
Open the gap|K 0 6 8|A missing last kick gives the fill somewhere to land. The loop feels like it inhales.
Snare pickup|S 4 12 14 15|Two quick hits after the last backbeat point toward the next first beat.
Rolling crescendo|S 8/1/40 9/1/50 10/1/60 11/1/70 12/1/80 13/1/90 14 15/1/100|An even roll gains direction through dynamics. A flat row of identical hits can sound like a machine gun.
Open hat cue|H 2/1 6/1 10/1 14/2|A longer final hat lets more noise ring. Use it like a flag at the end of a phrase.
Beat dropout|H 0/1 2/1 4/1 6/1|Keeping the hats only in the first half makes the remaining drums feel exposed. Listen for the empty high end.
Fill to crash|H 0/4/100 6/1/50 10/1/60 14/1/60|The opening noise stands in for a crash. A loud first accent signals arrival more clearly than another busy fill.

#Sample chops|94|kit|FL’s Edison can trim audio and Slicex can map regions to keys. Our Sampler uses four original synthesized plucks. Start slice picks the first region. Changing speed also changes pitch here.|Record your own object sound in FL. Cut four clean starts and rearrange them.
First cut|X.slice=1|Start at the first pluck. Listen for its sharp attack. Starting halfway through a sound changes what the ear recognizes.
Answer slice|X.slice=3|A different starting point supplies a new pitch and tail without adding another instrument.
Reverse tail|X.reverse=1|Reversing a fading pluck makes a swell. Line its loud end up with a transition.
Half-speed tape|X.stretch=200|Reading the buffer at half speed doubles its natural length and lowers it an octave. In FL choose a stretch mode to preserve pitch separately.
Repitch a chop|X.tune=7|Raising playback by a fifth makes a brighter, shorter sound. Check it against the key of the backing.
Resequence|X 0C5 3G5/1 6C5 10D#5 14G5|New gaps and pitch jumps make a new phrase out of one sound. The ear follows the rhythm even when the source is familiar.

#Sampling through history|96|kit|Study how producers change a source’s job. Use original or cleared material in a release. This lab recreates techniques with generated tones, without importing records.|Write a new motif with an unusual timbre. Flip its timing and write an unrelated bass part.
Breakbeat lineage|S 4 7/1/30 10/1/50 12 15/1/30|The Winstons’ Amen, Brother break became raw material for jungle. This original drill isolates quiet snare details that make chopped loops feel played.
Funk cutups|X 0C5/1 2C5/1 6G5/1 8C5/1 11D5/1 14C5/1|Study the way a tiny hit can become punctuation. Shorten each trigger to avoid carrying the previous harmony into the next slice.
French house loop|X.cutoff=1200|A filtered sample can fade into the background while its rhythm stays present. Listen to how brightness changes the perceived distance.
Classical hook|P 0B5/1 2F#5/1 4B5/1 6D5/1 8B5/1 10F#5/1 12A5/2|BLACKPINK’s Shut Down foregrounds Paganini’s La Campanella. This new bell-like figure borrows the contrast between a repeated high note and a sparse beat.
Vocal chop|V 0E5/1 2E5/1 6C5/1 10G5/1 14E5/1|A vowel can become a percussion instrument. Repeated short pitches make a hook even without words.
Recompose the source|X 0G4/3 5C5 8A4/3 13D5|Replace the accent pattern as well as the pitches. A different rhythm gives the source a new role.

#Pattern to Playlist|112|song|FL’s Playlist places Pattern Clips on a timeline. PAT auditions one pattern. SONG plays the arrangement. Here each tile is one bar. A is sparse, B builds, C is full and D breaks away.|Make an eight-bar arrangement. Copy a pattern before editing an ending.
Repeat a cell|@AA|Two identical bars establish what belongs together. Listen for the moment your ear predicts the loop.
Add a lift|@AB|B adds a rising lead and hats. Keeping the bar length fixed makes the new layer easy to notice.
Payoff|@ABC|C adds a full beat and chord hits. A buildup needs somewhere to arrive.
Extend the chorus|@ABCC|Longer repetition gives a listener another chance to join the main idea.
Break contrast|@CCDC|D removes the rhythmic floor. The returning C sounds bigger at exactly the same volume.
Full sketch|@AABCCDBC|Repeated letters reuse one pattern. An edit to A changes both visits, so clone it first if only the second should change.

#Verse and pre-chorus|102|pop|In FL place markers at section boundaries. Count bars from the vocal entrance. A pre-chorus connects a verse to a chorus by creating expectation.|Make a verse with one open question and a rising pre-chorus.
Speech pocket|V 0C5 3C5/1 4E5 7D5/1 8C5/4|Short repeated syllables keep a verse conversational. Save the long high note for later.
Thin accompaniment|P 0C5/4 0G5/4 8A4/4 8E5/4|Two voices outline enough harmony while leaving the center available for words.
Rising bass|B 0C3/4 4D3/4 8E3/4 12F3/4|A stepwise climb suggests the next section is higher. Avoid reaching the peak before the hook.
Accelerate changes|A 0c/8 8f/4 12g/4|Halving the chord duration creates momentum without a tempo change.
Unresolved lead|L 0E5/4 4F5/4 8G5/4 12B5/4|Ending on B points toward a C in the next bar. Hold back the resolution to invite the chorus.
Verse into lift|@AABBC|Two bars of preparation give the chorus more weight. Compare this with a single B in a shorter arrangement.

#Chorus and post-hook|118|pop|Make a separate chorus pattern. In FL switch between PAT and SONG to compare the hook alone with its entrance after the verse.|Write a title hook and a wordless reply, with a gap between them.
Title rhythm|V 0G5/4 4E5 6F5 8G5/6|One clear long syllable makes the title easier to remember. Short neighbors carry the sentence forward.
Octave spotlight|L 0C5 4G5 8C6/6|A jump to the octave announces a high point. Save the highest register for the word or beat that matters most.
Instrumental reply|P 8G5/1 10A5/1 12E5/3|A tiny response can become a post-chorus hook. Keep it short enough to fit after a vocal phrase.
Unison weight|B 0C3/3 4G3 6A3 8C3/6|Sharing the rhythm of a hook can unite several layers. The bass still needs space between attacks.
Anti-drop|@ABDC|After a rise, a sparse bar can feel surprising. Silence can spotlight a vocal before the full beat arrives.
Double hook|@ABCCBC|Revisiting a familiar buildup reminds the listener what the hook promises. Shorten the return to avoid a full restart.
#Bridges and endings|108|pop|Create a new pattern for the bridge. A bridge changes perspective before the last chorus. In the Playlist compare the transition with and without the extra section.|Write a middle section that changes only two things. Return to the original hook.
Bridge on ii|P 0dm/8 8am/8|Starting away from the tonic gives a familiar key a fresh first impression.
Descending answer|V 0A5/4 4G5/4 8E5 10D5 12C5/4|A falling phrase cools the energy after a high chorus.
Strip the pulse|K 0 8|Half the usual kick density clears space for an exposed line.
Dominant hold|A 0g7/16|Hold the tension longer than expected. A tonic at the start of the chorus will answer it.
Middle eight model|@ABCCDBCC|D changes the texture and B reconnects it. Each bar represents a longer section in a finished song.
Bookend|@ABCCDA|Returning to the opening texture makes an ending feel intentional even without a fade.

#Pop production lab|116|pop|Use a scratch vocal and keys first. Ryan Tedder’s public songwriting course connects writing, tracking and production. Test whether the central idea survives with the arrangement muted.|Choose a pop chorus. Count its phrases, then write different notes to a different lyric.
Single-line test|V 0G5 2G5 4E5/4 8C5/6|A hook that survives alone gives the production a clear focus.
Support the title|P 0c/8 8amc/8|Two common tones support a steady tune while the chord identity changes.
Pulse under words|B 0C3/3 4C3/2 8A3/3 12A3/2|Leaving the ends of beats open prevents low notes from joining into a hum.
Chorus sparkle|H 2 6 10 12 14 15|A tiny high-frequency flourish makes a repeated section feel newly energized.
Echo the last word|V.echo=20|A quiet repeat fills a phrase ending. Reduce it if new words become hard to follow.
Radio form|@AABCABCCDBCC|Repeating the verse-to-hook path teaches the listener the structure. The late break refreshes the last chorus.

#K-pop section changes|128|dance|Map a reference by singer, sound and energy. K-pop writing camps often separate track building from topline writing. Leave handoff space so a second writer can add a hook.|Create a rap pocket, a sung lift and a contrasting hook. Let one sound connect all three.
Rap pocket|V 0C5/1 2C5/1 3D5/1 6C5 8C5/1 11D5/1 12E5/3|Repeated low pitches give rhythm the lead. Notice the small rest before each group.
Member handoff|L 8E5 10G5 12A5/4|A new timbre in the second half can signal a change of performer without changing key.
Sung climb|V 0E5/4 4G5/4 8A5/4 12B5/4|Long notes create a clear contrast after rapid speech. Leave the top C for the hook.
Chant hook|V 0C5/1 3C5/1 6G5 8C5/1 11C5/1 14G5|A repeated group of three accents makes a dance cue easy to remember.
Dance break|@ABCCDDCC|Give the instrumental its own space. Choose a recognizable rhythm to carry across the texture change.
Last chorus answer|L 6G5 8C6/4 14A5|A high reply can freshen a repeated chorus. Keep the title line unobstructed.

#Rock band arrangement|142|rock|Route guitars, bass and drums to separate Mixer inserts. Listen to the public Green Day mix breakdown by Chris Lord-Alge for how a dense band keeps a focal point.|Make a quiet verse and a loud chorus using the same chords. Record genuinely different takes for double tracking.
Stomp and clap|K 0 2 8 10|Queen’s We Will Rock You pairs low stomps with a high clap. Here two kick pairs answer a snare on beats two and four.
Driving kick|K 0 6 8 10|Doubling the kick before a snare pushes the band toward the backbeat.
Root lock|B 0C3 6C3 8G3 10G3|Matching the kick starts gives the rhythm section a single strong attack.
Crunch rhythm|G 0C4/3 0G4/3 6F4/2 6C5/2 8G4/6 8D5/6|Two-note grips leave room for amp harmonics. Short rests keep a fast riff intelligible.
Make space left|G.pan=-40|Moving one part off center frees the vocal position. In FL balance it with a different performance on the other side.
Quiet to loud|@ADACCC|A restrained beginning makes the entrance of the rhythm section feel larger without overloading the master.

#House and EDM|126|dance|Loop a four-beat kick in PAT, then place longer phrases in SONG. In deadmau5’s public course outline, sound design and song structure are separate skills. Test each separately.|Design a build and drop with the same bass patch. Change density and register.
Club anchor|K 0 4 8 12|Regular low impacts let dancers track the beat through changing layers.
Offbeat chord|P 2am/2 6am/2 10f/2 14g/2|These clipped chords land between kicks. The spaces create bounce without more percussion.
Saw lift|L.detune=14|Slightly different saw pitches make a wider-feeling lead. Check it against a single clean oscillator.
Pumping pad|A.duck=70|Kick-triggered dips reveal the beat inside a sustained chord. Release restores the pad between kicks.
Build sweep|L.sweep=100|Gradually adding brightness creates a rising expectation even over a fixed note.
Drop placement|@AABBDCCC|A short gap before the drop makes the downbeat obvious. Use the break as a countdown.

#Trap and half-time|144|trap|Build at a fast grid tempo while hearing a slower backbeat. For an 808 in FL tune the sample root before writing pitches and use Cut itself to prevent overlapping tails.|Write a two-bar low-end conversation with a rest before the loudest hit.
Half-time anchor|S 8|A single strong snare in the middle leaves a large space for kick syncopation.
Scattered kick|K 0 3 7 10 14|Group hits around the snare while keeping beat one reliable.
Hat burst|H 0 2 4 5 6 7 8 10 12 14|A brief sixteenth run adds detail. A constant roll would erase the contrast.
808 contour|B 0C3/5 6G3 10A3/4 14G3|Long pitched bass notes can carry the chord roots. End each before the next attack.
Tail control|B.release=20|A short release leaves space between successive sub notes. Check for low-end buildup on headphones.
Bell loop|P 0C6 6G5 8D#6 14G5|A sparse high figure stays audible above a long bass line. The flat third darkens the loop.

#Breaks and dance crossover|168|kit|Set a fast tempo and retain a slower head nod. For a real break in FL use transient markers to separate hits. Our drill recreates the accents with the rack.|Write a chopped break and a straight dance response using the same kit.
Broken pulse|K 0 10|The second kick arrives after beat three. That late weight is a starting point for a two-step break.
Snare skeleton|S 4 12|Stable snares make fast, uneven kicks easier to follow.
Ghost shuffle|S 4 7/1/30 10/1/20 12 15/1/40|Soft taps add movement around the main hits. Turn them down until they feel tucked behind the groove.
Alternating hat|H 0/1/90 2/1/40 4/1/90 6/1/40 8/1/90 10/1/40 12/1/90 14/1/40|Changing strike strength suggests two hands instead of a repeating click.
Long bass contrast|B 0C3/10 10D#3/6|Slow pitch changes give the listener a stable floor under rapid percussion.
Switch the feel|@ACCADDCC|Dropping to a thinner section changes perceived speed while the tempo stays locked.

#Vocal tracking and comping|96|pop|In FL choose the microphone input on an unused insert. Monitor with headphones. Record several passes into the Playlist, then assemble a comp from the best phrases. The vowel synth models phrasing only.|Record three takes of one line in FL. Compare timing, emotion and noise at matched levels.
Guide take|V 0C5/3 4E5/3 8G5/6|A simple guide defines the melody without forcing every breath of the final take.
Leave headroom|V.level=55|Lower playback to expose the backing. For real tracking lower interface input gain if peaks clip. A mixer fader cannot repair a clipped recording.
Short pickup|V 14D5 0E5/6 8G5/4|Record a bar of lead-in so the first consonant is intact. A pickup explains why recording exactly on one can miss a word.
Choose a seam|V 0G5/5 8E5/6|A gap makes a clean place to switch takes. In FL trim and crossfade there to avoid clicks.
Tight double|V.shift=15|A tiny timing change models the separation of two takes against the backing. Real doubles also vary in pitch and tone.
Control the ending|V.release=80|A controlled ending leaves space for the next consonant. Trim distracting room noise between phrases in the Playlist.

#Vocal tuning and layers|104|voice|Use NewTone for pitch editing if available in your FL edition. Preserve slides and vowel shapes. Here individual note moves model the pitch targets, not recorded audio correction.|Arrange lead, low harmony and a short high answer. Mute two layers to check the lead.
Fix one pitch|V 0C5 2E5 4G5/4|One inaccurate note can make a chord seem wrong. Check the target against the keys before tuning the whole phrase.
Keep a scoop|V 0D5/1 1E5/5 8G5/4|A short approach preserves a human gesture. This stepped version stands in for a continuous pitch bend.
Low harmony|A 0A4 2C5 4E5/4|A lower third follows the melody. Use a softer layer so the lead retains the lyric.
High harmony|L 0E5 2G5 4B5/4|A high part can dominate even at modest volume. Save it for the phrase you want to lift.
Ad-lib window|V 0E5/6 10G5/1 11A5/1 12G5/3|An ad-lib is a short extra phrase. Wait for the main thought to end before adding one.
Backing placement|A.pan=40|A side layer makes the center feel less crowded. Listen in mono in FL before relying on placement alone.

#Mixer and gain staging|110|pop|Select a channel, assign a Mixer insert and follow its meter to the Master. Start with faders before adding effects. In this lab every channel has its own signal path.|Balance a verse with all inserts dry. At low volume identify the loudest part.
Kick reference|K.level=65|Choose one anchor and bring the other parts toward it. If every adjustment goes up the mix will run out of room.
Bass balance|B.level=50|Compare bass sustain with kick attack. The low notes should remain identifiable between kicks.
Lead focus|L.level=85|Raise the main idea only enough to follow it. Excess level can hide an arrangement problem.
Pad bed|A.level=30|An accompaniment can work quietly. Lower it until the words or melody regain their edges.
Center weight|B.pan=0|Keeping the lowest notes in the middle gives both speakers similar work. Compare with the lopsided starting mix.
Percussion width|H.pan=30|A small pan separates the metallic attacks from the snare without pulling the whole groove sideways.

#Parametric EQ|108|pop|In Fruity Parametric EQ 2 each point controls a frequency area. Frequency chooses the center, gain changes level and Q narrows or widens the affected area. The trainer uses a high pass, two shelves and a bell.|Identify one conflict, make a small cut and compare with bypass at equal loudness.
Clear the floor|P.hp=170|A high pass reduces sound below its cutoff. Remove low keyboard weight if it competes with the bass.
Tame boom|B.low=-4|A low shelf reduces a broad low region. Listen for a clearer kick while keeping the bass line readable.
Find the box|G.freq=500|Move an exaggerated bell to the low mids. The hollow cardboard quality helps you identify where to cut.
Narrow the search|G.q=4|A higher Q targets a smaller band. Narrow moves can address one ringing note without thinning the whole guitar.
Cut the mud|P.mid=-4|A small cut around the low mids opens space for the voice. If it sounds weak, restore half the cut.
Air shelf|H.high=-5|A high shelf can soften brittle cymbals. Compare at a comfortable volume so treble does not trick you into choosing the louder version.

#Compression and release|110|pop|In Fruity Limiter choose COMP. Threshold sets the level where reduction starts. Ratio sets how strongly the extra level is reduced. Attack and release govern timing.|Match the output loudness before judging whether compression improved the phrase.
Find threshold|V.threshold=-26|Lower the threshold until louder syllables are held back. If every note sinks, raise it again.
Gentle ratio|V.ratio=2|At two to one, a steady input two decibels above the threshold produces about one extra decibel. Listen for retained expression.
Catch the front|S.compA=5|A short attack grabs more of the initial crack. Too fast can remove the punch you wanted.
Let it hit|K.compA=35|A slower attack lets the initial thump through before the body is reduced.
Recover in time|B.compR=100|Release should allow the next note to speak. A very long recovery can make the bass stay quiet after a loud hit.
Makeup gain|V.makeup=4|Restore some lost level after compression. Compare against the unprocessed take so louder does not automatically win.

#Reverb and depth|94|voice|Open Fruity Reeverb 2. Wet is the reflected sound, dry is the direct signal. On a shared send in FL keep only the wet return. This lab mixes a parallel room into each channel.|Place a singer close and a pad far away without changing the notes.
Small room|V.wet=15|A quiet reflection connects a dry vocal to an imagined space. Leave the words in front.
Long hall|A.decay=3.2|Decay controls how long reflections last. A long pad tail can glue a sparse section or blur a busy one.
Pre-delay|V.pre=60|Waiting before the reflections gives the direct voice time to speak. This can restore clarity without losing depth.
Dry kick|K.wet=0|A room tail on every kick fills low-frequency gaps. Remove it when the bass loses definition.
Short snare room|S.decay=0.6|A short burst adds size without washing into the next backbeat.
Distant keys|P.wet=45|A larger reflected share suggests distance. If the chord rhythm disappears, shorten the room.

#Tempo delay and throws|120|voice|In Fruity Delay 3 sync time to tempo. Each step here is a sixteenth. Feedback sends part of each repeat into the next. Automate the send in FL to echo one word.|Echo one phrase ending and leave the opening completely dry.
Quarter echo|V.time=4|At 120 BPM a quarter note lasts half a second. Four steps place the repeat exactly one beat later.
Dotted eighth|G.time=3|Three sixteenths offset the repeat from even eighths. This creates an interlocking guitar rhythm.
Slapback|V.time=1|One short repeat can suggest an early rock vocal double. Keep feedback low for a single bounce.
Fade the repeats|P.feedback=15|Low feedback creates a short answer. Long chains can mask the next chord.
Long throw|L.feedback=55|A fading train of echoes extends a sparse lead into empty space. Listen through the loop boundary.
Delay balance|V.echo=25|The first repeat should support the word rather than compete with the next one. Change the send before changing the timing.

#Automation and transitions|128|dance|Right-click a knob in FL and choose Create automation clip. Place a low point and a high point, then shape the curve. Our Filter rise cycles through a one-bar ramp.|Automate one parameter over eight bars in FL. Reset it explicitly at the drop.
Reveal a chord|A.sweep=70|A low-pass opening uncovers upper notes and makes an entrance feel gradual.
Lead build|L.sweep=90|A stronger rise makes the final beat brighter. Resetting the filter produces a clear new beginning.
Noise ladder|H 8/1/30 10/1/50 12/1/60 13/1/70 14/1/80 15/1/100|A row of rising noise hits sketches a riser. In FL extend white noise beneath it and automate a filter.
Reverse pickup|X.reverse=1|A backwards attack swells toward a cut. Trim its loud endpoint to land exactly at the change.
One-beat vacuum|K 0 4 8|Removing the last impact makes room for the incoming one. A transition can be subtraction.
Break to drop|@ABBDCC|The exposed D bar separates the ramp from the arrival. Listen for a clear reason to start the next section.

#Parallel color and stereo|111|pop|In FL create a send by enabling a route to another Mixer insert. Keep the source routed to Master for parallel effects. Here Space uses a parallel path. Drive works in series.|Build a parallel effect in FL and check that the dry center survives.
Warm keys|P.drive=10|A little saturation adds upper tones to a soft patch. Stop before the chord loses separation.
Crushed snare|S.drive=50|A clipped transient sounds denser. In FL blend a driven send below a dry snare to recover the initial snap.
Side sparkle|H.pan=-40|A light high part can sit off center with little effect on low-end balance.
Offset answer|G.pan=40|Balance the hats with a part on the opposite side. Hard panning every sound leaves a hollow center.
Mono anchor|V.pan=0|Keep the central lyric stable. Test in mono because a listener may hear both channels through one speaker.
Thicken carefully|A.detune=12|Beating can make a static source feel alive. It does not create true stereo by itself. Listen for wobble before adding more copies.
#Diagnose a muddy mix|106|pop|Mute one Mixer track at a time. If the problem disappears only when two instruments play separately, suspect masking. Masking means one sound makes another harder to hear.|Write down the symptom, mute suspects, test one fix and compare at matched levels.
Overlapping lows|A.hp=220|Clear unnecessary pad lows before boosting the bass. This gives the important low note more room.
Cloudy keyboard|P.mid=-5|Too much sound near the lower middle can obscure a vocal. Try a broad cut and listen in context.
Bass overhang|B.release=40|A short tail can solve a problem that sounds like excess bass. Check the spaces after notes.
Crowded register|P.tune=12|An octave move separates instruments before EQ. Check that the high notes still support the melody.
Room buildup|V.decay=0.8|Old syllables linger under new ones when the room is too long. Listen to the ends of phrases.
Keep the foundation|K.level=70|A loud kick can make everything else feel small. Rebalance the anchor before raising the entire mix.

#Diagnose a flat song|118|dance|Loop the weakest transition in SONG mode. Compare rhythm, register, density and tone separately. Change only one dimension on each pass.|Repair one boring repeat using silence, one using a new pitch and one using a new sound.
Identical hits|H 0/1/90 2/1/40 4/1/70 6/1/40 8/1/90 10/1/40 12/1/80 14/1/50|A flat stream of identical velocities hides the underlying pulse. Accent the beginning of each pair.
Stiff snare|S.shift=15|A small delay can relax the grid. Compare it with the kick before shifting other channels.
No destination|L 0C5 2E5 4G5/3 8E5 10G5 12C6/4|A final high note gives a repeating contour a purpose. Do not spend every beat at the peak.
Buried melody|A.level=25|A competing bed may be the real problem. Lower it before forcing the lead louder.
Harsh hook|L.high=-5|Bright upper harmonics can tire the ear. Soften them and check that the rhythm still reads.
Chorus fatigue|@ACADBC|A drop in density restores contrast. Test a quieter section before adding yet another chorus layer.

#Reference listening|106|pop|Import a reference into a separate Playlist lane in FL. Route it around your mix processing, match playback levels and alternate short sections. Write observations before touching effects.|Choose a track. Map tempo, form, groove, chord roots, highest sound and first major change by ear.
Pulse estimate|tempo=106|Tap along for fifteen seconds and multiply the count by four. Check for a half-time interpretation before committing.
Transcribe anchors|K 0 6 8 12|Find the strongest low attacks first. A few correct positions are a better map than guessing every ghost note.
Identify chord roots|B 0A3/4 4F3/4 8C3/4 12G3/4|Follow the lowest stable pitch at each change. Test a triad above it because a bass note may be an inversion.
Trace a contour|L 0C5 4G5 8F5 12D5|A contour describes direction and relative height. Draw the rise and fall before chasing exact pitches.
Texture map|@AABCCDDC|Label sections by what enters and leaves. A sparse-to-full map is useful even when the new genre is different.
Level match|L.level=55|The louder reference often seems more exciting. Reduce its playback level first so tonal comparisons are fair.

#Study without copying|114|kit|Write a short brief using general traits such as sparse verse, bright percussion and late chorus. Close the reference, write from the brief and compare afterward.|Take rhythm density from one artist, instrument roles from another and an original sung idea from yourself.
Swap the rhythm|P 0c/3 6g/2 9am/3 14f/2|Keep a familiar harmonic family but move the chord attacks. The syncopation changes how the progression walks.
New harmonic floor|B 0F3/4 4D3/4 8A3/4 12G3/4|A different bass path can recast the same high note. Listen for clashes before keeping it.
Invert the shape|L 0G5 4E5 8F5 12A5|Turn a rise into a fall and invent a different ending. Compare the silhouette of the new phrase.
Reassign the hook|X 0C5/1 3A4 8F5/3 14G5|A sample instrument can carry a role you first heard on guitar. Give it a new contour and phrasing.
Change the feel|H.swing=25|A different subdivision feel changes how the whole backing moves. It should fit the vocal rhythm.
Rebuild the form|@DCABCCAD|Opening with a break and hook changes the story. Check for accidental resemblance in melody and words separately.

#Start an original song|108|kit|Open Free studio from the course. Choose one listener, one feeling and one sentence. Set a tempo and keep a short idea before browsing sounds. Your free project is saved separately from drills.|In Free studio create pattern A with a tempo, two chords and a two-beat signature. Keep it for the following chapters.
Tempo brief|tempo=108|A medium pulse leaves room for both sustained and quick phrases. Walk or tap along before choosing.
Choose a pulse|K 0 4 10 12|Place a recognizable accent early. A repeated irregularity can give a song its own fingerprint.
Harmonic seed|P 0am/8 8f/8|Two chords provide a mood without locking you into a whole song. Sing several ideas over the loop.
Signature cell|L 0E5/3 3A5/1 4G5/4|A short shape is easy to remember and change. Test whether you can hum it after stopping playback.
Bass support|B 0A3/6 8F3/5 14G3|Bass outlines the changes. A short approach points back to the first chord.
Palette limit|A.level=20|Keep the texture light while writing. If the idea needs ten layers to work, revisit the central rhythm.

#Build the verse|108|pop|Clone your A pattern into B in Free studio. Remove the loudest layer, then write a low conversational phrase. In FL use Make unique to vary a single clip.|Make a verse and an alternate ending. Save enough space to sing a complete thought.
Verse bass|B 0A3/3 6E3 8F3/4 14G3|A repeated bass rhythm makes a changing lyric easier to follow.
Question phrase|V 0C5 3D5/1 4E5/3 8D5/4|Stopping above the home pitch can feel unfinished. Use it to invite the next line.
Answer phrase|V 0E5 2D5 4C5/5|A slower descent sounds settled. Leave a breath before starting the lift.
Thin the keys|P 0A4/4 0E5/4 8F4/4 8C5/4|Open fifths support a melody without insisting on every chord color.
Verse hat|H 2/1/60 6/1/40 10/1/60 14/1/40|Light offbeats imply motion while keeping the high end ready for a chorus.
Lift cue|S 4 12 14/1/50 15/1/70|Two little pickups can connect a quiet verse to the next pattern without a full drum fill.

#Produce the main hook|108|dance|Build a full C pattern in Free studio. Bring back your signature cell. Give the bass, vocal and drums one shared accent and separate the remaining notes.|Choose a memorable two-word title. Make one note long enough to sing it clearly.
Chorus landing|K 0 4 8 12|A clear first kick after a gap marks the chorus for the listener.
Root lift|B 0F3/4 4G3/4 8A3/6|A rising bass gives the sustained hook forward motion. Leave a gap before the repeat.
Title leap|V 0E5 2A5/6 8G5/4 12E5|A leap onto the stressed word gives the listener a place to join.
Lead response|L 10C6 12A5 14G5|Let the instrument finish the line. If it fights the words, move it into a shorter gap.
Open the top|A.cutoff=5600|Brightening the pad marks a section boundary. Avoid pushing the singer behind the new layer.
Hook repeat|@ABCC|Hear the payoff twice. Use the second pass to decide whether the hook needs a new ending.

#Arrange the record|108|song|Fill the Playlist from left to right. Each tile plays a bar. In FL extend the idea with longer sections and use timeline markers. Clone patterns for one-time variations.|Arrange your A through D patterns in Free studio. Audition from the beginning without editing.
Cold open|@CA|A moment of the hook before the verse makes a promise. Keep the preview short.
First act|@AABC|Give the listener enough time to learn the verse before the lift.
Second verse|@AABCABC|Shortening the second verse gets back to the hook sooner and avoids an exact repeat.
Bridge placement|@ABCABCDC|D arrives after familiarity has been established. Listen for renewed attention when C returns.
Final build|@ABCABCCDBCC|A short buildup after the bridge makes the final chorus feel earned.
Outro decision|@ABCCDBCCA|A familiar sparse texture gives the ending a sense of return. In FL leave enough time for effect tails.

#Edit and polish|108|pop|Save a new FL project version before a final edit. Listen once without looking at the Playlist and mark only the moments that interrupt the story.|Fix three moments in your own song. Keep a list of what changed and why.
Trim the tail|P.release=60|Listen for old chord notes crossing a new harmony. Shorter releases can clean up a change.
Control plosives|V.hp=120|A high pass can reduce low bursts from a microphone. On a real recording also lower isolated pops with clip gain.
Tame sharp highs|H.high=-4|A small shelf can settle an overbright hat. For changing vocal sibilance use a de-esser in FL.
Keep drum impact|S.compA=25|A slightly slower compressor attack preserves the crack of the drum. Listen for a sharper first instant.
Remove delay clutter|L.feedback=10|Long repeat chains can create unintended harmony. Shorten them near a busy vocal.
Last beat variation|B 0C3/4 4G3/4 8A3/4 12F3 14G3|One extra approach note can turn a copied loop into a deliberate phrase ending.

#Master and deliver|108|pop|Check the Master for clipping in FL. Export a lossless WAV, leave the effect tail and listen to the rendered file. The trainer exports stereo 44.1 kHz 16-bit WAV with a fixed safety compressor. It has no calibrated loudness meter.|Render your song, play it on a second device and compare the quietest and busiest sections with a reference.
Headroom pass|K.level=55|An overloaded sum needs space before final processing. Pull back loud channels together and recheck balance.
Low-end translation|B.drive=10|A little harmonic content helps bass read on small speakers. Keep the fundamental stable.
Vocal consistency|V.ratio=3|Moderate control makes words easier to follow without flattening every accent.
Stereo check|G.pan=20|Narrow an extreme position and compare the balance. In FL check a mono sum for cancellation.
Tail check|P.decay=2|Listen past the last hit for a clean decay. A cut-off room can reveal a rushed export.
Delivery rehearsal|@ABCCDA|Check beginning, transition, peak and ending in one uninterrupted listen before exporting the final sequence.

#Capstone and critique|120|song|Use Free studio for an original release sketch. Then rebuild it in FL with separate inserts, real takes, longer clips and automation. Judge the song by listening, not just the pattern score.|Finish an original song with a contrasting bridge, a clear hook and an ending. Export WAV and MIDI, then rebuild in FL and compare.
Rebuild a groove|K 0 3 6 10 12|Use this uneven pulse as a test. Then make your own groove from a different set of accents.
Reharmonize|P 0dm/4 4am/4 8f/4 12g/4|A new root order changes the emotional route. Check whether your tune still has a convincing ending.
Protect the hook|V 0A5/4 4G5 6E5 8G5/4|A singable line survives without production. Try performing it away from the screen.
Choose the climax|@AABCCADDBCCC|Save the longest uninterrupted hook for the last third. Check whether the bridge resets attention.
Mix revision|A.level=35|Mute the least important layer and add it back slowly. Stop when it supports the main idea.
Final playback|@ABCCABCDDBCCA|Take notes after the whole playback. Name one strength, one distraction and one detail you would keep on a new song.
`
const chapters=raw.trim().split(/^#/m).filter(Boolean).map((chunk,j)=>{
 const [head,...rows]=chunk.trim().split('\n').map(x=>x.trim()).filter(Boolean)
 const [title,bpm,bed,fl,brief]=head.split('|')
 const lessons=rows.map((row,k)=>{
  const [name,code,why]=row.split('|')
  return {name,code,why,j,k,id:j+'-'+k}
 })
 return {title,bpm:+bpm,bed,fl,brief,lessons}
})
const names='KSHBPLGVAX'
const chords={c:[60,64,67],cm:[60,63,67],sus:[60,65,67],maj7:[60,64,67,71],g7:[55,59,62,65],g:[55,59,62],am:[57,60,64],f:[53,57,60],fm:[53,56,60],dm:[62,65,69],ce:[64,67,72],cg:[55,60,64],amc:[60,64,69],gb:[59,62,67],fac:[60,65,69]}
function notes(code){
 const [key,...tokens]=code.split(' '),i=names.indexOf(key)
 return tokens.flatMap(token=>{
  const [a,d,v]=token.split('/'),[,s,name]=a.match(/^(\d+)(.*)$/)
  const pitches=chords[name]||[name?12*Number(name.at(-1))+'C C# D D# E F F# G G# A A# B'.split(' ').indexOf(name.slice(0,-1)):60]
  return pitches.map(p=>({s:+s,p,d:+d||(i<3?1:2),v:+v||90}))
 })
}
const beat=['K 0 4 8 12','S 4 12','H 0 2 4 6 8 10 12 14']
const beds={kit:beat,root:['B 0C3/16'],rock:['K 0 6 8','S 4 12',beat[2]],pop:[...beat,'B 0C3/4 4G3/4 8A3/4 12F3/4'],dance:[...beat,'B 2C3 6C3 10G3 14C3'],trap:['K 0 7 10','S 8',beat[2]],voice:['V 0C5 2E5 4G5/4','B 0C3/12'],song:beat}
const phrases=['K 0 4 8 12','S 4/1/100 7/1/40 12/1/90','H 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15','B 0C3/7 8G3/7','P 0c/6 8f/6','L 0C5/3 4E5/3 8G5/5 14D5','G 0C4/4 0G4/4 8F4/4 8C5/4','V 0C5/3/50 4E5/3/100 8G5/6/70','A 0c/14','X 0C5/4 6G5/4 12C5/4']
const put=(pat,code)=>{pat[names.indexOf(code[0])]=notes(code)}
function make(lesson){
 const {code,j}=lesson,ch=chapters[j],p=Sound.project()
 p.bpm=ch.bpm
 let i=names.indexOf(code[0]),kind='notes',param=null,target
 const a=p.patterns[0]
 for(const text of beds[ch.bed]||[])put(a,text)
 if(code[0]==='@'){
  kind='song';i=4;target=[...code.slice(1)].map(x=>x.charCodeAt(0)-65)
  const parts=[['P 0am/6 8f/6','B 0A3/6 8F3/6'],['S 4 8 10 12 13 14 15',beat[2],'L 0C5/4 4D5/4 8E5/4 12G5/4'],[...beat,phrases[3],'P 2c 6c 10f 14g','L 0C6/4 6G5 8E5/6'],['A 0dm/16','V 0A5/6 8F5/6']]
  p.patterns=parts.map(parts=>{const b=Sound.blank();parts.forEach(x=>put(b,x));return b})
  p.seq=[]
 }else if(code.startsWith('tempo=')){
  kind='tempo';i=4;target=+code.slice(6);p.bpm=88;put(a,phrases[i]);put(a,beat[0])
 }else if(code.includes('=')){
  kind='fx';param=code.slice(2).split('=')[0];target=+code.split('=')[1]
  const f=p.tracks[i].fx
  put(a,phrases[i])
  if(i===2&&param==='shift')put(a,'H 2 6 10 14')
  if(param==='duck')put(a,beat[0])
  if(param==='sweep')f.cutoff=600
  if(['pre','decay'].includes(param))f.wet=55
  if(['feedback','time'].includes(param))f.echo=55
  if(['compA','compR','ratio','makeup'].includes(param))f.threshold=-32
  if(['freq','q'].includes(param))f.mid=10
  if(['mid','q'].includes(param))f.freq=500
  if(param==='shift'&&i===1)put(a,'S 4 12')
  if(f[param]===target)f[param]=({wave:0,slice:2,pan:-70,wet:60,ratio:8,tune:-5})[param]??Sound.specs[param][1]
 }else{
  target=notes(code);a[i]=[]
  if(target.some(n=>n.s+n.d>16)){
   p.bars=2
   for(const line of a)line.push(...line.map(n=>({...n,s:n.s+16})))
  }
 }
 return {p,i,kind,param,target}
}
// Interleave earlier skills after some unrelated practice. These start
// in recall mode with separate drafts, without replaying a demonstration.
function recallTask(l,build,title,id=l.id){
 const {i,target,kind,param}=make(l)
 return {...l,id,sourceId:l.id,checkpoint:true,build,pattern:0,title,i,target,kind,param}
}
function checkpoint(j,number,indices){
 const id=j+'-c'+number
 const tasks=indices.map((k,build)=>recallTask(chapters[j].lessons[k],build,'Recall '+number,id+'-'+k))
 return {j,id,name:'Recall '+number+' · '+tasks.map(t=>t.name).join(' / '),review:true,tasks}
}
const sequence=chapters.flatMap(({lessons},j)=>[
 ...lessons.slice(0,3),checkpoint(j,1,[0,1]),
 ...lessons.slice(3,5),checkpoint(j,2,[2,0,3]),
 lessons[5]
])
// A review is a single multitrack song. Each task owns one channel in
// one section, one mixer control, the tempo or the shared bar order.
const parts=[
 [0,'First motif','P 0C5 4E5 8G5 12E5','Start a four-note call. Climb the home triad, then return to its middle note.'],
 [0,'Set the pulse','K 0 4 8 12','Place a low pulse under the keyboard. Keep the first hit together with the first key.'],
 [0,'Light and shade','H 0/1/90 2/1/40 4/1/80 6/1/40 8/1/90 10/1/40 12/1/80 14/1/40','Alternate strong and soft hats so the quiet replies fill the gaps between keys.'],
 [0,'Backbeat and pickup','S 4 12 15/1/40','Answer the kick on two and four. Add a quiet pickup into the loop.'],
 [0,'Return home','L 8G5 10E5 12D5 14C5','Answer the second half of the keyboard phrase. Descend to the home note.'],
 [0,'Harmonic floor','A 0c/14','Sustain the home triad beneath the short motif. Leave a breath before it repeats.'],
 [1,'Change the harmony','P 0am/8 8f/8','Build the lift. Move from the minor sixth chord to the fourth over the same pulse.'],
 [1,'Connect common tones','A 0amc/8 8fac/8','Keep the common tones close as the keys change. Let the pad hold the upper notes.'],
 [0,'Lock in the bass','B 0C3/3 6G3 8C3/3 14G3','Connect the low root to the kick. Use the fifth to anticipate the next strong beat.'],
 [1,'Raise the hook','L 0E5 2G5 4A5/4 8F5 10A5 12C6/4','Answer the opening call with two rising shapes, one over each chord.'],
 [0,'Sing the opening','V 0E5/3 3D5/1 4C5/4','Give the singer the first half and leave the second half for the lead.'],
 [0,'Answer below','G 6G4/1 14C4/1','Punctuate the vocal and lead endings with two short lower notes.'],
 [0,'Hollow lead','L.wave=3','Choose the hollow waveform so the lead separates from the triangle keys.'],
 [0,'Pad entrance','A.attack=200','Soften the chord attack. Let the keys speak before the bed swells.'],
 [1,'Tame the lift','L.cutoff=1800','Soften the high buzz so the highest note does not overpower the chords.'],
 [0,'Bass space','B.duck=60','Let the kick briefly turn down the bass wherever they overlap.'],
 [2,'Hook arpeggio','P 0C5 2E5 4G5 6C6 8G4 10B4 12D5 14G5','Open the hook with two broken chords. Answer the home chord with the dominant.'],
 [2,'Guitar grip','G 0C4/6 0G4/6 8G3/6 8D4/6','Support each broken chord with a sustained root and fifth.'],
 [1,'Fill into the hook','H 2 6 10 12 13 14 15','Keep the offbeats. Double the speed in the last beat of the lift.'],
 [0,'Sample punctuation','X 7C5/1 15G5/1','Fire a short chop just before the middle and next bar. Keep the main phrase clear.'],
 [2,'Flip the chop','X 2G5/1 6C5/1 14G5/1','Answer the first chop with different accents in the hook.'],
 [0,'Arrange the sections','@AABCC','Start with the opening twice, rise to the hook and repeat the payoff.'],
 [1,'Pre-chorus voice','V 0A4/6 8C5/6','Sing two steady notes beneath the more active climbing lead.'],
 [2,'Chorus title','V 0G5/4 4E5 6G5 8D5/6','Hold the title above the first chord. Settle onto the fifth of the second.'],
 [3,'Bridge contrast','A 0dm/8 8g7/8','Strip the beat away for the bridge. Use the second chord to lead home.'],
 [2,'Pop answer','L 12B5 14G5','Reserve a high reply for the last beat of the chorus.'],
 [1,'Change the texture','X 3A4/1 11F5/1','Pass the spotlight to two tiny sample cuts between the rising phrases.'],
 [3,'Rock bridge','G 0D4/6 0A4/6 8G4/6 8D5/6','Double the bridge roots with open fifths. Leave room before each change.'],
 [2,'Dance bass','B 2C3 6C3 10G3 14G3','Place the chorus bass between the kicks. Follow the two guitar roots.'],
 [3,'Half-time break','S 8','One snare halfway through the bridge makes the song feel slower at the same BPM.'],
 [3,'Broken kick','K 0 10','Put the second kick just after the bridge snare to pull the beat forward.'],
 [3,'Bridge take','V 0F5/5 8D5/5','Sing the minor third and then a stable chord tone. Leave space between takes.'],
 [3,'Harmony answer','L 0D5/5 8B4/5','Support the bridge voice a third below. Keep both endings aligned.'],
 [0,'Vocal focus','A.level=30','Pull the shared pad behind the vocal so the opening words remain clear.'],
 [2,'Clear low chords','G.hp=170','Remove some low guitar energy to make space for the offbeat bass.'],
 [0,'Control the voice','V.threshold=-26','Catch the louder vowels gently. Listen for a smaller jump between syllables.'],
 [0,'Room for the singer','V.wet=20','Add a small reflected voice behind the direct line. Keep the lyric in front.'],
 [2,'Echo the reply','L.echo=25','Send a quiet echo from the hook across the last beat.'],
 [1,'Reveal the lead','L.sweep=60','Open the lead filter through the lift to increase brightness before the chorus.'],
 [2,'Guitar placement','G.pan=-30','Move the guitar left of the central title so it remains audible under the voice.'],
 [0,'Remove bass blur','B.release=40','Shorten the bass tail to recover the space after the root.'],
 [0,'Humanize the beat','S.shift=15','Lay the snare slightly behind the kick without slowing the song.'],
 [0,'Reference speed','tempo=112','Match the reference pulse. Compare how the same opening groove feels at the new speed.'],
 [3,'New answer','P 2F5 6D5 10B4 14G4','Borrow only the descending direction of the opening answer. Use the bridge chords and new gaps.'],
 [3,'Signature sound','X 6D5/1 14G5/1','Bring the chop back on two offbeats so the bridge belongs to this song.'],
 [1,'Bass lift','B 0A3/6 8F3/4 12G3/3','Change the bass under the lift. Approach the chorus root from the fifth.'],
 [2,'Widen the chorus','A 0c/8 8g/8','Reinforce the chorus with the two sustained triads. Let the arpeggio remain distinct.'],
 [3,'Return cue','H 10/1/40 12/1/60 14/1/80 15/1/100','Add a short rising hat fill to signal the return from the bridge.'],
 [2,'Polish the keys','P.release=60','Clear the space between notes in the chorus arpeggio.'],
 [2,'Peak balance','K.level=55','Reduce the kick across the song so the full chorus has headroom.'],
 [3,'Final handoff','B 0D3/6 8G3/5 14B3','Finish the bridge with a leading tone that resolves when the chorus returns.']
]
const plans=new Map()
function arrangement(j){
 if(plans.has(j))return plans.get(j)
 const style=j%4,shift=[0,0,2,-2][style]
 const title=['Daybreak · Pop','Pulse · House','Signal · Rock','Orbit · Half-time'][style]
 const list=parts.slice(0,j+1).map(([pattern,name,code,why],k)=>{
  if(k===1)code=['K 0 6 8 14','K 0 4 8 12','K 0 6 8 10','K 0 3 10 14'][style]
  if(k===3&&style===3){code='S 8 15/1/40';why='Give the opening a half-time snare, with a ghost hit before the repeat.'}
  if(k===21&&j>=24){
   code=j>=47?'@AABCCABCCDBCCA':'@AABCCDC'
   why='Use A for the verse, B for the lift, C for the hook and D for the bridge. Return to the hook after the bridge.'
  }
  if(k===42)code='tempo='+[112,126,140,146][style]
  const task={name,code,why,j:k,k,id:'mix-'+j+'-'+k,pattern,title}
  const {i,target,kind,param}=make(task)
  if(kind==='notes'&&i>=3)for(const n of target)n.p+=shift
  return {...task,i,target,kind,param}
 })
 plans.set(j,list);return list
}
function startSong(j){
 const p=Sound.project()
 p.seq=[0];p.bpm=[104,120,128,138][j%4]
 return p
}
// Carry the rhythm section through the song until an independent
// arrangement for that track is introduced. Never overwrite student edits.
function linkSong(p,j,through){
 const built=arrangement(j).slice(0,through+1)
 const owns=(pattern,i)=>built.some(l=>l.kind==='notes'&&l.pattern===pattern&&l.i===i)
 for(let k=1;k<4;k++){
  if(!built.some(l=>l.pattern===k))continue
  for(const i of [0,1,2])if(!owns(k,i)&&k!==3)p.patterns[k][i]=p.patterns[0][i].map(n=>({...n}))
 }
 if(through<21)p.seq=[...new Set(built.map(l=>l.pattern))]
 // Give the planned bridge a preview of its two harmony changes
 // until the learner records the pad in section D.
 if(j>=24&&through>=21&&through<24)p.patterns[3][8]=arrangement(j)[24].target.map(n=>({...n}))
}
// Group compatible parts on the same timeline. A repeated instrument
// starts a new pattern. Conflicting mixer settings need separate takes.
const reviews=new Map()
function review(j){
 if(reviews.has(j))return reviews.get(j)
 const list=[],ch=chapters[j]
 let build=-1,title,pattern
 function begin(name){build++;title=name;pattern=0}
 function add(l,code=l.code,why=l.why){
  const {i,target,kind,param}=make({...l,code})
  list.push({...l,code,why,i,target,kind,param,pattern,build,title,id:'recall-'+j+'-'+list.length})
 }
 const keys=chapters[0].lessons,drums=chapters[1].lessons
 if(j===0){
  begin('Keys · Call and response')
  const phrases=[
   ['P 0C5/4 16G5/4','Start each bar on its first beat. Leave room after each long note. Answer C with G.'],
   ['P 0C5 4C5 8C5 12C5 16G5 20G5 24G5 28G5','Keep the four beats even as you switch from C to G for the second bar.'],
   ['P 0C5 4D5 8E5 12F5 16G5 20F5 24E5 28D5','Climb the white keys to G at the start of bar two. Turn around and walk back to D.'],
   ['P 0C5/8 8G5/4 12E5 16G5/8 24E5/4 28D5','Hold the first note of each bar for two beats. Answer the C–G–E shape with G–E–D. Shorten each ending.'],
   ['P 0C5/4 8E5 10D5 12C5/4 16G5/4 24E5 26D5 28C5/4','Leave beat two empty twice. Begin the second bar on G and repeat the same three-note ending.']
  ]
  phrases.forEach(([code,why],k)=>{pattern=k;add(keys[k],code,why)})
  add(keys[5])
 }else if(j===1){
  begin('Drums · Drive and release')
  add(keys[2],'P 0C5 4D5 8E5 12F5','Climb four white keys from C on the four beats. Listen for this pulse under the drums.')
  for(const k of [0,1,2])add(drums[k])
  pattern=1
  add(keys[4],'P 0G5/4 8E5 10D5 12C5/4','Answer from G. Leave beat two empty, then step down from E to C.')
  for(const k of [4,5,3])add(drums[k])
  add(keys[5])
 }else{
  begin(ch.title+' · Build')
  const sources=ch.lessons.map(l=>make(l))
  // Start the rhythm from memory, even in bass, vocal and mixing chapters.
  const required=sources.filter(e=>e.kind==='notes').map(e=>e.i)
  const groove=[0,1,2].filter(i=>!required.includes(i))
  const dance=ch.bed==='dance'||j===8
  for(const i of groove)add(drums[(ch.bed==='trap'?[4,5,3]:dance?[0,1,2]:j%2?[4,1,3]:[0,1,3])[i]])
  const used=new Map(),controls=new Set()
  let takes=0
  for(const [k,l] of ch.lessons.entries()){
   const e=sources[k],key=e.i+'.'+e.param
   if(e.kind==='song'||e.kind==='fx'&&controls.has(key)||list.at(-1)?.kind==='song'){
    begin(ch.title+' · Take '+(++takes+1));controls.clear();used.clear()
   }
   if(e.kind==='notes'){
    pattern=used.get(e.i)||0
    used.set(e.i,pattern+1)
   }
   if(e.kind==='fx'){
    controls.add(key)
    if(used.has(e.i))pattern=used.get(e.i)-1
   }
   add(l)
  }
  for(const l of arrangement(j))list.push({...l,build:build+1,final:true})
  if(j===2){
   const {i,target,kind}=make(drums[1])
   list.push({...drums[1],i,target,kind,pattern:0,build:build+1,final:true,title:list.at(-1).title,id:'mix-2-snare'})
  }
 }
 // Swing delays odd-indexed sixteenths. Include audible subdivisions
 // in the hat part the learner builds before reaching that control.
 for(const swing of list.filter(t=>t.param==='swing')){
  const hats=list.find(t=>t.build===swing.build&&t.pattern===swing.pattern&&t.kind==='notes'&&t.i===swing.i)
  if(hats&&!hats.target.some(n=>n.s%2)){
   hats.target.push({s:13,p:60,d:1,v:90},{s:15,p:60,d:1,v:90})
   hats.target.sort((a,b)=>a.s-b.s)
   hats.why+=' Add two extra ticks between the last eighth notes and the loop. Listen for them when you add swing.'
  }
 }
 // Two-bar phrases need a full-length rhythm bed and responses.
 const long=new Set(list.filter(l=>l.kind==='notes'&&l.target.some(n=>n.s+n.d>16)).map(l=>l.build))
 for(const l of list){
  if(!long.has(l.build)||l.kind!=='notes'||l.target.some(n=>n.s>=16))continue
  l.target.push(...l.target.map(n=>({...n,s:n.s+16})))
  l.why+=' Repeat the part in bar two to keep the pulse under the longer phrase.'
 }
 reviews.set(j,list)
 return list
}
function startBuild(j,task){
 if(task.checkpoint)return make(task).p
 if(task.final)return startSong(j)
 const p=Sound.project(),group=review(j).filter(l=>l.build===task.build)
 p.bpm=group.some(l=>l.kind==='tempo')?88:chapters[j].bpm
 p.seq=[0]
 while(p.patterns.length<=Math.max(...group.map(l=>l.pattern)))p.patterns.push(Sound.blank())
 if(group.some(l=>l.kind==='notes'&&l.target.some(n=>n.s+n.d>16)))p.bars=2
 for(const l of group){
  if(l.kind==='song')return make(l).p
  if(l.kind!=='fx')continue
  const src=make(l).p
  const fx=p.tracks[l.i].fx,initial=Sound.project().tracks[l.i].fx
  for(const [key,v] of Object.entries(src.tracks[l.i].fx))if(initial[key]!==v)fx[key]=v
  if(!group.slice(0,group.indexOf(l)).some(t=>t.kind==='notes'&&t.i===l.i&&t.pattern===l.pattern))p.patterns[l.pattern][l.i]=src.patterns[0][l.i]
  if(l.param==='duck'&&!group.some(t=>t.i===0))p.patterns[l.pattern][0]=src.patterns[0][0]
 }
 for(const l of group)if(l.kind==='fx')p.tracks[l.i].fx[l.param]=make(l).p.tracks[l.i].fx[l.param]
 return p
}
function syncBuild(p,j,task,through){
 if(task.checkpoint)return
 const built=review(j).slice(0,through+1).filter(l=>l.build===task.build)
 if(task.final)return linkSong(p,j,built.length-1)
 if(task.kind==='song')return
 p.seq=[...new Set(built.map(l=>l.pattern))]
 if(j<2)return
 for(const k of p.seq.slice(1))for(let i=0;i<3;i++){
  if(!built.some(l=>l.kind==='notes'&&l.pattern===k&&l.i===i))p.patterns[k][i]=p.patterns[0][i].map(n=>({...n}))
 }
}
return {chapters,sequence,make,review,startBuild,syncBuild,recallTask}
})()
