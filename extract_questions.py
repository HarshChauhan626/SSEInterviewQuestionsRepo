#!/usr/bin/env python3
"""
extract_questions.py
Parses all non-DSA markdown files and extracts Q&As into structured JSON files
in the questions-data/ directory.

Strategy:
  Split each file on '---' horizontal rule separators. Each chunk between two
  '---' lines is ONE Q&A entry. The first heading in the chunk is the question
  title; everything after that heading is the answer. Chunks with no valid
  question heading (TOC, section labels, part markers, etc.) are skipped.
"""

import re
import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DIR = os.path.join(BASE_DIR, "docs")
OUT_DIR = os.path.join(BASE_DIR, "questions-data")
os.makedirs(OUT_DIR, exist_ok=True)

# ──────────────────────────────────────────────
# File definitions: (filename, topic_label, description, icon, accent)
# ──────────────────────────────────────────────
FILES = [
    ("agenticai.md",                       "Agentic AI",              "Autonomous agents, multi-agent systems, tool calling & LLM orchestration",  "🤖", "#a78bfa"),
    ("architecturalpatterns.md",           "Architecture Patterns",    "Clean, Hexagonal, Repository, CQRS, Event Sourcing and more",               "🏗️", "#6c8cff"),
    ("databases.md",                       "Databases",                "PostgreSQL, MySQL, indexing, transactions, sharding, and DB internals",      "🗄️", "#22d3a6"),
    ("distributedsystems.md",              "Distributed Systems",      "Consistency, CAP theorem, consensus, replication, and distributed design",   "🌐", "#f97316"),
    ("dotnet.md",                          ".NET / C#",               "C# fundamentals, ASP.NET, async/await, LINQ, and .NET internals",            "🔷", "#60a5fa"),
    ("golang.md",                          "Golang",                   "Go language fundamentals, goroutines, channels, interfaces, and idioms",     "🐹", "#34d399"),
    ("golangcodequestions.md",             "Go Code Questions",        "Hands-on Go coding challenges and code-reading questions",                   "💻", "#10b981"),
    ("kafka.md",                           "Kafka",                    "Kafka fundamentals, partitions, consumers, producers, and delivery guarantees","📨", "#f59e0b"),
    ("kubernetes.md",                      "Kubernetes",               "Pods, deployments, services, networking, storage, and K8s internals",        "☸️", "#38bdf8"),
    ("networkingessentials.md",            "Networking",               "TCP/IP, HTTP, DNS, TLS, CDN, load balancing, and network protocols",         "🔌", "#fb7185"),
    ("nodejs.md",                          "Node.js",                  "Event loop, V8, streams, modules, async patterns, and Node internals",       "🟢", "#84cc16"),
    ("observabilityqna.md",                "Observability",            "Logging, metrics, tracing, OpenTelemetry, alerting, and incident response",  "📊", "#c084fc"),
    ("postgresql.md",                      "PostgreSQL",               "PostgreSQL internals, indexing, MVCC, query planning, and performance",      "🐘", "#60a5fa"),
    ("react.md",                           "React / Next.js",          "React hooks, state management, rendering, Next.js, and Redux",               "⚛️", "#38bdf8"),
    ("securityrelatedtopics.md",           "Security",                 "Auth, OAuth2, JWT, RBAC, API security, secrets management, and more",        "🔐", "#f87171"),
    ("systemdesigneventdrivenetc.md",      "System Design: Events",    "Event-driven systems, microservices, messaging patterns, and reliability",   "⚡", "#fbbf24"),
    ("systemdesigninterviewdesigncheatsheet.md", "System Design: Cheatsheet", "System design interview frameworks, patterns, and cheatsheet reference","📋", "#f97316"),
    ("systemdesignterminology.md",         "System Design: Terms",     "Core system design vocabulary and terminology explained in depth",            "📖", "#e879f9"),
    ("websocket.md",                       "WebSockets",               "WebSocket protocol, scaling, security, reliability, and system design",      "🔄", "#67e8f9"),
    ("a2arag.md",                          "A2A & RAG",                "Agent-to-Agent communication and Retrieval Augmented Generation patterns",   "🔗", "#a78bfa"),
]

# Output names that differ from the source file name.
OUT_NAMES = {"observabilityqna.md": "observability.json"}

# These notes are organised by heading, not by '---'. Splitting them on '---'
# merged whole sections into one "question" and dropped the rest, so each
# heading at the given level becomes its own entry instead.
HEADING_MODE = {
    "react.md": "h3",
    "networkingessentials.md": "h3",
    "websocket.md": "h3",
    "golangcodequestions.md": "gocode",
    "securityrelatedtopics.md": "security",
}

# Patterns that mark a heading as a structural section label — NOT a question.
# These chunks get skipped entirely.
SKIP_HEADING_PATTERNS = [
    r'^(Table of Contents|TOC)\b',
    r'^(PART|Part)\s+\d+',
    r'^(Chapter|Section|Appendix)\b',
    r'^(Bonus|Advanced|Summary|Overview|Introduction|Conclusion|Preface|Foreword)\b',
    r'^(Basics|Practical|Internals|Fundamentals|Questions|Production Questions)\s*$',
]

