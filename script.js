// get tool cards

const mergeTool = document.getElementById("mergeTool");
const splitTool = document.getElementById("splitTool");
const rotateTool = document.getElementById("rotateTool");
const textTool = document.getElementById("textTool");
const signTool = document.getElementById("signTool");
const imageTool = document.getElementById("imageTool");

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

textTool.addEventListener("click", () => {
  window.location.href = "add-text.html";
});

signTool.addEventListener("click", () => {
  window.location.href = "signature.html";
});

imageTool.addEventListener("click", () => {
  window.location.href = "add-image.html";
});