"""Turn a business problem into a use case. Change the numbers in PROBLEMS to yours."""
from dataclasses import dataclass

# What is failing decides the technique. The cheapest fix that can work comes first.
FIXES = {
    "rule": ("Plain code", "A fixed rule needs exact code, not a model that guesses."),
    "facts": ("Retrieval (RAG)", "The answers lack your facts, so look them up each time."),
    "behaviour": ("A better prompt with examples", "The facts are right. Show the style you want."),
    "cost": ("Less text and a smaller model", "Quality is fine, so make each call cheaper."),
    "steps": ("A script, or an agent with limits", "The work crosses several systems."),
}


@dataclass
class Problem:
    task: str
    failing: str  # rule, facts, behaviour, cost, steps, or "not sure"
    times: int  # per month
    minutes: float  # of a person's time, for each task today
    hourly: float  # cost of one hour of that person
    ai_share: float  # the part the new way will handle, 0 to 1
    check: float  # minutes to check each result
    build: float  # one-time cost
    run: float = 0  # new cost per month
    bill: float = 0  # what you already pay per month, such as an API bill
    can_undo: bool = True  # is a mistake cheap and easy to undo?
    simple_fix_failed: bool = False  # did a good prompt or small model fail your test?


def technique(p):
    if p.failing not in FIXES:
        return "Nothing yet", "Watch the work for an hour and name what fails."
    if p.failing in ("behaviour", "cost") and p.simple_fix_failed:
        return "LoRA on a small model", "The simple fix failed your test, and examples can show the behaviour."
    return FIXES[p.failing]


def monthly_cost(p, share):
    minutes = share * p.check + (1 - share) * p.minutes
    return p.times * minutes / 60 * p.hourly + (1 - share) * p.bill + p.run


def derive(p):
    fix, why = technique(p)
    print(f"\n{p.task}\n  Failing: {p.failing}\n  Use: {fix}. {why}")
    if p.failing not in FIXES:
        return
    today = monthly_cost(p, 0) - p.run
    gain = today - monthly_cost(p, p.ai_share)
    half = today - monthly_cost(p, p.ai_share / 2)
    checker = "check a sample every week" if p.can_undo else "a person approves each one"
    print(f"  Checking: {checker}")
    print(f"  Cost today: {today:,.0f} a month. Gain: {gain:,.0f} a month")
    if gain <= 0:
        print("  Decision: do not build it. It costs more than it saves.")
        return
    print(f"  Pays back in {p.build / gain:.1f} months")
    if half <= 0:
        print("  Decision: risky. If AI handles half of what you hope, it loses money.")
    else:
        print(f"  Decision: try it for a month. Stop if the gain is below {half:,.0f}.")


PROBLEMS = [
    Problem("Clinic: the same phone questions", "facts", times=1500, minutes=4, hourly=200,
            ai_share=0.5, check=0.2, build=40000, run=2000),
    Problem("Seller: 3,000 product descriptions in one style", "behaviour", times=3000, minutes=5, hourly=250,
            ai_share=0.9, check=1, build=70000, run=4000, simple_fix_failed=True),
    Problem("Support: sorting 500,000 messages with a large model", "cost", times=500000, minutes=0, hourly=0,
            ai_share=0.9, check=0, build=200000, run=40000, bill=150000, simple_fix_failed=True),
    Problem("Accounts: tax on each invoice", "rule", times=800, minutes=3, hourly=300,
            ai_share=0.95, check=0.1, build=15000),
    Problem("Law office: contract summaries", "facts", times=120, minutes=30, hourly=600,
            ai_share=1, check=35, build=50000, run=3000, can_undo=False),
    Problem("Owner: we just want AI", "not sure", times=0, minutes=0, hourly=0,
            ai_share=0, check=0, build=0),
]

for problem in PROBLEMS:
    derive(problem)
