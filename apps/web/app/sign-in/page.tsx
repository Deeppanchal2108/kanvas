import Link from "next/link";
import SignIn from "@/components/auth/signin";

function Page() {
  return (
    <div className="flex flex-col items-center gap-6">

      {/* Google Sign-In Button */}
      <Link href={`http://localhost:3001/api/auth/google`}>
        <button className="px-6 py-3 rounded-lg border border-gray-300 hover:border-gray-500 flex items-center gap-2">
          <img
            src="/google.svg"
            alt="Google"
            width={20}
            height={20}
          />
          <span>Continue with Google</span>
        </button>
      </Link>

      {/* Divider */}
      <div className="text-gray-400 text-sm">or</div>

      {/* Email/Password Sign In */}
      <SignIn />
    </div>
  );
}

export default Page;
