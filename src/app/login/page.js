import Login from "@components/Login";
import { login } from "@app/login/actions";

export default function LoginPage() {
    return <Login action={login}/>;
}
