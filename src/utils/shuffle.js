// Fisher–Yates karıştırma: sondan başa her elemanı kendisi ya da
// kendinden önceki rastgele bir elemanla yer değiştirir.
// Asıl dizi bozulmasın diye kopyası karıştırılır.
export default function shuffle(dizi) {
  const kopya = [...dizi];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
}
