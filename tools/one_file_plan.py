#!/usr/bin/env python3
"""one_file_plan: put a build plan and every file it builds from into one file, for angle A.

Angle A has no repository, so it gets the whole build as one upload. The front-end
files stay separate in the repo (Sean reviews them by eye, and the build ports them);
this writes a generated copy of the plan with each file appended word for word, as it
stood at its pin. Never edit or commit the output: regenerate it.

Usage, from the project's repo root:
  python3 -I ~/.agents/tools/one_file_plan.py MANIFEST OUT.md

MANIFEST, one entry per line, the build plan first (# starts a comment):
  <commit> <path>
  <commit> <path> | <first heading> | <heading to stop before>
  - <path or name>: <why it is left out>      (listed in the output, so A doesn't report it missing)

It reads each file from git (never the working tree), writes OUT, then reads OUT back
and checks every part against git byte for byte. Any mismatch exits 1.
"""
import subprocess, sys

def git(commit, path):
    r = subprocess.run(["git", "show", f"{commit}:{path}"], capture_output=True)
    if r.returncode:
        sys.exit(f"not in git: {commit}:{path}")
    return r.stdout.decode("utf-8")

def section(text, first, stop, where):
    lines = text.splitlines(keepends=True)
    heads = [i for i, l in enumerate(lines) if l.strip() == first]
    ends = [i for i, l in enumerate(lines) if l.strip() == stop]
    if len(heads) != 1 or len(ends) != 1 or ends[0] <= heads[0]:
        sys.exit(f"headings must each appear once, in order: {where}: {first} / {stop}")
    return "".join(lines[heads[0]:ends[0]])

def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    parts, left_out = [], []
    for raw in open(sys.argv[1], encoding="utf-8"):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("- "):
            left_out.append(line[2:])
            continue
        spec = [s.strip() for s in line.split("|")]
        commit, path = spec[0].split(None, 1)
        body = git(commit, path)
        label = f"{path} (at {commit})"
        if len(spec) == 3:
            body = section(body, spec[1], spec[2], path)
            label += f", from \"{spec[1].lstrip('# ')}\" up to \"{spec[2].lstrip('# ')}\""
        parts.append((label, body))
    begin = lambda n, lab: f"===== BEGIN PART {n}: {lab} =====\n"
    end = lambda n: f"===== END PART {n} =====\n"
    for lab, body in parts:
        if "===== BEGIN PART" in body or "===== END PART" in body:
            sys.exit(f"marker text inside {lab}")

    def render(starts):
        out = ["# The Whole Build, in One File\n\n",
               "This is the complete build: the build plan, then every file it builds from, word for word, "
               "each as it stood at the commit the plan pins. Part 1 is the plan. Each part sits between a "
               "BEGIN and an END line. When the plan names a file by its path, find that path below.\n\n",
               "## Parts\n\n"]
        for n, (lab, body) in enumerate(parts, 1):
            count = body.count("\n") + (not body.endswith("\n"))
            out.append(f"{n}. {lab}: starts at line {starts[n-1]}, {count} lines\n")
        if left_out:
            out.append("\n## Left Out on Purpose\n\n")
            out += [f"- {l}\n" for l in left_out]
        out.append("\n")
        pos = []
        for n, (lab, body) in enumerate(parts, 1):
            pos.append("".join(out).count("\n") + 2)
            out.append(begin(n, lab) + body + ("" if body.endswith("\n") else "\n") + end(n) + "\n")
        return "".join(out), pos

    _, starts = render([0] * len(parts))
    text, again = render(starts)
    assert starts == again
    open(sys.argv[2], "w", encoding="utf-8").write(text)

    back = open(sys.argv[2], encoding="utf-8").read()
    for n, (lab, body) in enumerate(parts, 1):
        a = back.index(begin(n, lab)) + len(begin(n, lab))
        got = back[a:back.index(end(n), a)]
        if got != body and got != body + "\n":
            sys.exit(f"MISMATCH in part {n}: {lab}")
    print(f"{sys.argv[2]}: {len(parts)} parts, {len(text.encode()):,} bytes, every part matches git")

main()
