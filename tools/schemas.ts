import {z} from 'zod'

export const TicketSchema = z.object({
    title: z.string().describe("A short, clear title summarizing the issue"),
    description: z.string().describe("What the issue is, what was observed in the logs, and why a ticket is needed"),
    service: z.array(z.string()).describe("The services affected by the issue"),
    severity: z.enum(['high', 'medium', 'low']).describe("How severe the issue is"),
    additionalInfo: z.string().optional().describe("Any other relevant details, such as related IDs or log timestamps")
})

export const AlertSchema = z.object({
    title: z.string().describe("A short, clear title summarizing the failure"),
    description: z.string().describe("What is failing, its impact, and the suspected root cause"),
    service: z.array(z.string()).describe("The services affected by the failure"),
    severity: z.enum(['medium', 'high', 'urgent']).describe("How severe the failure is. medium: notify by email. high: needs attention soon. urgent: users are affected right now and the team must be called immediately"),
    teamToAlert: z.enum(['developers', 'devops', 'technician']).default("developers").describe("The team that should handle the failure")
})

export const IdentifierSchema = z.object({
    identifier: z.string().describe("The identifier or value to search for in the full log history, such as a batch ID, user ID, request ID, or source name")
})
