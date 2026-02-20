import SignInWithGoogle from "@/components/SignInWithGoogle";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="min-h-screen w-full">

          <SignInWithGoogle />
      </main>
    </div>
  );
}
