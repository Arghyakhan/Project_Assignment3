function addSeed() {
  let seed = document.getElementById("seed").value;
  if (seed === "") return;

  let li = document.createElement("li");
  li.className = "list-group-item";
  li.innerText = seed;

  document.getElementById("seedList").appendChild(li);
  document.getElementById("seed").value = "";
}
