import { SignedIn, SignedOut, SignOutButton, SignUp, SignUpButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";

export default function Home() {
  return (
   <div>Yusha
    <SignedOut>
      <SignUpButton />
    </SignedOut>

    <UserButton />
    <SignedIn>
      <SignOutButton />
    </SignedIn>
   </div>
  );
}
