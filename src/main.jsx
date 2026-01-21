import { createRoot } from "react-dom/client";

const el = document.getElementById("root");
const root = createRoot(el);

function Box() {
  return <div>Hello World</div>;
}

root.render(<Box />);
