import chalk from "chalk";
import { RecentChanges } from "../agent/types";
import { loadRecentChanges } from "../services/logsAndChangesService";

export const getRecentChanges = async (logsFileNumber: number): Promise<RecentChanges[]> => {
    console.log(chalk.green("in getRecentChanges tool"));
    return await loadRecentChanges(logsFileNumber);
}