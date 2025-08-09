import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { parseDateTime, calculateTime, formatDateTime } from '../utils/datetime-utils.js';
import { TimeCalculatorResult } from '../types/datetime.types.js';

export function registerTimeCalculatorTool(server: McpServer): void {
  server.tool(
    'time-calculator',
    {
      description: 'Add or subtract time intervals from a given datetime',
      inputSchema: {
        type: 'object',
        properties: {
          datetime: { type: 'string', description: 'Base datetime (ISO format or any valid date string)' },
          operation: { type: 'string', enum: ['add', 'subtract'], description: 'Operation to perform' },
          value: { type: 'number', description: 'Amount to add/subtract' },
          unit: { type: 'string', enum: ['years', 'months', 'days', 'hours', 'minutes', 'seconds'], description: 'Time unit' },
          format: { type: 'string', description: 'Output format string (default: ISO)' }
        },
        required: ['datetime', 'operation', 'value', 'unit']
      }
    },
    async ({ datetime, operation, value, unit, format }) => {
      try {
        const baseDate = parseDateTime(datetime);
        const resultDate = calculateTime(baseDate, operation, value, unit);
        const outputFormat = format || "yyyy-MM-dd'T'HH:mm:ss.SSSxxx";

        const result: TimeCalculatorResult = {
          original: formatDateTime(baseDate, outputFormat),
          result: formatDateTime(resultDate, outputFormat),
          operation,
          amount: value,
          unit,
          format: outputFormat
        };

        const operationText = operation === 'add' ? 'added' : 'subtracted';
        
        return {
          content: [
            {
              type: 'text',
              text: `## Time Calculation Result
- **Original**: ${result.original}
- **Result**: ${result.result}
- **Operation**: ${operationText} ${value} ${unit}
- **Format**: ${outputFormat}

## Examples
- To add 3 days: operation="add", value=3, unit="days"
- To subtract 2 hours: operation="subtract", value=2, unit="hours"
- To add 30 minutes: operation="add", value=30, unit="minutes"

## Available Units
- years, months, days, hours, minutes, seconds`
            }
          ]
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error calculating time: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease check:\n- Valid datetime format\n- Valid operation (add/subtract)\n- Numeric value for amount\n- Valid time unit`
            }
          ],
          isError: true
        };
      }
    }
  );
}