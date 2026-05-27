// Login page should not inherit the admin layout (which includes a nav).
// This nested layout overrides it for /admin/login.
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
