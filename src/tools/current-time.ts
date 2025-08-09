import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { formatDateTime, getSystemInfo, getCommonTimezones, getFormatTemplates } from '../utils/datetime-utils.js';
import { CurrentTimeResult } from '../types/datetime.types.js';

export function registerCurrentTimeTool(server: McpServer): void {
  server.tool(
    'current-time',
    {
      description: 'Get the current date and time in various formats and timezones',
      inputSchema: {
        type: 'object',
        properties: {
          timezone: { type: 'string', description: 'Timezone (e.g., "UTC", "America/New_York")' },
          format: { type: 'string', description: 'Custom format string' },
          includeFormats: { type: 'boolean', description: 'Include common format examples', default: true }
        }
      }
    },
    async ({ timezone, format, includeFormats }) => {
      try {
        const now = new Date();
        const systemInfo = getSystemInfo();
        const targetTimezone = timezone || systemInfo.timezone;
        
        const result: CurrentTimeResult = {
          iso: formatDateTime(now, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx", targetTimezone),
          locale: formatDateTime(now, 'PPpp', targetTimezone),
          timestamp: now.getTime(),
          timezone: targetTimezone,
          utc: formatDateTime(now, "yyyy-MM-dd'T'HH:mm:ss.SSSxxx", 'UTC')
        };

        let content = `## Current Time (${targetTimezone})
- **ISO**: ${result.iso}
- **Locale**: ${result.locale}
- **Timestamp**: ${result.timestamp}
- **UTC**: ${result.utc}
- **System Timezone**: ${systemInfo.timezone}
`;

        if (includeFormats) {
          const templates = getFormatTemplates();
          content += `
## Common Formats
${templates.map(t => `- **${t.name}**: ${formatDateTime(now, t.format, targetTimezone)}`).join('\n')}
`;
        }

        if (format) {
          const custom = formatDateTime(now, format, targetTimezone);
          content += `\n## Custom Format
- **${format}**: ${custom}`;
        }

        return {
          content: [
            {
              type: 'text',
              text: content
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error getting current time: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ],
          isError: true
        };
      }
    }
  );
}