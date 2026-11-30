import { Alert } from "../agent/types";
import chalk from "chalk";
import { SUCCESS_MESSAGE_FROM_TOOL } from "../utils/constants";

export const alertTeam = (alert :Alert) :string => {
    console.log(chalk.red.bgGray(`alert team: ${JSON.stringify(alert)}`));
    return SUCCESS_MESSAGE_FROM_TOOL;
}