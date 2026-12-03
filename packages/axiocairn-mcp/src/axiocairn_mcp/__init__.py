"""Connection information for the Axiocairn MCP server."""
__version__ = "0.0.1"

URL = "https://mcp.axiocairn.com/mcp"
GUIDE = "https://axiocairn.com/connect"


def main() -> None:
    print("Axiocairn MCP server (hosted, anonymous tools/list and 3 keyless tools)")
    print("Endpoint: " + URL)
    print("Connection guide: " + GUIDE)
    print("This package contains no server code; it only prints connection details.")
