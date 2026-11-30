import {Ticket} from "../agent/types"
import { SUCCESS_MESSAGE_FROM_TOOL } from "../utils/constants";

export const createTicket = (ticket :Ticket) :string=> {
    console.log(`creating ticket: ${JSON.stringify(ticket)}`);
    return SUCCESS_MESSAGE_FROM_TOOL
}