import Login from "@components/Login";
import { login } from "./actions";

export default function LoginPage() {
    return <Login action={login}/>;
}
