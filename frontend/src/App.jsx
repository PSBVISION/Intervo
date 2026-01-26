import './App.css'
import { SignInButton, SignedOut, SignOutButton, SignedIn, UserButton } from '@clerk/clerk-react';

function App() {
  return (
    <>
      <h1>Welcome to CodeCall</h1>
      <SignedOut>
      <SignInButton mode='modal'/>
      </SignedOut>
      <SignedIn>
      <UserButton/>
      <SignOutButton/>
      </SignedIn>
    </>
  )
}

export default App
