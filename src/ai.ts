export async function generateCommitMessage(diff: string) {
  if (diff.includes("login")) {
    return "feat(login): add login functionality";
  } 
  else if (diff.includes("error") || diff.includes("fix")) {
    return "fix: resolve issue in code";
  } 
  else if (diff.includes("readme") || diff.includes("doc")) {
    return "docs: update documentation";
  } 
  else if (diff.includes(".css") || diff.includes("style")) {
    return "style: update UI styles";
  } 
  else if (diff.includes("+")) {
    return "feat: add new changes";
  } 
  else {
    return "chore: update project files";
  }
}