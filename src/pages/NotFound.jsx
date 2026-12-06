import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'

export default function NotFound() {
  return (
    <main className="bg-charcoal grid-texture flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <Logo />
      <p className="display text-amber mt-12 text-[8rem] sm:text-[11rem]">404</p>
      <h1 className="display text-bone text-4xl">Wrong turn off the haul road.</h1>
      <p className="text-steel mt-4">The page you were looking for doesn&apos;t exist.</p>
      <Link to="/" className="btn btn-primary mt-10">
        Back to home
      </Link>
    </main>
  )
}
