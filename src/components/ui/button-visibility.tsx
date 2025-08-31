import { Eye, EyeOff } from "lucide-react";

type ButtonVisibilityProps = {
    show: boolean;
    setShow: React.Dispatch<React.SetStateAction<boolean>>;
};

export function ButtonVisibility({ show, setShow }: ButtonVisibilityProps) {
    return (
        <button
            type="button"
            onClick={() => setShow((show) => !show)}
            className="absolute right-2 translate-y-2.5 -translate-x-0.5 rounded-md p-1 text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={show}
        >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
    )
}