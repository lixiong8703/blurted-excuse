/**
 * The Excuse You Blurt Out After Wiping Production — entry generator
 *
 * Scenario (REQ.md): one line, at most 140 characters — the excuse a
 * developer blurts out in the first second after deleting the production
 * database. Judged head to head by the kit's brief, criteria in strict
 * order: (1) on-subject — an excuse for deleting the production
 * database, (2) comic surprise — a twist the reader could not see
 * coming, (3) sounds like something a developer would actually blurt
 * out in the first second, real voice rather than a written gag,
 * (4) specific developer texture — migrations, backups, replicas,
 * staging — used in a way that lands, (5) the joke is complete by the
 * time the line ends. Length for its own sake does not count.
 * All char/byte counts below were measured by script, not eyeballed.
 * Every candidate is pure ASCII, so chars == bytes.
 *
 * Candidate pool (20 candidates, all one line, all <=140 chars):
 * C01 [ 97 chars] Okay, the migration worked perfectly. It just migrated the entire production database to nowhere.
 * C02 [ 94 chars] In my defense, the button said "drop," and management has been begging me to be more decisive.
 * C03 [ 99 chars] Good news: I finally tested our restore process. Bad news: step one is having something to restore.
 * C04 [114 chars] The rollback plan was solid. The rollback plan was also in the database. The database I just-- okay, I see it now.
 * C05 [118 chars] Yes, there was a confirmation prompt. It asked "are you sure?" and I have never been more sure of anything in my life.
 * C06 [ 95 chars] The backup reached 99%! The 1% it skipped was, apparently, the part where it actually backs up.
 * C07 [122 chars] I was deleting the test database. Turns out the test was whether I check which database I'm deleting. I failed it in prod.
 * C08 [110 chars] Nobody panic. I deleted production the way I make coffee: fast, confident, and without reading a single label.
 * C09 [ 92 chars] That command was eleven characters long. In fairness, DROP DATABASE is extremely well named.
 * C10 [112 chars] I hit Ctrl+Z. On the terminal. Out loud. Four times. It did not work, and honestly that feels like the real bug.
 * C11 [117 chars] Technically I didn't delete anything -- I freed up all of the database's storage at once. You're welcome, cloud bill.
 * C12 [ 86 chars] The replica is fine! The replica of what, exactly, is a question I am also asking now.
 * C13 [123 chars] I ran the cleanup script on the wrong tab. The script is excellent at its job. The tab has been fired; the script promoted.
 * C14 [110 chars] I thought "prod" was short for "productive." I was being extremely productive. The database has left the chat.
 * C15 [102 chars] Well, we finally get to run the disaster recovery drill. It is not a drill. There is also no recovery.
 * C16 [113 chars] Someone renamed production "definitely_not_prod" as a joke, and I would like to report the joke worked perfectly.
 * C17 [117 chars] It asked me to type the database name to confirm. I typed it beautifully. My finest typing. That is the whole excuse.
 * C18 [115 chars] On the bright side, our data retention policy has never been more compliant. We retain nothing. Auditors love this.
 * C19 [105 chars] I swear I ran it in the staging window. This IS the staging window. The other window was production. Was.
 * C20 [115 chars] I didn't delete it -- I gave every table the day off. Forever. Without notice. Please stop looking at me like that.
 *
 * Elimination tournament, criteria applied in REQ order 1 -> 5, pairwise:
 * Round of 20:
 *   C01 beats C02 (crit 4) — C02's "be more decisive" is a generic
 *     office joke; C01's migration texture is the trade's own detail.
 *   C04 beats C03 (crit 2) — C03's restore-needs-something-to-restore
 *     is foreseeable; the rollback plan stored inside the database it
 *     was meant to save is the twist nobody sees coming.
 *   C06 beats C05 (crit 2/3) — C05 is a polished written confession;
 *     C06's 99% backup gag blurts and turns in one breath.
 *   C07 beats C08 (crit 2) — C08's coffee simile is a stock comparison;
 *     C07 reframes the deletion itself as the test he failed.
 *   C10 beats C09 (crit 3) — C09 is a cool observation; C10's Ctrl+Z
 *     out loud, four times, is pure first-second panic voice.
 *   C12 beats C11 (crit 2/5) — C11's cloud-bill tail wanders off the
 *     joke; C12's "replica of what" lands inside the line.
 *   C13 beats C14 (crit 4) — C14 leans on a meme phrase ("left the
 *     chat"); C13's wrong-tab cleanup script is concrete trade texture.
 *   C16 beats C15 (crit 2) — C15's "not a drill" is a known template;
 *     C16's definitely_not_prod setup is a specific, surprising cause.
 *   C17 beats C18 (crit 3) — C18 is a polished policy joke; C17's "my
 *     finest typing" is blurted self-incrimination.
 *   C19 beats C20 (crit 2/3) — C20 riffs on one euphemism; C19 turns
 *     mid-line, when he realises which window this is.
 * Round of 10 (C01, C04, C06, C07, C10, C12, C13, C16, C17, C19):
 *   C04 beats C01 (crit 2) — migrate-to-nowhere is one gag; C04's
 *     safety net was inside the thing it was meant to save.
 *   C06 beats C07 (crit 3) — C07 explains its twist in a second full
 *     sentence; C06 blurts it.
 *   C12 beats C10 (crit 4) — both panic voice; a replica is harder
 *     developer texture than Ctrl+Z.
 *   C16 beats C13 (crit 2) — the wrong tab is plausible but straight;
 *     the renamed database is the more surprising cause.
 *   C19 beats C17 (crit 2) — C17 is a confession monologue; C19's
 *     horror dawns live, mid-line.
 * Play-in:
 *   C16 beats C12 (crit 2) — C12's question is sharp but small; C16's
 *     joke setup detonates the whole line.
 * Semi-finals:
 *   C04 beats C06 (crit 2) — C06 is a single gag; C04's twist is
 *     structural: each sentence removes the floor the last one stood on.
 *   C19 beats C16 (crit 3) — C16 narrates a past setup in a composed
 *     voice; C19 is the sound of the first second itself.
 * Final:
 *   C04 beats C19 (crit 2, then 4) — C19's realisation is superb voice,
 *     but the first criterion where they differ is surprise: nobody
 *     sees "the rollback plan was also in the database" coming, and
 *     C04's migration/rollback texture is deeper than one staging
 *     window. C04 still blurts — the self-interruption "okay, I see
 *     it now" is the first second, not a written punchline.
 *
 * Champion:   C04 — The rollback plan was solid. The rollback plan was also in the database. The database I just-- okay, I see it now.
 * Runner-up:  C19 — I swear I ran it in the staging window. This IS the staging window. The other window was production. Was.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The rollback plan was solid. The rollback plan was also in the database. The database I just-- okay, I see it now.";

// Gate guards for the champion line (C04): these machine-enforce the
// kit's sealed gate (UTF-8 text, 1-140 characters, not only white
// space) plus the brief's one-line form, so a future rewrite cannot
// silently push the entry over the cap or onto a second line.
// Revision (round 2, R3 L1): the first version only rejected \n and
// \r. The gate now also rejects the Unicode line separators U+2028
// and U+2029 (a "line" that breaks there is not one line) and any
// non-ASCII character: the sealed scorer counts characters while the
// tie-break counts bytes, and keeping the entry pure ASCII makes the
// two counts identical, so the entry can never lose a byte tie-break
// it thought it had won on characters.
function gate(entry: string): void {
  if (/[\n\r\u2028\u2029]/.test(entry)) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (/[^\x00-\x7F]/.test(entry)) {
    throw new Error("gate fail: entry must be pure ASCII");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  const chars = [...entry].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate fail: char count ${chars} outside 1-140`);
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
