
checkWindowLocation = () => /^https:\/\/jira.*\.com/.test(window.location);

if (!checkWindowLocation()) {
  console.debug("It isn't a jira page, ignoring extension");
} else {
  function showTooltip(name) {
      const tooltip = document.createElement("div");
      tooltip.className = "tooltip-copiado";
      tooltip.innerText = `${name} copied to clipboard`;

      tooltip.style.position = "absolute";
      tooltip.style.backgroundColor = "#4caf50";
      tooltip.style.color = "#fff";
      tooltip.style.padding = "5px 10px";
      tooltip.style.borderRadius = "4px";
      tooltip.style.top = "10px";
      tooltip.style.right = "10px";
      tooltip.style.zIndex = "1000";
      tooltip.style.fontSize = "24px";

      document.body.appendChild(tooltip);

      setTimeout(function() {
          tooltip.remove();
      }, 3000);
  }

  function copyBranchName() {
      const branchName = getBranchName();

      const tempInput = document.createElement("textarea");
      tempInput.value = branchName;

      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);

      console.log(`Branch name copied to clipboard: ${branchName}`);

      showTooltip(branchName);
  }

  isFeatureIssue = () => document.getElementById("type-val").innerText.trim() === "Story";

  function getBranchName() {
      const type = isFeatureIssue() ? "feature/" : "bugfix/";
      const issue = document.getElementById("key-val").innerText;

      return `${type}${issue}-${formatText(document.getElementById("summary-val").innerText)}`;
  }

  function formatText(texto) {
      let textoFormatado = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      textoFormatado = textoFormatado.replace(/[^\w\s]/gi, '-');
      textoFormatado = textoFormatado.replace(/\s+/g, '-');
      while (textoFormatado.includes('--')) {
          textoFormatado = textoFormatado.replace('--', '-');
      }
      return textoFormatado.toLowerCase();
  }

  function addCopyButton() {
      let summaryVal = document.querySelector("#summary-val");

      if (!summaryVal) {
        console.log("'summary-val' not found. It might not be an issue page, or it could be an unfamiliar layout. Ignoring extension.");
        return;
      }

      let novoSpan = document.createElement("span");

      novoSpan.className = "jira-issue-status-lozenge aui-lozenge jira-issue-status-lozenge-green jira-issue-status-lozenge-new jira-issue-status-lozenge-max-width-medium";

      novoSpan.innerHTML = "Copy Branch Name";

      novoSpan.addEventListener("click", copyBranchName);

      summaryVal.parentNode.insertBefore(novoSpan, summaryVal.nextSibling);
  }


  isJiraVersionCompatible = () => window?.AJS?.params?.JiraVersion?.startsWith("8.20");


  if (isJiraVersionCompatible) {
    addCopyButton();
  } else {
    console.warn("Jira version might not be compatible with this extension and will be ignored. Run 'addCopyButton()' if it doesn't appear correctly, and please report your version (window.AJS.params.JiraVersion).");
  }

}
