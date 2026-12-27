from datasets import load_dataset
from peft import LoraConfig
from trl import SFTConfig, SFTTrainer

MODEL = "Qwen/Qwen3-0.6B"  # small enough to learn on

data = load_dataset("json", data_files="train.jsonl", split="train")

trainer = SFTTrainer(
    model=MODEL,
    train_dataset=data,
    peft_config=LoraConfig(
        r=16,  # the rank
        lora_alpha=16,  # strength of the change: alpha / r
        target_modules="all-linear",  # which layers get an adapter
        task_type="CAUSAL_LM",
    ),
    args=SFTConfig(
        output_dir="shop-lora",
        learning_rate=2e-4,
        num_train_epochs=3,
        per_device_train_batch_size=2,
        logging_steps=1,
        bf16=False,  # works on any GPU, and slowly on a CPU
        report_to="none",
    ),
)
trainer.model.print_trainable_parameters()
trainer.train()
trainer.save_model("shop-lora")  # saves the adapter, not the whole model
