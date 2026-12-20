import LoginForm from "@/components/users/LoginUserForm";
import { loginUser } from "@/app/users/action";
export default function LoginUser() {
  return <LoginForm action={loginUser} />;
}
