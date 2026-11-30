import { tool } from 'ai'
import { AlertSchema, IdentifierSchema, TicketSchema } from './schemas'
import z from 'zod';

export const getTools = () => {
    const tools = {
        createTicket: tool({
            description: "Create a ticket for a single non-critical issue that should be tracked and fixed",
            inputSchema: TicketSchema
        }),
        alertTeam: tool({
            description: "Alert a team about a single critical issue that needs immediate attention",
            inputSchema: AlertSchema
        }),
        getRecentChanges: tool({
            description: "Get recent system changes (deployments, configuration changes, migrations). Use it to find the root cause of internal system errors",
            inputSchema: z.object({})
        }),
        searchLogsByIdentifier: tool({
            description: "Search the full log history for entries containing an identifier, to trace the root cause of an error",
            inputSchema: IdentifierSchema
        })
    }
    return tools;
}