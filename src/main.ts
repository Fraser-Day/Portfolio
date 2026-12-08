import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App root element not found.");
}

app.innerHTML = '<main><h1>FD</h1></main>';
