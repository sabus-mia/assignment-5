// Login Function
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if(user === "admin" && pass === "admin123"){
    window.location.href="index.html";
  } else {
    alert("Wrong Credentials");
  }
}

// Show/Hide Spinner
function showSpinner() { document.getElementById("spinner").classList.remove("hidden"); }
function hideSpinner() { document.getElementById("spinner").classList.add("hidden"); }

// Remove active tab
function removeActive() {
  document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
}

// Load All Issues
function loadAll() {
  removeActive(); document.getElementById("allTab").classList.add("active");
  showSpinner();
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
  .then(res=>res.json())
  .then(data => { displayIssues(data.data); hideSpinner(); });
}

// Load Open Issues
function loadOpen() {
  removeActive(); document.getElementById("openTab").classList.add("active");
  showSpinner();
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
  .then(res=>res.json())
  .then(data => {
    const openIssues = data.data.filter(issue => issue.status === "open");
    displayIssues(openIssues);
    hideSpinner();
  });
}

// Load Closed Issues
function loadClosed() {
  removeActive(); document.getElementById("closedTab").classList.add("active");
  showSpinner();
  fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
  .then(res=>res.json())
  .then(data => {
    const closedIssues = data.data.filter(issue => issue.status === "closed");
    displayIssues(closedIssues);
    hideSpinner();
  });
}

// Display Issues in Cards
function displayIssues(issues){
  const container = document.getElementById("issue-container");
  container.innerHTML = "";
  issues.forEach(issue => {
    const card = document.createElement("div");
    card.className="card p-4 bg-white shadow rounded cursor-pointer";
    const color = issue.status === "open" ? "green" : "purple";
    card.style.borderTop = `5px solid ${color}`;
    card.innerHTML = `
      <h3 class="font-bold">${issue.title}</h3>
      <p class="text-gray-500">${issue.description}</p>
      <p>Status: ${issue.status}</p>
      <p>Author: ${issue.author}</p>
      <p>Priority: ${issue.priority}</p>
    `;
    card.onclick = () => loadIssue(issue.id);
    container.appendChild(card);
  });
}

// Load single issue for modal
function loadIssue(id){
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)
  .then(res=>res.json())
  .then(data => {
    const issue = data.data;
    document.getElementById("modalTitle").innerText = issue.title;
    document.getElementById("modalDesc").innerText = issue.description;
    document.getElementById("modalStatus").innerText = "Status: "+issue.status;
    document.getElementById("modalAuthor").innerText = "Author: "+issue.author;
    document.getElementById("modalPriority").innerText = "Priority: "+issue.priority;
    document.getElementById("modalLabel").innerText = "Label: "+issue.label;
    document.getElementById("modalCreated").innerText = "Created At: "+issue.createdAt;
    document.getElementById("issueModal").showModal();
  });
}

// Close modal (optional)
function closeModal(){
  document.getElementById("issueModal").close();
}

// Search Issue
function searchIssue(){
  const text = document.getElementById("searchInput").value;
  if(text.trim()==="") return;
  showSpinner();
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)
  .then(res=>res.json())
  .then(data => { displayIssues(data.data); hideSpinner(); });
}

// Auto Load all issues
if(window.location.pathname.includes("index.html")){
  loadAll();
}