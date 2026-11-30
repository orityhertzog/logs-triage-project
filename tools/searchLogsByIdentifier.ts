import chalk from "chalk";
import { LogEntry } from "../agent/types";
import { loadLogs } from "../services/logsAndChangesService";

export const searchLogsByIdentifier = async (logPageNumber :number, identifier :string) :Promise<LogEntry[]> => {
    console.log(chalk.blue(`in searchLogsByIdentifier tool\n${chalk.green(`Identifier: ${identifier}`)}`));
    const allLogsFromPage = await loadLogs(logPageNumber);
    return allLogsFromPage.filter(log => JSON.stringify(log).toLowerCase().includes(identifier.toLowerCase()));
}