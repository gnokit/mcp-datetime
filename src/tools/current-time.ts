import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

export function registerCurrentTimeTool(server: McpServer): void {
  server.tool(
    'current-time',
    {
      description: 'Get current local datetime with weekday, date, time, and timezone information',
      inputSchema: {
        type: 'object',
        properties: {
          timezone: { type: 'string', description: 'Timezone (e.g., "UTC", "America/New_York") - defaults to system timezone' }
        }
      }
    },
    async ({ timezone }) => {
      try {
        const now = new Date();
        const systemTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const targetTimezone = timezone || systemTimezone;
        
        // Get zoned time
        const zonedTime = toZonedTime(now, targetTimezone);
        
        // Get timezone offset
        const offset = format(zonedTime, 'xxx');
        
        // Create single-line datetime output with timezone abbreviation
        const formattedDateTime = format(zonedTime, 'EEEE, MMMM d, yyyy \'at\' h:mm:ss a zzz');

        return {
          content: [
            {
              type: 'text',
              text: formattedDateTime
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