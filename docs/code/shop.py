import re

POLICIES = {
    "delivery": "Delivery takes 3 to 5 working days. Delivery is free above Rs 499.",
    "refund": "A refund is possible within 7 days of delivery if the item is unused.",
    "exchange": "A damaged item can be exchanged for free within 15 days of delivery.",
    "payment": "You can pay by UPI, card or cash on delivery.",
    "support": "Support is open 10 am to 6 pm, Monday to Saturday.",
}
COMMON = set("a an and are be by can do for have how i if in is it many my of on or the to we what when you your".split())
MIN_SCORE = 2


def words(text):
    return set(re.findall(r"[a-z0-9]+", text.lower())) - COMMON


def find_policy(question):
    """Return (name, score) for the policy sharing the most words."""
    asked = words(question)
    scores = {name: len(asked & words(text)) for name, text in POLICIES.items()}
    best = max(scores, key=scores.get)
    return best, scores[best]
