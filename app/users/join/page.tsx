import JoinForm from "@/components/users/JoinUserForm";
import { joinUser } from "@/app/users/join/action";

export default function JoinUser() {
  return <JoinForm action={joinUser} />;
}
