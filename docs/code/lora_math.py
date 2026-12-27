import numpy as np

rng = np.random.default_rng(0)
SIZE = 64

W = rng.normal(size=(SIZE, SIZE))  # the trained model's weights: frozen
# The new behaviour we want is W plus a change that really has rank 2.
change = rng.normal(size=(SIZE, 2)) @ rng.normal(size=(2, SIZE)) / 8
x = rng.normal(size=(500, SIZE))  # example inputs
wanted = x @ (W + change).T  # example outputs


def train(rank, steps=1500, rate=0.05):
    A = rng.normal(size=(rank, SIZE)) / 8  # starts small and random
    B = np.zeros((SIZE, rank))  # starts at zero, so nothing changes at first
    for _ in range(steps):
        error = x @ (W + B @ A).T - wanted
        slope = error.T @ x / len(x)
        A, B = A - rate * B.T @ slope, B - rate * slope @ A.T  # W is never touched
    error = x @ (W + B @ A).T - wanted
    return A.size + B.size, (error**2).mean()


print(f"Full training would change {W.size} numbers")
print(f"Error before training: {((x @ W.T - wanted) ** 2).mean():.3f}")
for rank in (1, 2, 4):
    numbers, error = train(rank)
    print(f"Rank {rank}: {numbers} numbers trained, error {error:.3f}")
