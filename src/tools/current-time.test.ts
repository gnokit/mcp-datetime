import { describe, test, expect, mock } from 'bun:test';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerCurrentTimeTool } from './current-time.js';

describe('current-time tool', () => {
  test('should register tool with correct schema', () => {
    const mockServer = {
      tool: mock((name, schema, handler) => {
        expect(name).toBe('current-time');
        expect(schema.description).toBe('Get current local datetime with weekday, date, time, and timezone information');
        expect(schema.inputSchema.properties.timezone).toBeDefined();
        expect(schema.inputSchema.properties.timezone.type).toBe('string');
      })
    };

    registerCurrentTimeTool(mockServer as unknown as McpServer);
    expect(mockServer.tool).toHaveBeenCalled();
  });

  test('should return current datetime with system timezone when no timezone provided', async () => {
    const mockServer = {
      tool: mock((name, schema, handler) => {
        // Mock the handler call
        handler({}).then((result: any) => {
          expect(result.content).toBeDefined();
          expect(result.content[0].type).toBe('text');
          expect(result.content[0].text).toMatch(/^\w+, \w+ \d{1,2}, \d{4} at \d{1,2}:\d{2}:\d{2} [AP]M/);
        });
      })
    };

    registerCurrentTimeTool(mockServer as unknown as McpServer);
  });

  test('should return current datetime with specified timezone', async () => {
    const mockServer = {
      tool: mock((name, schema, handler) => {
        // Mock the handler call with timezone
        handler({ timezone: 'America/New_York' }).then((result: any) => {
          expect(result.content).toBeDefined();
          expect(result.content[0].type).toBe('text');
          expect(result.content[0].text).toMatch(/^\w+, \w+ \d{1,2}, \d{4} at \d{1,2}:\d{2}:\d{2} [AP]M/);
        });
      })
    };

    registerCurrentTimeTool(mockServer as unknown as McpServer);
  });

  test('should handle invalid timezone gracefully', async () => {
    const mockServer = {
      tool: mock((name, schema, handler) => {
        // Mock the handler call with invalid timezone
        handler({ timezone: 'Invalid/Timezone' }).then((result: any) => {
          expect(result.content).toBeDefined();
          expect(result.content[0].type).toBe('text');
          expect(result.isError).toBe(true);
        });
      })
    };

    registerCurrentTimeTool(mockServer as unknown as McpServer);
  });

  test('should include all required datetime components', async () => {
    const mockServer = {
      tool: mock((name, schema, handler) => {
        // Mock the handler call
        handler({}).then((result: any) => {
          const text = result.content[0].text;
          expect(text).toMatch(/^\w+, \w+ \d{1,2}, \d{4} at \d{1,2}:\d{2}:\d{2} [AP]M/);
          expect(text).toMatch(/Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday/);
          expect(text).toMatch(/\d{4}/); // Year
          expect(text).toMatch(/\d{1,2}:\d{2}:\d{2}/); // Time format
        });
      })
    };

    registerCurrentTimeTool(mockServer as unknown as McpServer);
  });
});