def is_skip_heading(text):
    """Return True if this heading text is a structural label, not a Q&A title."""
    text = text.strip()
    if not text:
        return True
    for pat in SKIP_HEADING_PATTERNS:
        if re.match(pat, text, re.IGNORECASE):
            return True
    # Single-word headings (e.g. "Fundamentals", "Rebalancing") are section titles
    if re.match(r'^\w+\s*$', text):
        return True
    # Two-word headings with no ? or number tend to be section labels too
    # e.g. "A2A Basics", "Consumer Internals", "Producer Internals"
    if re.match(r'^\w[\w\s]{0,25}$', text) and not text.endswith('?') and not re.search(r'\d', text):
        words = text.split()
        if len(words) <= 3:
            return True
    return False


def clean_heading_text(heading_line):
    """Strip markdown heading hashes and leading Q/number prefixes from a heading line."""
    # Remove heading hashes (e.g. "## ", "### ")
    text = re.sub(r'^#{1,6}\s+', '', heading_line).strip()
    # Remove leading numbering: "Q13.", "1.", "1.2.", "1.2 ", "Q13. " etc.
    text = re.sub(r'^Q?\d+(\.\d+)*[\.\):\s]+\s*', '', text).strip()
    # Clean stray bold/italic asterisks from heading text
    text = re.sub(r'\*{1,3}([^*]*)\*{1,3}', r'\1', text).strip()
    return text


def clean_answer(text):
    """Strip leading/trailing whitespace and collapse excessive blank lines."""
    lines = text.split("\n")
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    out = []
    blank_count = 0
    for line in lines:
        if line.strip() == "":
            blank_count += 1
            if blank_count <= 2:
                out.append(line)
        else:
            blank_count = 0
            out.append(line)
    return "\n".join(out)


def split_on_separator(content):
    """Split markdown content on '---' horizontal rule lines.
    Returns list of text chunks between separators."""
    content = content.replace("\r\n", "\n").replace("\r", "\n")
    sep_re = re.compile(r'^\s*-{3,}\s*$', re.MULTILINE)
    return sep_re.split(content)


HEADING_RE = re.compile(r'^(#{2,6})\s+(.+)$')


def first_heading_in_chunk(chunk):
    """Return (level_str, raw_heading_line, heading_text) for the first
    non-h1 heading found in chunk, skipping lines inside code fences."""
    in_code = False
    for line in chunk.split("\n"):
        stripped = line.strip()
        if stripped.startswith("```") or stripped.startswith("~~~"):
            in_code = not in_code
            continue
        if in_code:
            continue
        m = HEADING_RE.match(line)
        if m:
            level = m.group(1)   # e.g. '##', '###'
            text = m.group(2).strip()
            return (level, line, text)
    return None


def body_after_first_heading(chunk):
    """Return all text in chunk that comes after the first heading line."""
    in_code = False
    found = False
    body_lines = []
    for line in chunk.split("\n"):
        if not found:
            stripped = line.strip()
            if stripped.startswith("```") or stripped.startswith("~~~"):
                in_code = not in_code
            if not in_code and HEADING_RE.match(line):
                found = True
                continue  # skip the heading itself
        else:
            body_lines.append(line)
    return "\n".join(body_lines)


def extract_questions_from_md(filepath):
    """Parse a markdown file and extract Q&A pairs using --- separators."""
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    chunks = split_on_separator(content)
    questions = []

    for chunk in chunks:
        chunk_stripped = chunk.strip()
        if not chunk_stripped:
            continue

        result = first_heading_in_chunk(chunk_stripped)
        if result is None:
            continue

        level, heading_line, raw_text = result

        # Skip structural section headings
        if is_skip_heading(raw_text):
            continue

        question_text = clean_heading_text(heading_line)
        if not question_text:
            continue

        answer_raw = body_after_first_heading(chunk_stripped)
        answer = clean_answer(answer_raw)

        # Skip chunks with no real answer content
        if not answer or answer.strip() in ("---", ""):
            continue
        if re.match(r'^[-=\s]+$', answer.strip()):
            continue

        question_text, answer = promote_numbered_subheading(question_text, answer)

        questions.append({
            "id": len(questions) + 1,
            "question": tidy_title(question_text),
            "answer": answer,
            "images": []
        })

    return questions


ACRONYMS = {"API", "CAP", "CDN", "ID", "IDS", "ML", "SAAS", "SQL", "NOSQL", "SLA", "SLO", "QPS", "URL", "AWS", "UI", "CQRS", "CI", "CD", "VS"}


def tidy_title(text):
    """Turn shouted titles ('LOAD BALANCING & TRAFFIC') into sentence case."""
    text = re.sub(r'^Q\d+[:.]\s*', '', text).strip()
    letters = [c for c in text if c.isalpha()]
    if len(letters) < 8 or sum(c.isupper() for c in letters) / len(letters) < 0.7:
        return text
    fixed = {"VS": "vs", "SAAS": "SaaS", "IDS": "IDs", "NOSQL": "NoSQL"}
    words = []
    for w in re.split(r'(\W+)', text):
        words.append(fixed.get(w, w) if w in ACRONYMS else w.lower())
    out = "".join(words)
    return out[:1].upper() + out[1:]


