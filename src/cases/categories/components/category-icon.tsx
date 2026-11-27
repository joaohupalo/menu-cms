import { useState } from "react";
import { Utensils } from "lucide-react";

interface CategoryIconProps {
    src: string | null;   // URL da imagem do ícone (vem da API)
    className?: string;
}

// Mostra a imagem do ícone da categoria, igual ao cardápio (menu-frontend).
// Se a categoria não tiver ícone, ou se a URL não carregar, mostra os talheres.
export function CategoryIcon({ src, className }: CategoryIconProps) {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return <Utensils className={`text-brand ${className ?? ""}`} />;
    }

    return (
        <img
            src={src}
            alt=""
            className={`object-contain ${className ?? ""}`}
            onError={() => setFailed(true)}
        />
    );
}
