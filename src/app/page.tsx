import { PixelSvgAnimation } from "../components/pixel-svg-animation/PixelSvgAnimation";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="mx-auto w-full max-w-xl text-[#181818]">
        <PixelSvgAnimation ariaLabel="neelshha" />
      </div>
    </main>
  );
}
