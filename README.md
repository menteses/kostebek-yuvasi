# Köstebek Yuvası

> Bu repoda ikinci bir prototip daha var: [Ördek Yolu](ordek-yolu/), ördekleri su yoluyla havuzlarına ulaştırdığın sakin bir bulmaca.

Toprağı kazıp yavru köstebekleri kurtardığın, gelincik ve yılandan kaçtığın tarayıcı oyunu. 80'lerin DOS kazı oyunlarından esinlenen bir prototip.

## Çalıştırma

Kurulum gerekmez: `index.html` dosyasını tarayıcıda aç. Yazı tipi Google Fonts'tan gelir, internet yoksa sistem yazı tipi kullanılır.

## Oynanış

- **Dokunmatik:** parmağını basılı tut, gitmek istediğin yöne sürükle.
- **Klavye:** ok tuşları veya WASD, duraklatmak için Esc.
- Bütün yavruları bul, sonra yukarıdaki yuvaya dön.
- Gelincik yalnız tünelden, yılan topraktan da geçer. İkisi de suya girmez.
- Su cebinin yanını kazarsan su tünellere akar ve yakaladığı düşmanı sürükler.
- Kayanın altını kazarsan düşer. Arkası boşsa yandan itebilirsin.
- Acı biber 7 saniye boyunca düşmanları kovalatır.
- Kazma üç taş kırar.

## Yıldızlar

1. Bölümü bitir.
2. Bütün solucanları topla.
3. Solucanların hepsini, `par` sınırını aşmadan kazarak topla.

`par`, bütün yavrular ve solucanlar için gereken en az kazıya 3-5 kare pay eklenerek belirlendi. Tünelde yürümek kazı sayılmaz, taş kırmak sayılır. İlerleme tarayıcıda saklanır.

## Bölüm eklemek

Bölümler `index.html` içindeki `LV` dizisindedir: `n` ad, `th` renk teması (0 gün batımı, 1 öğle, 2 gece), `par` kazı sınırı, `tip` ipucu, `m` 11 sütun ve 13 satırlık harita.

| Karakter | Anlamı |
|---|---|
| `.` | toprak |
| boşluk | tünel |
| `#` | sert taş |
| `O` | düşen, itilebilen kaya |
| `w` | su |
| `c` | solucan |
| `b` | yavru |
| `p` | acı biber |
| `k` | kazma |
| `M` | köstebek |
| `E` / `S` | gelincik / yılan |
| `H` / `=` | yuva / yüzey |

Test ederken bölüm haritasındaki "Bölümler" başlığına 5 kez dokunmak bütün bölümleri açar.

## Durum

Prototip: 12 bölüm, tek dosya, bağımlılık yok.
