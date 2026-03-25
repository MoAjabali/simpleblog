import Register from "@components/Register";
import { register } from "@app/register/actions";

export default function RegisterPage() {
    return <Register action={register} />;
}
