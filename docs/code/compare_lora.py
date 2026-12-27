import json

from peft import AutoPeftModelForCausalLM
from transformers import AutoTokenizer

model = AutoPeftModelForCausalLM.from_pretrained("shop-lora")
tokenizer = AutoTokenizer.from_pretrained("shop-lora")

with open("train.jsonl") as file:
    system = json.loads(file.readline())["prompt"][0]


def reply(question):
    inputs = tokenizer.apply_chat_template(
        [system, {"role": "user", "content": question}],
        add_generation_prompt=True,
        enable_thinking=False,
        return_dict=True,
        return_tensors="pt",
    ).to(model.device)
    output = model.generate(**inputs, max_new_tokens=80, do_sample=False)
    new_tokens = output[0][inputs["input_ids"].shape[1]:]
    return tokenizer.decode(new_tokens, skip_special_tokens=True)


question = "My lamp stopped working after two days."  # not in the training data
with model.disable_adapter():
    print("BEFORE:", reply(question))
print("AFTER:", reply(question))
