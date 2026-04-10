import Image from "next/image";
import Header from "./components/Header";
import Counter from "./components/Counter";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className=" w-full max-w-3xl flex-col  py-32 px-16 bg-white dark:bg-black sm:items-start">
      <Header></Header>
      <Counter></Counter>
      </main>
    </div>
  );
}
