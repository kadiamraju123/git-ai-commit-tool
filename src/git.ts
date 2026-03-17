import { execSync } from "child_process";

export function getStagedDiff(): string {
  try {
    return execSync("git diff --cached").toString();
  } catch {
    return "";
  }
}

export function commitChanges(message: string) {
  execSync(`git commit -m "${message}"`);
}
