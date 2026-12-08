#!/usr/bin/env python3
"""quote_check: confirm every quote in a ledger, brief, or doc is verbatim from its sources.

Usage:
  python3 -I ~/.agents/tools/quote_check.py DOC.md SOURCE.md [SOURCE2.md ...] [--min 12] [--blockquotes]

  --blockquotes  check only "> " blockquote lines (the ledger convention for his words)
  --min N        shortest inline "quoted span" to check (default 12 characters)

Checks two kinds of quotes in DOC:
  - blockquote lines ("> ...") and their continuation lines
  - inline double-quoted spans ("..." or “...”), unless --blockquotes is given

A quote passes when it appears in any source after whitespace, case, smart
quotes, dashes, and markdown emphasis are normalized. "[...]" or "..." marks
an omission: each piece between them must appear, in order, in one source.
Line citations inside a quote, such as "(L7)", "(L12-L14)", or "(L12 to L14)", are ignored.
Misses print with the closest real passage, so they can be fixed in place.
Inline spans also catch quotes of other documents; those misses are expected
when only his sources are passed, so read them, don't blindly "fix" them.
Exits 1 if any quote misses, 0 otherwise.
"""
import difflib
import re
import sys

OMIT = re.compile(r"\s*(?:\[\s*(?:\.\.\.|…)\s*\]|\.\.\.|…)\s*")
INLINE = r'(?:^|(?<=[\s(\[:—-]))(?:"([^"\n]{%d,}?)"|“([^”\n]{%d,}?)”)(?=[\s.,;:)\]!?—-]|$)'


def norm(s):
    s = s.replace("“", '"').replace("”", '"').replace("‘", "'").replace("’", "'")
    s = s.replace("—", "-").replace("–", "-").replace("…", "...")
    s = re.sub(r"(\*\*|__|`)", "", s)
    s = re.sub(r"^\s*>\s?", "", s, flags=re.M)
    return re.sub(r"\s+", " ", s).strip().lower()


def pieces(q):
    return [p.strip(" \"'") for p in OMIT.split(q) if len(p.strip(" \"'")) >= 4]


CITE = re.compile(r"\s*[(\[]\s*(?:L|lines?\s*)\d+(?:\s*(?:[-\u2013,]|to|and)\s*L?\d+)*\s*[)\]]\s*", re.I)


def strip_cites(q):
    """Drop line citations a ledger adds inside a quote, such as (L7) or (L12-L14)."""
    return CITE.sub(" ", q)


def found(q, src):
    q = strip_cites(q)
    pos = 0
    for p in pieces(norm(q)):
        i = src.find(p, pos)
        if i < 0:
            return False
        pos = i + len(p)
    return True


def nearest(q, src):
    q = norm(strip_cites(q))
    width = max(len(q), 8)
    best, best_r = "", 0.0
    for i in range(0, max(1, len(src) - width + 1), max(1, width // 8)):
        cand = src[i:i + width]
        r = difflib.SequenceMatcher(None, q, cand).quick_ratio()
        if r > best_r:
            best, best_r = cand, r
    return best, best_r


def quotes(doc, minlen, blockquotes_only):
    out, lines, i = [], doc.splitlines(), 0
    while i < len(lines):
        if re.match(r"^\s*>", lines[i]):
            start, buf = i + 1, []
            while i < len(lines) and re.match(r"^\s*>", lines[i]):
                buf.append(lines[i])
                i += 1
            text = " ".join(re.sub(r"^\s*>\s?", "", ln) for ln in buf)
            if len(norm(text)) >= 4:
                out.append((start, text))
            continue
        if not blockquotes_only:
            for m in re.finditer(INLINE % (minlen, minlen), lines[i]):
                out.append((i + 1, m.group(1) or m.group(2)))
        i += 1
    return out


def main():
    args, minlen, bq = sys.argv[1:], 12, False
    if "--blockquotes" in args:
        args.remove("--blockquotes")
        bq = True
    if "--min" in args:
        k = args.index("--min")
        minlen = int(args[k + 1])
        del args[k:k + 2]
    if len(args) < 2:
        print(__doc__)
        sys.exit(2)
    doc = open(args[0], encoding="utf-8").read()
    srcs = [norm(open(p, encoding="utf-8").read()) for p in args[1:]]
    qs, misses = quotes(doc, minlen, bq), 0
    for line, q in qs:
        if any(found(q, s) for s in srcs):
            continue
        misses += 1
        cand, r = max((nearest(q, s) for s in srcs), key=lambda x: x[1])
        print(f"MISS L{line}: {norm(q)[:160]}")
        print(f"   closest ({r:.2f}): {cand[:160]}\n")
    print(f"{len(qs)} quotes checked, {misses} missed")
    sys.exit(1 if misses else 0)


if __name__ == "__main__":
    main()
