#!/usr/bin/env node

import { Command } from "commander";
import { getStagedDiff, commitChanges } from "./git";
import { generateCommitMessage } from "./ai";

const program = new Command();

program
  .name("git-ai-commit")
  .action(async () => {
    const diff = getStagedDiff();

    if (!diff) {
      console.log("No staged changes.");
      return;
    }

    console.log("Generating commit message...");

    const message = await generateCommitMessage(diff);

    console.log("\nSuggested:", message);

    commitChanges(message || "update");
    console.log("Committed automatically!");

    process.stdin.once("data", (data) => {
      if (data.toString().trim() === "y") {
        commitChanges(message || "update");
        console.log("Done!");
      } else {
        console.log("Cancelled.");
      }
      process.exit();
    });
  });

program.parse();
