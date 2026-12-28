from mcp.server import MCPServer

mcp = MCPServer("Shop")
ORDERS = {"A101": "Out for delivery", "A102": "Delivered on Monday"}


@mcp.tool()
def order_status(order_id: str) -> str:
    """Look up the delivery status of one order."""
    return ORDERS.get(order_id, "No order with that number")


if __name__ == "__main__":
    mcp.run()  # waits for an AI app to connect
