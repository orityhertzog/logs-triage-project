import { ToolResultPart } from "ai";
import { createTicket } from './createTicket'
import { AlertSchema, IdentifierSchema, TicketSchema } from "./schemas";
import { alertTeam } from "./alertTeam";
import { getRecentChanges } from "./getRecentChanges";
import { searchLogsByIdentifier } from "./searchLogsByIdentifier";
export const callTools = async (response: any, logsFileNumber: number): Promise<ToolResultPart[]> => {
    const toolsResponses: ToolResultPart[] = []
    for (const tool of response.toolCalls) {
        let toolOutput;
        try {
            if (tool.invalid) throw new Error(`invalid tool call: ${tool.error}`);
            switch (tool.toolName) {
                case 'createTicket':
                    toolOutput = createTicket(TicketSchema.parse(tool.input));
                    break;
                case 'alertTeam':
                    toolOutput = alertTeam(AlertSchema.parse(tool.input));
                    break;
                case 'getRecentChanges':
                    toolOutput = JSON.stringify(await getRecentChanges(logsFileNumber));
                    break;
                case 'searchLogsByIdentifier':
                    toolOutput = JSON.stringify(await searchLogsByIdentifier(logsFileNumber, IdentifierSchema.parse(tool.input).identifier))
                    break;
                default:
                    throw new Error(`No such tool name: ${tool.toolName}`);
            }
            toolsResponses.push({
                toolCallId: tool.toolCallId,
                toolName: tool.toolName,
                type: 'tool-result',
                output: { type: 'text', value: toolOutput }
            });
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : '';
            toolsResponses.push({
                toolCallId: tool.toolCallId,
                toolName: tool.toolName,
                type: 'tool-result',
                output: { type: 'error-text', value: `an error occurred while calling tool ${tool.toolName}: ${errorMessage}` }
            });
        }
    }
    return toolsResponses;
}
