import { LogEntry } from "./types";
import { deepDelete, sleep } from "../utils/general"; // You will probably want to use these
import { generateText, LanguageModel, ModelMessage, stepCountIs } from 'ai'
import path from "path";
import { fileURLToPath} from "url";
import { readFile } from "fs/promises";
import { google } from "@ai-sdk/google";
import { callTools } from "../tools/callTools";
import {getTools} from "../tools/index"
import { MAX_ITERATION, MAX_ITERATION_MESSAGE } from "../utils/constants";


const systemPromptPath: string = path.join(path.dirname(fileURLToPath(import.meta.url))
  , 'prompts/systemPrompt.txt');
const systemPrompt: string = await readFile(systemPromptPath, 'utf-8');

export class LogTriageAgent {
  private logsFileNumber: number;
  private logs: LogEntry[];
  private messages: ModelMessage[]
  private model :LanguageModel

  constructor(logsFileNumber: number, logs: LogEntry[]) {
    this.logsFileNumber = logsFileNumber;
    this.logs = logs;
    this.messages = [];
    this.model = google(getEnvVariable('GEMINI_MODEL'));
  }

  async run(): Promise<string> {
    this.messages.push({ role: 'user', 
      content: `Here are the 5 most recent production logs:\n${JSON.stringify(this.logs, null, 2)}` })
    for (let i = 0; i < MAX_ITERATION; i++) {
      const response = await generateText({
        model: this.model,
        messages: this.messages,
        system: systemPrompt,
        tools: getTools()
      });
      this.messages.push(...response.response.messages);
      if (response.finishReason !== 'tool-calls')
        return response.text;
      else{
        const toolResponse = await callTools(response, this.logsFileNumber);
        this.messages.push({role: 'tool', content: toolResponse})
      }
    }
    return MAX_ITERATION_MESSAGE;
  }
}

function getEnvVariable(variableName: string): string {
  const envVar = process.env[variableName]
  if (!envVar) throw new Error(`missing env variable: ${variableName}`)
  return envVar;
}


