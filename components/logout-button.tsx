import { logout } from "@/app/auth/actions";

export function LogoutButton({ label = "Log out" }: { label?: string }) {
  return (
    <form action={logout}>
      <button className="text-button" type="submit">
        {label}
      </button>
    </form>
  );
}
