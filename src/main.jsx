import { createRoot } from "react-dom/client";
import "./assets/css/style.css";

const el = document.getElementById("root");
const root = createRoot(el);

function Hello() {
  return (
    <div className='box'>
      <div className='hello'>Hello World</div>
      <div className='name'>Hello Adit</div>
    </div>
  );
}

root.render(<Hello />);
