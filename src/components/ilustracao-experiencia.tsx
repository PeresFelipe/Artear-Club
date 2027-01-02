import type { Experiencia } from "@/domain/tipos";

type Props = {
  cor: Experiencia["cor"];
  compacta?: boolean;
};

export function IlustracaoExperiencia({ cor, compacta = false }: Props) {
  return (
    <div className={`arte arte--${cor}${compacta ? " arte--compacta" : ""}`}>
      <div aria-hidden="true">
      <span className="arte__sol" />
      <span className="arte__forma arte__forma--um" />
      <span className="arte__forma arte__forma--dois" />
      <span className="arte__forma arte__forma--tres" />
      <svg className="arte__desenho" viewBox="0 0 360 250" fill="none">
        {cor === "terracota" && (
          <>
            <path d="M105 166c0-14 12-24 27-24h96c15 0 27 10 27 24l-9 42c-3 13-14 22-27 22h-78c-13 0-24-9-27-22l-9-42Z" fill="#B85D43" />
            <path d="M119 151c14 12 107 12 121 0" stroke="#F4D5B7" strokeWidth="7" strokeLinecap="round" />
            <path d="M141 144c0-30 14-49 39-49s39 19 39 49" fill="#D98A68" />
            <path d="M180 95V57" stroke="#6F493A" strokeWidth="5" strokeLinecap="round" />
            <path d="M180 67c-22-3-31-15-29-31 18-1 31 9 29 31Z" fill="#65745A" />
            <path d="M181 78c4-20 18-29 35-26 0 17-13 29-35 26Z" fill="#82916A" />
          </>
        )}
        {cor === "lavanda" && (
          <>
            <path d="M92 190c23-53 53-85 88-95 31 12 59 43 88 95" fill="#C2A9E8" />
            <path d="M180 95c-36-39-21-74 8-79 29 5 44 40 8 79" fill="#F4D8B9" />
            <path d="M180 95c-46-4-65-31-47-55 27-11 50 8 47 55Z" fill="#E5B3A6" />
            <path d="M180 95c46-4 65-31 47-55-27-11-50 8-47 55Z" fill="#E9C6B1" />
            <path d="M180 96v105" stroke="#6C7959" strokeWidth="6" strokeLinecap="round" />
            <path d="M180 151c-29-25-46-17-50-2 17 17 34 18 50 2Z" fill="#78876A" />
            <path d="M180 169c29-25 46-17 50-2-17 17-34 18-50 2Z" fill="#8E9A79" />
          </>
        )}
        {cor === "oliva" && (
          <>
            <path d="M102 207c18-48 35-84 78-125 43 41 60 77 78 125" fill="#718365" />
            <path d="M180 82v130" stroke="#F5E8D2" strokeWidth="5" strokeLinecap="round" />
            <path d="M180 127c-41-37-68-22-62 2 23 23 43 21 62-2Z" fill="#D8B18C" />
            <path d="M180 154c41-37 68-22 62 2-23 23-43 21-62-2Z" fill="#E8C6A4" />
            <path d="M180 102c-25-29-19-52 0-59 19 7 25 30 0 59Z" fill="#E4D2B7" />
          </>
        )}
        {cor === "azul" && (
          <>
            <path d="M89 190c25-65 58-97 91-97s66 32 91 97" fill="#6C9B9A" />
            <path d="M125 190c13-42 32-62 55-62s42 20 55 62" fill="#D5E1D4" />
            <path d="M180 127c-20-21-18-40 0-48 18 8 20 27 0 48Z" fill="#E7B58F" />
            <path d="M180 142c-39-16-54-3-47 16 24 11 39 4 47-16Z" fill="#F1D5B7" />
            <path d="M180 142c39-16 54-3 47 16-24 11-39 4-47-16Z" fill="#F1D5B7" />
          </>
        )}
      </svg>
      </div>
      <span className="arte__assinatura">feito à mão, com calma</span>
    </div>
  );
}
