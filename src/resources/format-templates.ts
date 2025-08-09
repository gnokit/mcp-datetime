import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { getFormatTemplates } from '../utils/datetime-utils.js';

export function registerFormatTemplatesResource(server: McpServer): void {
  server.resource(
    'format-templates',
    'datetime://format-templates',
    {
      name: 'Format Templates',
      description: 'Provides common datetime format templates and examples',
      mimeType: 'application/json'
    },
    async () => {
      try {
        const templates = getFormatTemplates();
        const now = new Date();
        
        const templateInfo = {
          templates: templates.map(template => ({
            ...template,
            currentExample: new Date().toLocaleString('en-US', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            })
          })),
          formatGuide: {
            tokens: {
              'yyyy': '4-digit year',
              'yy': '2-digit year',
              'MMMM': 'Full month name',
              'MMM': 'Short month name',
              'MM': '2-digit month',
              'M': '1-digit month',
              'dd': '2-digit day',
              'd': '1-digit day',
              'EEEE': 'Full weekday name',
              'EEE': 'Short weekday name',
              'HH': '24-hour format (00-23)',
              'H': '24-hour format (0-23)',
              'hh': '12-hour format (01-12)',
              'h': '12-hour format (1-12)',
              'mm': '2-digit minute',
              'ss': '2-digit second',
              'a': 'AM/PM',
              'xxx': 'Timezone offset (e.g., +05:30)',
              'zzzz': 'Timezone name (e.g., GMT+05:30)'
            }
          },
          examples: {
            iso: now.toISOString(),
            locale: now.toLocaleString(),
            localeDate: now.toLocaleDateString(),
            localeTime: now.toLocaleTimeString(),
            unix: Math.floor(now.getTime() / 1000),
            utc: now.toUTCString()
          }
        };

        return {
          contents: [
            {
              uri: 'datetime://format-templates',
              mimeType: 'application/json',
              text: JSON.stringify(templateInfo, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: 'datetime://format-templates',
              mimeType: 'text/plain',
              text: `Error retrieving format templates: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ]
        };
      }
    }
  );

  // Dynamic format template resource
  server.resource(
    'format-template',
    'datetime://format-template/{format}',
    {
      name: 'Dynamic Format Template',
      description: 'Get a specific datetime format template and example',
      mimeType: 'application/json'
    },
    async (uri, { format }) => {
      try {
        const templates = getFormatTemplates();
        const template = templates.find(t => t.name.toLowerCase() === format.toLowerCase());
        
        if (!template) {
          return {
            contents: [
              {
                uri: uri.href,
                mimeType: 'text/plain',
                text: `Format template "${format}" not found. Available: ${templates.map(t => t.name).join(', ')}`
              }
            ]
          };
        }

        const now = new Date();
        const formatted = now.toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });

        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'application/json',
              text: JSON.stringify({
                template,
                currentExample: formatted,
                usage: `Use format string "${template.format}" with datetime tools`
              }, null, 2)
            }
          ]
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: uri.href,
              mimeType: 'text/plain',
              text: `Error retrieving format template: ${error instanceof Error ? error.message : 'Unknown error'}`
            }
          ]
        };
      }
    }
  );
}