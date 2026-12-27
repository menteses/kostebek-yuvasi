# Köstebek Yuvası

> Bu repoda ikinci bir prototip daha var: [Ördek Yolu](ordek-yolu/), ördekleri su yoluyla havuzlarına ulaştırdığın sakin bir bulmaca.

Toprağı kazıp yavru köstebekleri kurtardığın, gelincik ve yılandan kaçtığın tarayıcı oyunu. 80'lerin DOS kazı oyunlarından esinlenen bir prototip.

## Çalıştırma

Kurulum gerekmez: `index.html` dosyasını tarayıcıda aç. Yazı tipi Google Fonts'tan gelir, internet yoksa sistem yazı tipi kullanılır.

## Oynanış

- **Dokunmatik:** parmağını basılı tut, gitmek istediğin yöne sürükle.
- **Klavye:** ok tuşları veya WASD.
- Bütün yavruları bul, sonra yukarıdaki yuvaya dön.
- Gelincik yalnız tünelden, yılan topraktan da geçer. İkisi de suya girmez.
- Su cebinin yanını kazarsan su tünellere akar ve yakaladığı düşmanı sürükler.
- Kayanın altını kazarsan düşer. Arkası boşsa yandan itebilirsin.

## Bölüm eklemek

Bölümler `index.html` içindeki `MAPS` dizisinde, 11 sütun ve 13 satırlık metin haritalarıdır. Her bölüm için `TIPS` (ipucu) ve `TH` (renk teması) dizilerine de birer kayıt ekle.

| Karakter | Anlamı |
|---|---|
| `.` | toprak |
| boşluk | tünel |
| `#` | sert kaya |
| `O` | düşen, itilebilen kaya |
| `w` | su |
| `c` | solucan |
| `b` | yavru |
| `M` | köstebek |
| `E` / `S` | gelincik / yılan |
| `H` / `=` | yuva / yüzey |

## Durum

Prototip: 3 bölüm, tek dosya, bağımlılık yok.
