// Open Trivia metinleri HTML kodlu gelir: &quot; &#039; &eacute; ...
const ADLI_KODLAR = {
  quot: '"',
  apos: "'",
  amp: '&',
  lt: '<',
  gt: '>',
  nbsp: ' ',
  shy: '',
  hellip: '…',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  laquo: '«',
  raquo: '»',
  deg: '°',
  eacute: 'é',
  aacute: 'á',
  iacute: 'í',
  oacute: 'ó',
  uacute: 'ú',
  ntilde: 'ñ',
  ouml: 'ö',
  uuml: 'ü',
  auml: 'ä',
  ccedil: 'ç',
};

export default function decodeHtml(metin) {
  return metin.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (tamami, kod) => {
    if (kod.startsWith('#x') || kod.startsWith('#X')) {
      return String.fromCodePoint(parseInt(kod.slice(2), 16));
    }
    if (kod.startsWith('#')) {
      return String.fromCodePoint(parseInt(kod.slice(1), 10));
    }
    return ADLI_KODLAR[kod] ?? tamami;
  });
}
