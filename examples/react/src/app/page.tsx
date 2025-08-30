import Image from "next/image";
import About from "./about";

export default function Home() {
  return (
    <div>
      <h1>主页</h1>
      <About />
      <p>打开f12，可以看到组件上面会自动添加组件的相对路径</p>
      <img src="/20250829-234355.png" alt="" />
    </div>
  );
}
