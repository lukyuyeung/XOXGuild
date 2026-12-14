# 第一階待機影片

在本目錄執行以下指令可輸出 1080 × 1080、每秒 30 幀的 6 秒 H.264 影片。使用 XOX 透明 Logo 作為艙頂材質，艙體與能源由 C++ 逐幀繪製。第 180 幀回到第 0 幀，輸出保留 0–179 幀。

```sh
convert ../xox.png -resize '512x160!' -depth 8 RGBA:logo.bin
g++ -Ofast -march=native reactor.cpp -o render
./render 180 | ffmpeg -f rawvideo -pixel_format rgb24 -s 1080x1080 -framerate 30 -i - -c:v libx264 -crf 16 -preset fast -pix_fmt yuv420p -movflags +faststart preview.mp4
```

reveal.html 以邀請青銅獎池說明金額揭曉方式，沒有抽獎服務，選擇器只用於審稿。若正式接入，僅播放伺服器已核實的單一獎金，跳過與重播都不觸發重新抽取。

開箱頁使用固定外殼的 48 幀能源循環。以相同方式編譯及準備 logo.bin 後執行下列指令。前端只調整內部雙螺旋與微粒的幀速率。

```sh
./render 48 fixed | ffmpeg -f rawvideo -pixel_format rgb24 -s 1080x1080 -framerate 30 -i - -vf 'scale=512:512:flags=lanczos,tile=8x6' -frames:v 1 -quality 91 ../core.webp
```

青銅版使用相同幾何、相機及 Logo 材質，以下參數切換銅合金、金色環帶及琥珀能量。

```sh
./render 1 fixed bronze | ffmpeg -f rawvideo -pixel_format rgb24 -s 1080x1080 -i - -frames:v 1 -quality 95 ../bronze.webp
```

## 邀請系列

執行 `bash animation/series.sh` 重新產生七款靜態圖及兩秒無縫循環 WebP。材質索引 0 至 6 依次為青銅、白銀、黃金、白金、鑽石、傳說及 XOX。獎池資料的順序相反。僅內部螺旋及微粒運動，支架、相機與商標沿用相同模型。
