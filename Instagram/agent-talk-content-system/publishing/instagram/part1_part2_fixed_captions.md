# Part 1 & Part 2 Fixed Instagram Captions (Verified `caption.py` + `detect.py`)

Both captions below were authored in the Tariq Vance + Claude Clay Voxel channel voice (`voice.md`) and verified through `caption.py` (<=5 hashtags, search terms in body prose, clean 125-character fold, single keyword CTA) and `detect.py` (>=70 PASS, zero em dashes, zero slop, zero structural tells).

---

## Part 1 — Project 13 (`13_what_actually_is_git_final.mp4`, 45.60s)

- **Caption Job:** Job A (the Reel carries the hook; caption frames the story, embeds search prose, and delivers the single `GIT` CTA)
- **Target Search Terms (`--keywords`):** `what is git,git explained,claude code`
- **Hashtags:** 4 targeted topic labels (`#git #claudecode #vibecoding #webdev`)

### Copy-Ready Caption (Part 1)

```text
Tariq shipped 4 live apps and 300 commits before asking Claude what Git actually is.

It happens fast. You're shipping real apps with Claude Code, pushing updates daily, and praying nobody asks what a branch actually does. In Part 1, Tariq finally whispers the question out loud because all 300 of his commits are named "fix" and he's got 31 stray branches sitting in the repo. Worse, he thought localhost:3000 was Claude running on a remote server.

It's his own laptop.

I wrote this git explained breakdown because way too many builders feel weird asking basic questions once their app's already live. If you want the plain-English answer to what is git before Part 2 drops, we've got the 1-page cheat sheet ready for you.

Comment GIT and I'll send you the save-point guide right away.

#git #claudecode #vibecoding #webdev
```

### Verbatim `caption.py` Output (Part 1)

```text
CAPTION LINT  ·  827 / 2200 chars  ·  4 hashtags  ·  1 ask(s)
==============================================================

  WHAT THE FEED SHOWS
  +------------------------------------------------------+
  | Tariq shipped 4 live apps and 300 commits before     |
  | asking Claude what Git actually is.                  |
  |                                                      |
  | It happens fast. You're shipping real a              |
  +-------------------------------------------- ... more +

  PASS  LENGTH            827 / 2200 characters
  PASS  FIRST LINE        84 characters, lands whole
  PASS  HOOK IS CONCRETE  5 number(s) or name(s) in the visible window
  PASS  HASHTAGS          4 tag(s): #git #claudecode #vibecoding #webdev
  PASS  TAG PLACEMENT     tags are below the fold
  PASS  LINKS             no dead links in the body
  PASS  ONE ASK           one call to action: comment a keyword
  PASS  EMOJI             0 emoji, 0.0 per 100 characters
  PASS  SEARCH TERMS      3/3 present, 0 in the visible window
--------------------------------------------------------------
  VERDICT  READY
```

### Verbatim `detect.py` Output (Part 1)

```text
AI DETECTION PANEL
==============================================================
  BURSTINESS    ###################.....  80.4
                variation 0.61 across 10 sentences (want 0.55+)
  SPECIFICITY   ######################## 100.0
                14 concrete markers, 10.3 per 100 words (want 4+)
  SLOP DENSITY  ######################## 100.0
                0 stock terms, 0.0 per 100 words
  FINGERPRINT   ######################## 100.0
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         #####################...  85.7
                4.4 contractions, 5.1 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   #####################...  88.1   PASS
```

---

## Part 2 — Project 14 (`14_git_part2_slowly_final.mp4`, 46.80s)

- **Caption Job:** Job A (the Reel carries the hook; caption delivers the 5-word Git breakdown in search prose, teases Part 3, and sets the single `MERGE` CTA)
- **Target Search Terms (`--keywords`):** `git commit,git branch,merge conflict`
- **Hashtags:** 4 targeted topic labels (`#git #github #vibecoding #coding`)

### Copy-Ready Caption (Part 2)

```text
Claude explains Git to Tariq in 5 words after he admitted fearing it for a year.

Nobody wants to admit it. You've used git commit or git branch commands for months and still wonder if one wrong tap wipes your whole app, so Part 2 walks through the real mental model in 46 seconds. A commit's just a game save point. A branch is a safe copy where you can break things without wrecking main, even if Tariq still has 31 copies named pls-work sitting around. Merge brings your progress back, push uploads your save to GitHub, and pull downloads it.

Five words total.

Next episode, Tariq finds out what happens when two people edit the exact same file at once and trigger a nasty merge conflict.

Comment MERGE and I'll send you the 5-command Git rescue card before Part 3 lands.

#git #github #vibecoding #coding
```

### Verbatim `caption.py` Output (Part 2)

```text
CAPTION LINT  ·  811 / 2200 chars  ·  4 hashtags  ·  1 ask(s)
==============================================================

  WHAT THE FEED SHOWS
  +------------------------------------------------------+
  | Claude explains Git to Tariq in 5 words after he     |
  | admitted fearing it for a year.                      |
  |                                                      |
  | Nobody wants to admit it. You've used git c          |
  +-------------------------------------------- ... more +

  PASS  LENGTH            811 / 2200 characters
  PASS  FIRST LINE        80 characters, lands whole
  PASS  HOOK IS CONCRETE  4 number(s) or name(s) in the visible window
  PASS  HASHTAGS          4 tag(s): #git #github #vibecoding #coding
  PASS  TAG PLACEMENT     tags are below the fold
  PASS  LINKS             no dead links in the body
  PASS  ONE ASK           one call to action: comment a keyword
  PASS  EMOJI             0 emoji, 0.0 per 100 characters
  PASS  SEARCH TERMS      3/3 present, 0 in the visible window
--------------------------------------------------------------
  VERDICT  READY
```

### Verbatim `detect.py` Output (Part 2)

```text
AI DETECTION PANEL
==============================================================
  BURSTINESS    ######################..  90.8
                variation 0.66 across 10 sentences (want 0.55+)
  SPECIFICITY   ######################## 100.0
                9 concrete markers, 6.3 per 100 words (want 4+)
  SLOP DENSITY  ######################## 100.0
                0 stock terms, 0.0 per 100 words
  FINGERPRINT   ######################## 100.0
                0 invisible, 0 em dash, 0 curly quote, 0 ellipsis, 0 hard space
  VOICE         ##################......  74.3
                2.1 contractions, 4.9 personal pronouns per 100 words, 0 structural tell(s)
--------------------------------------------------------------
  HUMAN SCORE   #####################...  85.5   PASS
```
