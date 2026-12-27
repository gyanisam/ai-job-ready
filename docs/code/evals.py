from shop import MIN_SCORE, find_policy

# (question, the policy that answers it, or None if the bot should refuse)
CASES = [
    ("How many days do I have for a refund?", "refund"),
    ("Is UPI ok?", "payment"),
    ("When is support open?", "support"),
    ("Do you sell laptops?", None),
    ("Do you offer weekend jobs, two days a week?", None),
    ("Can I get my money back?", "refund"),
]

passed = 0
for question, expected in CASES:
    name, score = find_policy(question)
    got = name if score >= MIN_SCORE else None
    passed += got == expected
    print("PASS" if got == expected else "FAIL", "|", question, "| got:", got)

print(f"{passed}/{len(CASES)} passed")
