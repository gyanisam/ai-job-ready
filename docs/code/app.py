import json
import re
import time
from datetime import date

import streamlit as st

from bot import answer

DAILY_LIMIT = 200  # strangers will press the button


@st.cache_resource
def counter():
    return {"day": None, "used": 0}  # shared by all visitors


def hide_private(text):
    text = re.sub(r"\S+@\S+", "[email]", text)
    return re.sub(r"\+?\d[\d -]{8,}\d", "[number]", text)


def log(**row):
    with open("log.jsonl", "a", encoding="utf-8") as file:
        file.write(json.dumps(row, ensure_ascii=False) + "\n")


st.title("Ask the shop")
st.caption("You are talking to an AI. It can be wrong. Do not type private details.")

messages = st.session_state.setdefault("messages", [])  # this visitor's chat
for who, text in messages:
    st.chat_message(who).write(text)

if question := st.chat_input("Your question", max_chars=300):
    st.chat_message("user").write(question)
    today = counter()
    if today["day"] != date.today():
        today.update(day=date.today(), used=0)
    today["used"] += 1

    start = time.time()
    error = ""
    if today["used"] > DAILY_LIMIT:
        text, error = "The bot is resting until tomorrow. Please call the shop.", "limit"
    else:
        try:
            text = answer(question)
        except Exception as problem:  # the visitor needs a reply, and you need the reason
            text, error = "Something broke. Please call the shop.", type(problem).__name__
    st.chat_message("assistant").write(text)
    messages += [("user", question), ("assistant", text)]
    log(
        question=hide_private(question),
        answer=text,
        refused=text.startswith("I don't know"),
        error=error,
        seconds=round(time.time() - start, 2),
    )
