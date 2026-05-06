const store = JSON.parse(localStorage.getItem("votes") || '{"A":0,"B":0,"C":0}');
function login(){
  const u = document.getElementById("u").value;
  if(!u) return msg("Enter username");
  localStorage.setItem("user", u);
  location.href = "vote.html";
}
function vote(){
  const c = document.querySelector('input[name="c"]:checked');
  if(!c) return document.getElementById("vmsg").innerText="Select a candidate";
  const user = localStorage.getItem("user");
  if(!user) return location.href="login.html";
  store[c.value]++; 
  localStorage.setItem("votes", JSON.stringify(store));
  document.getElementById("vmsg").innerText="Vote submitted!";
}
(function showResults(){
  const ul = document.getElementById("res");
  if(!ul) return;
  const data = JSON.parse(localStorage.getItem("votes") || '{"A":0,"B":0,"C":0}');
  ul.innerHTML = Object.entries(data).map(([k,v])=>`<li>${k} — ${v} votes</li>`).join("");
})();