def promote_numbered_subheading(title, answer):
    """When a section label swallowed its first numbered question
    ('Messaging Systems' + '### 5.1 Kafka internals?'), use the question."""
    subs = [l for l in outline(answer) if l[0] <= 4]
    if len(subs) == 1:
        m = re.match(r'^#{2,4}\s+(?:Q?\d+(?:\.\d+)*[.:)]?)\s+(.+)$', answer.lstrip().split("\n")[0])
        if m:
            return m.group(1).strip(), clean_answer("\n".join(answer.lstrip().split("\n")[1:]))
    return title, answer


def outline(text):
    """[(level, heading text, line number)] for headings outside code fences."""
    found, in_code = [], False
    for n, line in enumerate(text.split("\n")):
        if line.strip().startswith(("```", "~~~")):
            in_code = not in_code
        elif not in_code:
            m = re.match(r'^(#{1,6})\s+(.+)$', line)
            if m:
                found.append((len(m.group(1)), m.group(2).strip(), n))
    return found


def sections(text, level):
    """[(parent heading, heading, body)] for every heading of `level`."""
    lines, heads, parent, out = text.split("\n"), outline(text), "", []
    for i, (lv, title, n) in enumerate(heads):
        if lv < level:
            parent = title
        if lv != level:
            continue
        end = next((h[2] for h in heads[i + 1:] if h[0] <= level), len(lines))
        out.append((parent, title, "\n".join(lines[n + 1:end])))
    return out


def strip_rules(body):
    return clean_answer(re.sub(r'(?m)^\s*-{3,}\s*$', '', body))


def extract_by_heading(filepath, mode):
    with open(filepath, "r", encoding="utf-8") as f:
        text = f.read().replace("\r\n", "\n")
    items = []

    def add(title, body):
        title = tidy_title(clean_heading_text("## " + title))
        body = strip_rules(body)
        if title and len(body) >= 25 and not re.match(r'(?i)(table of contents|closing note)', title):
            items.append((title, body))

    if mode == "h3":
        with_h3 = {p for p, _, _ in sections(text, 3)}
        h3 = {}
        for parent, title, body in sections(text, 3):
            h3.setdefault(parent, []).append((title, body))
        for _, title, body in sections(text, 2):
            if title in with_h3:
                for t, b in h3.pop(title, []):
                    add(t, b)
            else:
                add(title, body)
    elif mode == "gocode":
        for _, title, body in sections(text, 2):
            if not title.startswith("Interview Questions"):
                add(title, body)
        for _, title, body in sections(text, 3):
            if re.match(r'Q\d+', title):
                add(title, body)
    elif mode == "security":
        for _, title, body in sections(text, 1):
            if re.search(r'(?i)table of contents|interview questions|security questions|revision|preparation', title):
                continue
            # Drop the nested Q&A here: each one becomes its own entry below.
            head = re.split(r'(?mi)^## .*(?:interview question|most asked).*$', body)[0]
            add(title, head)
            for _, sub, answer in sections(body, 3):
                if sub.endswith("?"):
                    add(sub, answer)
    seen, questions = set(), []
    for title, body in items:
        if title.lower() in seen:
            continue
        seen.add(title.lower())
        questions.append({"id": len(questions) + 1, "question": title, "answer": body, "images": []})
    return questions


def build_json_for_file(md_filename, topic, description, icon, accent):
    filepath = os.path.join(DOCS_DIR, md_filename)
    if not os.path.exists(filepath):
        print(f"  WARNING: File not found: {md_filename}")
        return None

    print(f"  Parsing {md_filename}...")
    mode = HEADING_MODE.get(md_filename)
    questions = extract_by_heading(filepath, mode) if mode else extract_questions_from_md(filepath)
    print(f"    -> {len(questions)} questions extracted")

    return {
        "topic": topic,
        "description": description,
        "icon": icon,
        "accent": accent,
        "source": md_filename,
        "questions": questions
    }


def main():
    print("Extracting Q&As from non-DSA markdown files...\n")
    index = []

    for entry in FILES:
        md_filename, topic, description, icon, accent = entry
        data = build_json_for_file(md_filename, topic, description, icon, accent)
        if data is None:
            continue

        out_name = OUT_NAMES.get(md_filename, md_filename.replace(".md", ".json"))
        out_path = os.path.join(OUT_DIR, out_name)

        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        index.append({
            "file": f"questions-data/{out_name}",
            "topic": topic,
            "description": description,
            "icon": icon,
            "accent": accent,
            "count": len(data["questions"])
        })
        print(f"    Written to questions-data/{out_name}")

    index_path = os.path.join(OUT_DIR, "index.json")
    with open(index_path, "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, indent=2)

    print(f"\nDone! {len(index)} topic files + index.json written to questions-data/")
    total = sum(item["count"] for item in index)
    print(f"Total questions extracted: {total}")


if __name__ == "__main__":
    main()


