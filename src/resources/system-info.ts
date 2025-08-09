import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getSystemInfo, getCommonTimezones } from '../utils/datetime-utils.js';

export function registerSystemInfoResource(server: McpServer): void {
  server.resource(
    'system-info',
    'datetime://system-info',
    {
      name: 'System Information',
      description: 'Provides system timezone, locale, and datetime capabilities',
      mimeType: 'application/json'
    },
    async () => {
      try {
        const systemInfo = getSystemInfo();
        const commonTimezones = getCommonTimezones();
        
        const info = {
          system: systemInfo,
          capabilities: {
            timezones: commonTimezones,
            supportedFormats: [
              'ISO8601',
              'RFC2822',
              'Unix Timestamp',
              'Locale String',
              'Custom Format'
            ],
            operations: [
              'Current Time',
              'Timezone Conversion',
              'Date Arithmetic',
              'Formatting'
            ]
          },
          environment: {
            nodeVersion: process.version,
            platform: process.platform,
            arch: process.arch,
            envTimezone: process.env.TZ || 'Not set'
          }
        };

        return {
          contents: [
            {
              uri: 'datetime://system-info',
              mimeType: 'application/json',
              text: JSON.stringify(info, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: 'datetime://system-info',
              mimeType: 'text/plain',
              text: `Error retrieving system information: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ]
        };
      }
    }
  );
}