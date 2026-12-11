# 💤 Module 7：IPv6（Final 唔考 —— 時間唔夠就跳過）

> 🗣️ 教授（26 Nov）："There is one chapter called **IPv6**… **IPv6 will not be covered in the final exams**… after the exam, I want you guys [to] look at it, watch the video."

## 1. 點解唔使溫

Final Study Guide 都只列 Module 4–6。**唔好用今晚寶貴時間溫呢章。** 以下只係 1 分鐘常識（萬一 MC 選項出現 IPv6 字眼都識得刪）：

## 2. 一分鐘常識（萬一 MC 選項見到）

| 重點 | 內容 |
|---|---|
| 點解要 IPv6 | **Depletion of IPv4 address space**（IPv4 約 4.3 billion addresses，靠 private address + NAT 頂住） |
| 長度 | **128 bits**（IPv4 = 32 bits）→ 約 340 undecillion addresses |
| 寫法 | **Hexadecimal**，8 個 **hextets**（每個 16 bits = 4 個 hex digits），用 `:` 分隔 |
| Rule 1 | 每個 hextet **前面嘅 0 可以省略**（`01AB` → `1AB`） |
| Rule 2 | 連續全 0 嘅 hextets 可以用 **`::`** 代替，但**一個 address 只可以用一次** |
| Prefix | 唔用 dotted-decimal mask，用 **prefix length**（例如 `/64`） |
| Address types | Unicast（global unicast、**link-local `FE80::/10`**、loopback `::1`、unspecified `::`、unique local）、multicast、anycast —— **IPv6 冇 broadcast** |

## 3. 結論

✅ **跳過**，返去做 Subnetting 同幅圖填 IP。

[[trainer:subnet|🧮 返去 Subnetting 練習]]
