import z from "zod";
import {AlertSchema, TicketSchema} from "../tools/schemas"

export interface LogEntry {
  time: string;
  service: string;
  level: 'ERROR' | 'WARN' | 'INFO' |'DEBUG';
  msg: string;
}

export interface RecentChanges {
  timestamp: string;
  type: string;
  description: string;
  filesAffected: string[];
}

export type Ticket = z.infer<typeof TicketSchema>;

export type Alert = z.infer<typeof AlertSchema>;

