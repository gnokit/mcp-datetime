# MCP Datetime Server

A Model Context Protocol (MCP) server that provides comprehensive datetime functionality including current time retrieval, timezone conversion, and date arithmetic.

## Features

### Tools
- **current-time**: Get current datetime in various formats and timezones
- **timezone-converter**: Convert datetime between different timezones  
- **time-calculator**: Add or subtract time intervals from a given datetime

### Resources
- **system-info**: System timezone, locale, and datetime capabilities
- **format-templates**: Common datetime format templates and examples

## Installation

### Prerequisites
- [Bun](https://bun.sh) runtime
- Node.js 18+ (for compatibility)

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd mcp-datetime

# Install dependencies
bun install

# Make executable
chmod +x src/index.ts
```

## Usage

### Direct Execution
```bash
# Run the server
bun run src/index.ts
```

### Claude Desktop Configuration

Add to your Claude Desktop configuration file (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS or `%APPDATA%/Claude/claude_desktop_config.json` on Windows):

```json
{
  "mcpServers": {
    "datetime": {
      "command": "bun",
      "args": ["/absolute/path/to/mcp-datetime/src/index.ts"]
    }
  }
}
```

### VS Code Configuration

For VS Code with the MCP extension:

```json
{
  "mcp": {
    "servers": {
      "datetime": {
        "command": "bun",
        "args": ["/absolute/path/to/mcp-datetime/src/index.ts"]
      }
    }
  }
}
```

## Tool Usage Examples

### Current Time
```json
{
  "tool": "current-time",
  "parameters": {
    "timezone": "America/New_York",
    "format": "yyyy-MM-dd HH:mm:ss",
    "includeFormats": true
  }
}
```

### Timezone Conversion
```json
{
  "tool": "timezone-converter",
  "parameters": {
    "datetime": "2024-12-25 15:30:00",
    "fromTimezone": "America/New_York",
    "toTimezone": "Asia/Tokyo",
    "format": "yyyy-MM-dd HH:mm:ss"
  }
}
```

### Date Arithmetic
```json
{
  "tool": "time-calculator",
  "parameters": {
    "datetime": "2024-08-09 10:00:00",
    "operation": "add",
    "value": 7,
    "unit": "days",
    "format": "yyyy-MM-dd HH:mm:ss"
  }
}
```

## Available Timezones

Common supported timezones include:
- UTC
- America/New_York
- America/Chicago
- America/Denver
- America/Los_Angeles
- Europe/London
- Europe/Paris
- Europe/Berlin
- Asia/Tokyo
- Asia/Shanghai
- Asia/Kolkata
- Australia/Sydney
- Pacific/Auckland

## Format Templates

The server provides these common format templates:

| Name | Format | Example |
|------|--------|---------|
| ISO | yyyy-MM-dd'T'HH:mm:ss.SSSxxx | 2024-08-09T14:30:00.000+00:00 |
| ISO Date | yyyy-MM-dd | 2024-08-09 |
| ISO Time | HH:mm:ss | 14:30:00 |
| Locale | PPpp | Aug 9, 2024, 2:30:00 PM |
| Short | M/d/yyyy h:mm a | 8/9/2024 2:30 PM |
| Full | EEEE, MMMM d, yyyy h:mm:ss a zzzz | Saturday, August 9, 2024 2:30:00 PM GMT+00:00 |
| 24 Hour | dd/MM/yyyy HH:mm | 09/08/2024 14:30 |
| RFC2822 | EEE, dd MMM yyyy HH:mm:ss xx | Sat, 09 Aug 2024 14:30:00 +0000 |

## Development

### Scripts
```bash
# Run the server
bun run src/index.ts

# Build for production
bun build src/index.ts --outdir=dist

# Run tests (when implemented)
bun test
```

### Project Structure
```
src/
├── index.ts              # Main entry point
├── server/
│   └── datetime-server.ts # MCP server configuration
├── tools/
│   ├── current-time.ts    # Current time tool
│   ├── timezone-converter.ts # Timezone conversion tool
│   └── time-calculator.ts  # Date arithmetic tool
├── resources/
│   ├── system-info.ts     # System information resource
│   └── format-templates.ts # Format templates resource
├── utils/
│   └── datetime-utils.ts  # Shared datetime utilities
└── types/
    └── datetime.types.ts  # TypeScript type definitions
```

## Environment Variables

- `TZ`: Set the default timezone (e.g., `TZ=America/New_York`)

## Troubleshooting

### Common Issues

1. **Permission Denied**: Make sure `src/index.ts` is executable
   ```bash
   chmod +x src/index.ts
   ```

2. **Timezone Not Found**: Ensure you're using valid IANA timezone identifiers

3. **Date Format Issues**: Check the format string documentation and examples

### Debugging

Enable verbose logging by setting environment variables:
```bash
DEBUG=mcp:* bun run src/index.ts
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
