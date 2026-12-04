# Cyber Escape Challenge

## Design Document — The Black Gallery

**Working title:** The Black Gallery: Recruitment
**Project:** Cyber Escape Challenge (Nuit de l'Info 2026)
**Integration:** Main futuristic online art-gallery application
**Genre:** Cybersecurity / Investigation / Escape challenge
**Puzzle count:** 3
**Architecture:** Front-end only (static pages, no backend)
**Status:** Revised concept (v3)

---

# 1. Project Overview

The Cyber Escape Challenge is an interactive cybersecurity experience integrated directly into the main application, a futuristic online art gallery.

Players discover a hidden recruitment platform belonging to **The Black Gallery**, a clandestine organization specializing in stolen artwork.

The organization recruits through an unusual process: instead of applications or interviews, prospective members must investigate their way through a series of deliberately exposed vulnerabilities.

The Black Gallery believes that technical knowledge can be taught, but investigative ability is much harder to develop. It therefore prioritizes curiosity, resourcefulness, attention to detail, and the ability to connect seemingly unrelated information.

The player assumes the role of an aspiring member who has discovered this invitation and must complete the organization's three recruitment challenges.

The final objective is to identify the **origin IP address of the Gallery's most productive operation**, proving the applicant can read the organization's own records.

## 1.1 Objectives

- Create an engaging cybersecurity challenge made of three connected puzzles.
- Introduce different cybersecurity disciplines through practical challenges.
- Build a coherent narrative around an organization that values investigative skills.
- Integrate the experience directly into the main application and reuse its gallery interface.
- Let players submit answers and see their progress.
- Keep the project simple to build, host, and maintain (front-end only).

## 1.2 Challenge Overview

| Stage | Challenge | Discipline | Expected result |
| ----- | --------- | ---------- | --------------- |
| 1 | The First Impression | Cryptography | Recover the recruitment password |
| 2 | Nothing Is Hidden | Web Security | Find the six seals and read the Gallery's memo |
| 3 | The Stolen Collection | Digital Forensics | Identify the origin IP behind the greatest stolen value |

Estimated play time: 15 to 25 minutes in total.

---

# 2. Narrative and Worldbuilding

## 2.1 The Black Gallery

The Black Gallery is a clandestine organization specializing in the acquisition and trafficking of stolen artwork.

Its interests include paintings, sculptures, historical artifacts, and other valuable cultural objects.

The organization operates through intermediaries, private collectors, and apparently legitimate art dealers. Its members use private digital infrastructure to coordinate activities and manage their operations.

It presents itself as an exclusive circle of individuals who appreciate art, intelligence, and discretion.

## 2.2 Recruitment Philosophy

The Black Gallery considers investigative ability its most valuable recruitment criterion. Its philosophy is straightforward:

**Technical knowledge can be taught. Investigative instinct is much harder to teach.**

The organization therefore looks for individuals who demonstrate:

- Curiosity and initiative.
- Attention to seemingly insignificant details.
- Pattern recognition.
- Resourcefulness when facing unfamiliar problems.
- Analytical thinking and deduction.
- The ability to connect information from different sources.

Rather than asking applicants to describe their abilities, the organization makes them demonstrate those abilities.

## 2.3 Deliberately Vulnerable Infrastructure

The organization's recruitment infrastructure is intentionally designed with weaknesses.

These weaknesses are not accidental security failures. They are part of the screening process. The Black Gallery leaves clues in documents, webpages, and archive records, expecting prospective members to discover them independently.

The organization does not expect applicants to know every answer immediately. It expects them to know how to find answers.

## 2.4 The Recruitment Invitation

The main application's art museum website contains a button that links directly to The Black Gallery's recruitment platform.

The organization deliberately placed this button there. It considers the link a subtle invitation, confident that only sufficiently curious individuals will recognize its significance and follow it.

The button is the player's entry point into the challenge.

---

# 3. Player Journey

The player discovers the invitation embedded in the museum website and follows it to the recruitment platform. The recruitment process consists of three consecutive challenges.

Each successful stage grants access to the next. The final correct IP address completes the recruitment process.

The stages are connected:

- Stage 1 unlocks the prospective-members portal.
- Stage 2 ends with a memo from the Gallery containing the clues needed to avoid the traps in Stage 3.
- Stage 3 uses the main application's own gallery interface, filled with the Gallery's stolen pieces.

---

# 4. Challenge Design

## Challenge 1 — The First Impression

**Discipline:** Cryptography
**Objective:** Recover the password to the prospective-members portal.

### Scenario

The portal presents the player with an encrypted password and a historical document titled:

**On the Art of War and Military Supremacy**

The document discusses military history, particularly Roman military organization and Napoleon's French campaigns. At first glance it looks like an ordinary historical text, but an archivist has left margin notes pointing at the details that matter.

### Portal message

The portal shows a short notice above the password field:

> *"Our password was sealed twice, with two classical ciphers, one after the other. A seal is always broken in the reverse order it was applied. The archivist's notes in the margin of the attached document will help."*

This notice makes the structure of the puzzle clear (two ciphers, reverse order) without naming them, so players are not stuck wondering what kind of puzzle this is.

### Clues in the document

The document contains two highlighted clues, each paired with a short archivist's margin note.

**First clue: Caesar shift**

A passage about the Roman army mentions a **five-to-one numerical advantage**. The margin note reads: *"Key figure. Note it."* The number five gives the Caesar shift.

**Second clue: Vigenère keyword**

France, the French army, and Napoleon appear repeatedly throughout the text. The margin note reads: *"One word keeps coming back."* The recurring word, `FRENCH`, is the Vigenère keyword.

The archivist's closing note states that the document is a rough draft and may contain small inconsistencies. This is flavor only: the two highlighted clues are always correct.

### Encryption configuration

The original plaintext is:

`THE PEN IS MIGHTIER THAN THE SWORD`

Encryption process:

1. Apply the Vigenère cipher using the key `FRENCH` (the key advances on letters only, spaces are skipped).
2. Apply a Caesar cipher with a shift of +5.

The ciphertext displayed to the player is:

`ddn hlz so vantdaa lomx pqw ziynm`

To recover the password, the player reverses the operations:

1. Apply a Caesar shift of -5. The intermediate text is `yyi cgu nj qvioyvv gjhs klr udtih`.
2. Apply Vigenère decryption using `FRENCH`.

Players may use any public tool they find (for example CyberChef or dcode.fr); finding such tools is part of the investigation.

### Hint system (anti-frustration)

A **Hint** button is available at all times on the portal. It reveals hints one level at a time, with no penalty:

| Level | Hint |
| ----- | ---- |
| 1 | The two ciphers are the Caesar cipher and the Vigenère cipher. |
| 2 | The Caesar shift is a number from the document. The Vigenère key is a word from the document. Both are highlighted by the archivist. |
| 3 | The shift is 5 and the key is `FRENCH`. Undo the Caesar shift first, then the Vigenère. |

Level 3 never reveals the password itself, so a player always has to carry out the decryption.

### Validation

The player submits the recovered password through the portal's password field. Input is normalized before checking: surrounding whitespace is trimmed and capitalization is ignored. A correct answer grants access to the prospective-members area; a wrong answer shows a themed message.

### Intended investigative skills

- Recognizing patterns.
- Interpreting indirect clues.
- Understanding encryption mechanisms.
- Determining the correct order of operations.

---

## Challenge 2 — Nothing Is Hidden

**Discipline:** Web Security
**Objective:** Find the six access seals hidden in the page and open the vault.

### Scenario

After accessing the prospective-members portal, the player reaches a page presenting The Black Gallery as an exclusive collector network. The page shows a **vault** with **six empty seals** and a single key input field.

The organization believes that anyone worthy of joining should know that a webpage contains more than what is visibly displayed.

### Puzzle concept

Six access keys are hidden in different places of the page. Each key has the same recognizable shape (uppercase letters with digits replacing some letters, for example `C4RTH4G3`), so the player can tell a key from ordinary page content.

The player finds keys in **any order** and enters them one at a time:

- A **valid** key fills the next empty seal and updates the counter (for example "3 of 6 seals broken").
- A key that was **already entered** shows a themed message ("This seal is already broken") and does not fill another seal.
- An **invalid** key shows a themed rejection that reveals nothing.

When all six seals are broken, the vault opens and shows the Gallery's memo (see below).

### Hiding spots

All six can be found with the browser's built-in tools. No external tools, decoding, or special knowledge are needed.

| Seal | Where the key hides | Technique | Difficulty |
| ---- | ------------------- | --------- | ---------- |
| 1 | Small print in the page footer ("Access seal: `C4RTH4G3`") | Plain text, easy to overlook | Easy |
| 2 | HTML comment near the top of the page | View page source | Easy |
| 3 | A `data-access-key` attribute on an invisible element | Inspect element | Easy |
| 4 | The `aria-label` of an icon-only button | UI element label | Medium-easy |
| 5 | The `alt` or `title` of one frame icon among five similar ones (the other four have generic labels) | UI element label, compare similar items | Medium |
| 6 | Text added by CSS (`::before { content: "..." }`) on a decorative element, visible only in the Styles panel | Inspect styles | Medium |

Seals 5 and 6 are slightly harder than the others: seal 5 requires checking several lookalike elements, and seal 6 does not appear in the HTML at all, only in the styles.

### Hints

A single **Hint** button reveals general nudges, one at a time:

1. "Not everything on a page is meant to be seen."
2. "Interface elements have names too."
3. "The look of a page is defined somewhere other than its text."

### The Gallery's memo (reward screen)

Opening the vault reveals a memo that carries the clues for Stage 3:

> *"The authorities have taken some of our pieces back. We do not mourn what we no longer hold."*
>
> *"We never count the courier. Only the hand that first took the piece."*
>
> *"Our greatest operation is the one that has moved the most value."*

The memo is indirect, but every line maps to a Stage 3 trap (see below).

### Intended investigative skills

- Curiosity.
- Understanding how webpages are structured.
- Knowing to inspect information beyond the visible interface.
- Attention to detail.

---

## Challenge 3 — The Stolen Collection

**Discipline:** Digital Forensics
**Objective:** Identify the origin IP address responsible for the greatest total value of stolen art.

### Scenario

The final interface is the main application's own gallery, now showing the **Black Gallery's private collection**: about 16 stolen artworks displayed as cards. Opening a card shows its **case file**.

The player must work out which IP address originated the most valuable operation and submit it.

### Case files

Each artwork's case file contains:

- Title and artist.
- **Pre-theft valuation** (in millions).
- **Status:** `ACTIVE` or `RECOVERED (year)`.
- **Upload route:** a relay IP followed by an origin IP.
- A **"View raw metadata"** button revealing an EXIF-style dump with the same fields, for a more forensic feel.

### The rule

The player must sum, **per origin IP**, the valuation of every **active** piece, and submit the origin IP with the highest total.

### Traps

| Trap | What happens | What the player must do |
| ---- | ------------ | ----------------------- |
| **Relay IP** | One address appears in every upload route as a hop | Use the origin IP, not the relay |
| **Most items** | One origin has the most pieces, but they are cheap | Sum values, not counts |
| **Priciest single piece** | The most valuable single active piece belongs to a different origin | Sum values per IP, do not pick the single maximum |
| **Recovered pieces** | Cards stamped `RECOVERED` still carry a price and an origin IP | Ignore them: the Gallery no longer holds them |

Each trap is fair because it is covered by a line of the Stage 2 memo.

### Recovered pieces

Recovered pieces are artworks the authorities returned to their owners over the years. The Gallery no longer holds them, but its archive still lists them. They are shown with:

- A police-seal stamp across the card ("RECOVERED 2019 - returned to owner").
- A greyed-out appearance and a status field in the case file.

Everything else (price, origin IP) is shown normally. The trap is that the player must read the status, not that information is hidden.

### Dataset (all IPs fictional, from reserved documentation ranges; values in millions)

**Active pieces (13):**

| Origin IP | Items | Values | Total |
| --------- | ----: | ------ | ----: |
| 198.51.100.23 | 3 | 48, 41, 33 | **122** |
| 198.51.100.47 | 2 | 70, 12 | 82 |
| 192.0.2.88 | 6 | 8, 11, 6, 14, 9, 12 | 60 |
| 192.0.2.140 | 2 | 25, 19 | 44 |

**Recovered pieces (3):**

| Piece | Origin IP | Value | Total if wrongly counted |
| ----- | --------- | ----: | ------------------------ |
| Recovered A | 198.51.100.47 | 55 | 137 (beats the real answer) |
| Recovered B | 192.0.2.88 | 65 | 125 (beats the real answer) |
| Recovered C | 192.0.2.140 | 9 | 53 (harmless filler) |

**Relay (present in every upload route):** `203.0.113.9`

**Correct answer: `198.51.100.23`**

Each wrong approach gives a different wrong answer:

| Mistake | Wrong answer |
| ------- | ------------ |
| Picks the relay instead of the origin | 203.0.113.9 |
| Counts items instead of value | 192.0.2.88 |
| Picks the single priciest active piece | 198.51.100.47 |
| Includes recovered pieces | 198.51.100.47 or 192.0.2.88 |

The numbers are placeholders and can be finalized with real artwork titles and metadata, as long as these relationships are preserved.

### Final submission

The page contains an IP address input field. Whitespace is trimmed before comparison. A wrong answer shows a themed message; a correct answer completes the recruitment process.

### Intended investigative skills

- Reading structured records and metadata.
- Distinguishing relevant from irrelevant information.
- Aggregating values across records.
- Drawing conclusions from clues gathered in an earlier stage.

---

# 5. Ending — Welcome to the Collection

Upon submitting the correct IP address, the player receives an acceptance message that reinforces the organization's recruitment philosophy.

**ACCESS GRANTED**

Your resourcefulness has not gone unnoticed.

We have little interest in what you already know. We are interested in what you can discover.

You have demonstrated the qualities we seek.

**Welcome to the collection.**

---

# 6. Technical and Functional Requirements

## 6.1 Architecture

The challenge is **front-end only**: static pages and scripts, with no backend, database, or server-side session. It can be hosted statically alongside the main application.

## 6.2 Application Integration

The Cyber Escape Challenge must be integrated into the existing art-gallery application and must not operate as an independent application.

- The recruitment platform, puzzle pages, and progression are views within the existing application.
- Stage 3 reuses the main application's gallery components and styling.
- The museum website's recruitment button is the entry point.

## 6.3 Challenge Progression

The intended progression is linear between stages and free within Stage 2:

1. The player follows the recruitment button.
2. The player solves Challenge 1 and enters the password.
3. The player gains access to Challenge 2.
4. The player finds the six seals in any order and enters them.
5. The vault opens and shows the Gallery's memo.
6. The player gains access to Challenge 3.
7. The player examines the collection and submits the IP address.
8. The acceptance message is displayed.

Normal navigation should not let players skip stages.

## 6.4 Answer Validation

All validation runs in the browser.

- Each answer is **normalized** (trimmed, lowercased) and then compared with a stored **SHA-256 hash** computed through the browser's built-in `crypto.subtle` API, so correct answers are not readable in plain text in the source.
- Feedback is shown for incorrect answers.
- Correct answers unlock the next stage.
- **Progress is saved in `localStorage`** (current stage and seals found), so a page refresh does not reset the player.
- A **"Reset progress"** option lets players or jury members replay from the start.

## 6.5 Security Considerations

All vulnerabilities in the recruitment platform are intentional and simulated. The hidden keys are not a real security mechanism, and the artwork data and IP addresses are fictional.

Because the project is front-end only, stage gating and answer checking can be bypassed by a determined player who edits local storage or the page scripts. This is accepted: the challenge has no real stakes, hashed answers prevent casual reading of the solutions, and the simplicity of a static deployment is more valuable here. The challenge must not interact with or expose any real data from the main application.

## 6.6 Hints and Feedback

Hints are available without penalty or scoring:

- Stage 1: a three-level hint ladder.
- Stage 2: one general hint button with three nudges.
- Stage 3: no hint button, because the Stage 2 memo and the case files already point to the rule.

## 6.7 Visual Direction

Graphics are optional, but a consistent visual style improves the first impression. The style is achievable with CSS alone:

- Dark theme with gold accents, matching the clandestine "black gallery" tone.
- Dossier or terminal look for the recruitment pages.
- Typewriter effect for messages and memos.
- Glitch animation on wrong answers.
- A progress bar of "clearance levels" showing the three stages.
- Police-seal stamps on recovered artworks.

---

# 7. Puzzle Design Principles

The challenge should evaluate investigative ability rather than reward memorization.

### 7.1 Avoid Explicit Instructions

The organization does not tell applicants step by step how to solve each challenge. Clues are embedded in documents, webpages, and records. Where a puzzle could leave players stuck (Stage 1), hints are available as a safety net.

### 7.2 Reward Exploration

Players are encouraged to inspect their surroundings and investigate information that initially appears unimportant.

### 7.3 Make Every Clue Meaningful

Each clue contributes to a solution. The Stage 2 memo exists because Stage 3 needs it.

### 7.4 Maintain Fair Difficulty

The challenges must be solvable with careful investigation, built-in browser tools, and publicly available online tools. No obscure technical knowledge is required.

### 7.5 Preserve Narrative Consistency

The three challenges feel like parts of the same recruitment process, and The Black Gallery's philosophy is reflected in how each is presented.

---

# 8. Testing Plan

Before submission, ask two or three people who have not seen the design to play through the challenge, and check:

- Can they get past Stage 1 within about five minutes, with or without hints?
- Do they find all six seals in Stage 2, and does any seal take noticeably longer than the others?
- Do they understand the Stage 3 rule after reading the memo, and do the traps produce the expected wrong answers?
- Does the challenge work on desktop and mobile, with and without saved progress?
- Is the public link reachable without any authorization?

---

# 9. Summary

The Cyber Escape Challenge tells the story of an aspiring member attempting to join The Black Gallery, a clandestine art-theft organization. The organization deliberately exposes weaknesses in its recruitment infrastructure because it considers investigative ability more valuable than existing technical knowledge.

Its recruitment process evaluates three abilities:

1. **Cryptography:** Can the applicant recognize and interpret hidden clues?
2. **Web Security:** Can the applicant find information beyond what is immediately visible?
3. **Digital Forensics:** Can the applicant analyze case files, filter out irrelevant records, and identify the origin behind the greatest stolen value?

The player progresses through the stages, completing the process by identifying the origin IP of the Gallery's most productive operation.

---

# Appendix — Solutions

### Challenge 1

1. Caesar shift of -5 on `DDN HLZ SO VANTDENJ ATKJ CZL EGKAV` gives `YYI CGU NJ QVIOYZIE VOFE XUG ZBFVQ`.
2. Vigenère decryption with key `FRENCH` gives **`THE PEN IS MIGHTIER THAN THE SWORD`**.

### Challenge 2

The six keys (placeholders, to be finalized when the page is built):

| Seal | Key | Location |
| ---- | --- | -------- |
| 1 | `C4RTH4G3` | Footer small print |
| 2 | `M0N4L1S4` | HTML comment |
| 3 | `R3MBR4NDT` | `data-access-key` attribute |
| 4 | `V3RM33R` | `aria-label` of icon button |
| 5 | `C4R4V4GG10` | `alt`/`title` of one of five frame icons |
| 6 | `S4LV4D0R` | CSS `::before` content |

### Challenge 3

Sum the valuations of active pieces per origin IP: 198.51.100.23 = 122, 198.51.100.47 = 82, 192.0.2.88 = 60, 192.0.2.140 = 44. Ignore the relay `203.0.113.9` and all `RECOVERED` pieces.

The answer is **`198.51.100.23`**.
