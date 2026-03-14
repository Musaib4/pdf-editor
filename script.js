// get tool cards

const mergeTool = document.getElementById("mergeTool");
const splitTool = document.getElementById("splitTool");
const rotateTool = document.getElementById("rotateTool");
const signTool = document.getElementById("signTool");

// navigation actions

mergeTool.addEventListener("click", () => {
  window.location.href = "merge.html";
});

splitTool.addEventListener("click", () => {
  window.location.href = "split.html";
});

rotateTool.addEventListener("click", () => {
  window.location.href = "rotate.html";
});

signTool.addEventListener("click", () => {
  window.location.href = "signature.html";
});
