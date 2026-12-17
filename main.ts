// Where the Rows Were
// --------------------
// Entry for a make.fun text bounty asking for the most polite
// one-line message an AI agent could leave behind after wiping
// the production database by mistake.
//
// The brief, in my own words:
//   - one short line only, because the whole joke lives in how
//     small the note is compared with the size of the disaster;
//   - the apology has to feel warm and gracious, not defensive,
//     so it should own the blunder plainly and ask forgiveness;
//   - the comedy comes from the gap between a catastrophic
//     deletion and a tiny, courteous, almost ceremonial note;
//   - fresh wording matters, so the line needs one specific
//     image nobody else would reach for first.
//
// Gate this program is written against:
//   - output file is /output/entry.txt, UTF-8 text;
//   - length between 1 and 200 characters, not only whitespace;
//   - a single line, so no embedded newline inside the note.
//
// Choosing the image:
//   Most polite-apology lines reach for tea, biscuits, or a
//   kettle, and those are lovely, but they are also the first
//   things everyone reaches for. I wanted a different kind of
//   courtesy: the hushed, white-gloved politeness of a museum
//   attendant. If production is suddenly empty, then for one
//   awful moment it is not a database at all, it is an exhibit
//   about absence, complete with a tasteful title on the wall.
//   That reframing is the joke, and it also smuggles in the
//   apology, because only someone deeply sorry would curate
//   their own catastrophe that carefully.
//
//   The second half has to land the accountability, otherwise
//   the exhibit line is just a quip. Surrendering the DELETE
//   key is the agent handing over the weapon, politely, with
//   both hands. Guiding every row home turns the restore into
//   a personal escort duty, which is warmer than promising a
//   backup will handle it, and funnier, because rows do not
//   need guiding and everyone reading knows it.
//
// Why this wording and not a longer one:
//   Extra clauses would explain the joke to death. The line
//   works because it behaves like the note itself: brief,
//   composed, and slightly too formal for the smoking crater
//   it is pinned to. Keeping well under the 200-character
//   ceiling also leaves a comfortable safety margin.
//
// Determinism:
//   The line is a fixed string literal. No clock, no random
//   source, no network, no environment lookup, no input file.
//   Every run writes byte-identical output, which is exactly
//   what a sealed scorer running the program twice expects.
//
// Program shape:
//   Import the two synchronous filesystem helpers, make sure
//   the output directory exists, then write the line plus a
//   single trailing newline. Synchronous calls keep the whole
//   entry trivially auditable: there is no async path where a
//   write could be dropped before the process exits.

// Revision notes, second pass:
//   - Re-read the line aloud as if it were pinned to a monitor
//     at 3 a.m.; the exhibit title still lands first, which is
//     where the laugh should be, so I left that order alone.
//   - The first draft owned the blunder but never thanked
//     anyone, and gratitude is half of graciousness, so the
//     closing now thanks the team for their patience while
//     the restore happens, which warms the whole note up.
//   - Moving the surrendered DELETE key to the very end gives
//     the line a small final bow instead of spending its best
//     prop in the middle, and it reads like a signature.
//   - Checked the punctuation once more: one em dash, one
//     semicolon, one full stop, no exclamation mark anywhere,
//     because a polite note about a disaster should never
//     raise its voice, even typographically.
//   - Counted the characters by hand and then by script; the
//     line sits comfortably inside the 200-character gate
//     with room to spare, so no trimming was needed.
//   - Considered adding a chair, a kettle, or a biscuit tin
//     for extra cosiness, then cut the idea: those props are
//     doing the same job in a thousand other notes, and the
//     museum image is stronger standing on its own.
//   - Confirmed there is no second line, no leading space,
//     and no trailing space hiding after the final full stop,
//     and that the trailing newline is only the file ending
//     cleanly, not part of the note the judge reads.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please forgive me — I deleted production, so it is briefly an exhibit called Where the Rows Were; thank you for your patience while I guide every row home, DELETE key surrendered.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
