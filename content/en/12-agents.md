title: Tools and agents
lead: A chatbot talks. An agent can also do things, such as look up an order. That is why agents are useful, and also why they need a leash.

@shift AI tells me what to do, and I click the buttons. | AI does the safe steps itself, and stops for me where a mistake would hurt.

## Tools

A model cannot open your database. You can describe a **tool**, which is a function in your code. The model then replies with a request such as "run order_status with A101".

Your code decides whether to run it. The model only asks. Remember that sentence, because interviewers like it.

## From one tool to an agent

An **agent** is a model using tools in a loop:

1. The model reads the goal and asks for a tool.
2. Your code runs the tool and sends back the result.
3. The model asks for another tool, or gives the final answer.

@code agent.py

Notice `range(3)`. Without a limit, a confused agent can go round in circles with your money.

## MCP in one minute

**MCP**, the Model Context Protocol, is a shared standard for connecting AI apps to tools and data. Write a connector once, and different apps that support MCP can use it. An index of 1,590 agent roles in December 2026 found it in 23% of them, so know what it is for.

This is a whole MCP server:

@code mcp_server.py

Install it with `pip install "mcp>=2"`. Older tutorials use the name `FastMCP`, which version 2 renamed. You do not chat with this file. An app that supports MCP starts it, and then sees `order_status` as one of its tools. Add only servers that you trust, because they run with your access.

## Do I need LangChain?

Not to start. Frameworks such as LangChain and LangGraph save time when a project has many steps, but they also hide what is happening. Build the loop above by hand once. Then learn the framework that your job ads mention, and you will know what it does for you.

## When not to build an agent

- **The steps never change.** Write normal code. It is cheaper, faster and easier to test.
- **A mistake cannot be undone.** Ask a person to approve payments, deletions and messages to customers.
- **You cannot say what success looks like.** Then you cannot test it either.

Agent is not a higher rank than script. Many good "AI agents" are three `if` statements and one model call.

@try
Add a second tool to `agent.py` that returns the shop's opening hours. Then ask a question that needs both tools. Print every tool call, so that you can see what the model asked for.
@end

## Source

- [Agentic AI Jobs Index, 21 December 2026](https://www.getreadyforagents.com/jobs/skills/)

? Who actually runs a tool such as `order_status`?
- The model, inside its brain | There is no brain, and it has not got your database password.
* Your code, after the model asks for it | Correct. That gap is where you put your checks.
- The customer | They are already doing enough by waiting.

? An agent may issue refunds. What do you add?
- A cheerful emoji | The finance team will be soothed.
- More temperature, for creativity | Creative refunds. Bold choice.
* A limit, a log and human approval for large amounts | Correct. The more it can break, the shorter the leash.

? The task has three fixed steps, every time. What do you build?
* A normal script, with a model call only where it is needed | Correct. Boring is a feature.
- Five agents that hold meetings with each other | You have invented the office. Again.
- An agent, because it sounds better on LinkedIn | It does. So does "I cut the cost by 90%".
