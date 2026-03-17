export async function generateCommitMessage(diff: string) {
  if (diff.includes("fix") || diff.includes("error")) {
    return "fix: resolve bug in code";
  } 
  else if (diff.includes("add") || diff.includes("+")) {
    return "feat: add new functionality";
  } 
  else if (diff.includes("readme") || diff.includes("doc")) {
    return "docs: update documentation";
  } 
  else if (diff.includes("refactor")) {
    return "refactor: improve code structure";
  } 
  else {
    return "chore: update project files";
  }
}