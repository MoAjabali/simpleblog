import Register from "@components/Register";
import { register } from "./actions";

export default function RegisterPage() {
    return <Register action={register} />;
}
