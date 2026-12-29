import json
import sys

path = sys.argv[1] if len(sys.argv) > 1 else "log.jsonl"
with open(path, encoding="utf-8") as file:
    rows = [json.loads(line) for line in file]
if not rows:
    sys.exit("Nothing in the log yet.")

waits = sorted(row["seconds"] for row in rows)
share = lambda key: f"{sum(bool(row[key]) for row in rows) / len(rows):.0%}"

print("Questions:   ", len(rows))
print("Refused:     ", share("refused"))
print("Errors:      ", share("error"))
print("Slowest 5%:  ", f"{waits[int(len(waits) * 0.95)]} seconds or more")
print("\nRead these. Each one may be your next test case:")
for row in [row for row in rows if row["refused"] or row["error"]][-10:]:
    print("-", row["question"], f"({row['error'] or 'refused'})")
