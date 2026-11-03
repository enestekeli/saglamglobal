/**
 * `link-underline` yalnızca kendi `:hover`'ında çalışır; bir `group` anchor'ın
 * içindeki etiket için alt çizgiyi anchor seviyesinden tetikleyen sınıf seti.
 * Kullanım: anchor `group`, etiket span bu sınıfı alır.
 */
export const groupUnderline =
  "relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out-expo group-hover:after:origin-left group-hover:after:scale-x-100 group-focus-visible:after:origin-left group-focus-visible:after:scale-x-100";
