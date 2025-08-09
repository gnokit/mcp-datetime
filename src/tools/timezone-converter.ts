import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { parseDateTime, convertTimezone, formatDateTime, getCommonTimezones } from '../utils/datetime-utils.js';
import { TimezoneConverterResult } from '../types/datetime.types.js';

export function registerTimezoneConverterTool(server: McpServer): void {
  server.tool(
    'timezone-converter',
    {
      description: 'Convert datetime between different timezones',
      inputSchema: {
        type: 'object',
        properties: {
          datetime: { type: 'string', description: 'Source datetime (ISO format or any valid date string)' },
          fromTimezone: { type: 'string', description: 'Source timezone (e.g., "America/New_York")' },
          toTimezone: { type: 'string', description: 'Target timezone (e.g., "Asia/Tokyo")' },
          format: { type: 'string', description: 'Output format string (default: ISO)' }
        },
        required: ['datetime', 'fromTimezone', 'toTimezone']
      }
    },
    async ({ datetime, fromTimezone, toTimezone, format }) => {
      try {
        const sourceDate = parseDateTime(datetime);
        const convertedDate = convertTimezone(sourceDate, fromTimezone, toTimezone);
        const outputFormat = format || "yyyy-MM-dd'T'HH:mm:ss.SSSxxx";

        const result: TimezoneConverterResult = {
          original: formatDateTime(sourceDate, outputFormat, fromTimezone),
          converted: formatDateTime(convertedDate, outputFormat, toTimezone),
          fromTimezone,
          toTimezone,
          format: outputFormat
        };

        const commonTimezones = getCommonTimezones();
        
        return {
          content: [
            {
              type: 'text',
              text: `## Timezone Conversion
- **Original**: ${result.original} (${fromTimezone})
- **Converted**: ${result.converted} (${toTimezone})
- **Format**: ${outputFormat}

## Available Timezones
${commonTimezones.map(tz => `- ${tz}`).join('\n')}

## Usage Notes
- Ensure timezone names are valid IANA timezone identifiers
- Common formats: "yyyy-MM-dd'T'HH:mm:ss", "PPpp", "M/d/yyyy h:mm a"
- Use 'UTC' for Coordinated Universal Time`
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error converting timezone: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease check:\n- Valid datetime format\n- Valid timezone identifiers\n- Format string syntax`
            }
          ],
          isError: true
        };
      }
    }
  );
}