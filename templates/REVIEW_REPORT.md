# Review Report

**What this is:** how this project's build plans were reviewed: how long each round took, what it found, and what we'd do differently. One section per build, newest first. It's the first file to open when another project wants to know how the gates went here.

**Who keeps it:** the orchestrator. Add a row as each round ends, and write "At a Glance" when the build's gates close. Times come from `~/.agents/tools/round_times.py`. The findings themselves stay in the `PREGATE` and `REVIEW` files.

---

## v[X.X]: [what the build was]

### At a Glance

  + **Outcome:** [READY TO BUILD on which version and date, or where it stands]
  + **Size:** [the plan's words, the code's files, screens or endpoints: enough to compare with another project]
  + **Rounds:** [pre-gate N · A N · B N · C N · D N]
  + **Reviewing and fixing:** [total hours, with silent time taken out]
  + **Load-bearing findings:** [total, and where most were caught: pre-gate, A, B, C, or D]
  + **What worked:** [one or two lines another project could copy]
  + **What was waste:** [one or two lines another project should skip]

### Pre-Gate Rounds

Each round is a builder, who runs the plan and tries to break it, and a visitor, who uses the result. "Round" is the slower of the two plus the fold, since they run at once. Findings are as reported, before the fold validated them.

| Version | Started | Builder | Visitor | Fold | Round | Load-bearing | Polish | Scripts the reviewers wrote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

### The Gates

| Gate | Version | Started | Review | Fold | Fold check | Load-bearing | Polish | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

### What Changed Between Rounds

  + **[version]:** [a change to how the review ran, so a jump in the numbers can be explained]

### Found After the Gates

  + [each bug the build or the live product turned up, and which gate should have caught it]
