# 🎯 ISOM3180 Final 考試攻略（最短時間攞最高分）

> 呢頁係根據 **Final Study Guide** + **全部 lecture recordings（6 Oct – 26 Nov）** + **官方 47 題 Final Exam Review** 整理。🗣️ = 教授堂上原話（錄音）。

## 1. 考試資料

| 項目 | 內容 |
|---|---|
| **日期時間** | **12 Dec 2026（星期六）12:30**（教授 12 Nov 堂上講；錄音重新核對過係 "12.30"） |
| **地點** | **"Arts Hall"——教授話 "next to the Starbucks"**（應該係 Tsang Shiu Tim **Art Hall**） |
| **考幾耐** | 教授**冇講**（入場前睇 ARO / Canvas） |
| **形式** | **兩份 paper**：① **MC**（bubble sheet）② **Short answer / scenarios**（"I give you guys some scenarios you need to work on"） |
| **比重** | Course outline：**Quiz 22% + Final 28%** —— 推斷 Quiz = MC paper、Final = short answer paper，即成個 final sitting 值 **50%** |
| **範圍** | **Module 4、5、6**（🗣️ 26 Nov："**IPv6 will not be covered in the final exams**" → M7 唔考） |
| **Calculator** | 🗣️ "So far, I did not let you guys bring calculators… **try to learn without calculators**." → 當冇得用嚟準備 |
| **Notes** | Closed book —— 🗣️ magic table "**you cannot bring it**"（帶入去 = zero） |
| **要帶** | UST ID card、2B 鉛筆 + 擦膠（MC bubble sheet）、原子筆 |

> 🗣️ 教授（10 Nov）："**Final has more weightage than the midterm**… so please try your best to understand."

---

## 2. 開考第一件事：寫「Magic Table」（教授：最重要）

> 🗣️ 教授（17 Nov）：「**The most important for your final exam.** … The first thing when I say start the exam, **before reading one single question**, you have to complete the table by yourself. **You cannot bring it.**」

寫低呢三樣（30 秒）：

| Bit 位置（左→右） | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Bit value（2 的次方）** | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| **Mask octet（borrow 咗幾多 bits）** | 128 | 192 | 224 | 240 | 248 | 252 | 254 | 255 |

| Class | 第一個 octet | Leading bits | Default mask | 格式 |
|---|---|---|---|---|
| **A** | 1 – 126（127 = loopback） | **0** | 255.0.0.0（/8） | **N.H.H.H** |
| **B** | 128 – 191 | **10** | 255.255.0.0（/16） | **N.N.H.H** |
| **C** | 192 – 223 | **110** | 255.255.255.0（/24） | **N.N.N.H** |

再加兩條 formula：**Subnets = 2ⁿ**（n = borrowed bits，**唔使減 2**）；**Usable hosts = 2ʰ − 2**。

[[trainer:subnet?type=borrow|🧮 用 magic table 做 borrow bits 題]]

---

## 3. Final Study Guide（官方範圍）+ 優先次序

| Module | 考核概念（Final guide 原文） | 重要度 |
|---|---|---|
| **Module 4** | Internet Layer Protocols · Network Layer Addressing · Hierarchical IP addresses · **Address Class** · Identifying Address Class · IP Address Range · **Reserved IP Addresses: Network / Broadcast** · **Public and Private Address** · **NAT** · Static Assignment · **DHCP** · **DNS Request and Reply** · **ARP** · **Default Gateway** · Routing vs Switching · Routers vs Switches · Routing Protocol · Connected Routes on R1/R2 · Metrics · Route Types | ⭐⭐⭐（官方 review 題佔最多；short answer 填 IP / IP-MAC table 都係 M4） |
| **Module 5** | Transport Layer Functions · Connectionless vs Connection-Oriented · **Three-way Handshake** · **Windowing / Window Size / Dynamic Sliding Windows** · **Acknowledgment** · TCP/UDP Port Numbers · Identifying Applications by Port · **TCP Sequence and Acknowledgement** · TCP · UDP · **Comparing TCP and UDP** | ⭐⭐（MC 為主 + SEQ/ACK table） |
| **Module 6** | Subnetworks · Reasons for Subnetting · **Subnet Mask** · **Creating Eight Subnets** · **Subnetting Based on Host Requirements** · **Subnetting To Meet Network Requirements** · Class A and B Subnetting · **Determining Subnet Mask Size** · **ANDing** · Broadcast Addresses | ⭐⭐⭐（"one or two questions from subnetting" + 幅圖填 IP） |

---

## 4. 教授親口講「會考」嘅嘢（最高回報）

| # | 會考咩 | 教授原話 / 來源 | 喺邊度練 |
|---|---|---|---|
| 1 | **幅圖填 IP addresses**（一個 network，subnet 完分配俾每個 interface） | 🗣️ "I am going to give you guys a diagram… you have to **assign addresses everywhere**"（6 Oct）；"**Very close to the final exam**"（29 Oct）；會比堂上嗰幅 "**much more complex**" | ✏️ Short Answer 必殺技 + 🗺️ 填 IP 訓練 |
| 2 | **Subnetting**：bits to borrow（min / max）、mask、subnet table | 🗣️ "we have **one or two questions from subnetting**"；"you've got to create about six, seven **tables like this**" | 📕 M6 + 🧮 Subnet 練習 + 題庫 |
| 3 | **Full sending process**（MAC→DHCP→port→DNS→ARP/gateway→handshake→data） | 🗣️ "**I am going to test** your knowledge"（17 Nov） | 📗 M4-B、✏️ Short Answer |
| 4 | **TCP Sequence and Acknowledgement slide**（ports、SEQ、ACK、window size） | 🗣️ "Very important for our final exam… **This is what I'm checking in the exam**"（5 Nov）；10 Nov：考試會**遮咗上下兩格叫你填** | 📙 M5 + 🔌 TCP 練習 |
| 5 | **Valid host configuration**（gateway → mask → IP） | 🗣️ "**very important**… I might give you some IP addresses… ask which are valid"（26 Nov，Q42 / Q47） | 🧮 validHost 題型 |
| 6 | **IP 唔變、MAC 每個 router 都換** | 講咗約五次（13 / 15 Oct）；Review Q1、Q39 | 📦 IP / MAC 逐跳 |
| 7 | **永遠唔好將 network / broadcast address 俾 interface** | 🗣️ 講咗 "**101 times**"（17 Nov）—— 最多人失分 | 全部填 IP 題 |
| 8 | **計 hosts 要加 router interface**（10 PCs → 11 addresses） | 🗣️ "a **common mistake** you guys do on the exam"（22 Oct） | 🧮 needHosts / minmax |

### 明確**唔考** / 唔使背
- **Routing protocol 名**（RIP、IGRP、EIGRP、BGP）："**no need to memorize**"；17 Nov："I'm not going to ask which ones"。但 **routing protocol 概念 + metric（hop count vs bandwidth）** 仍喺 guide。
- **RIP 30 秒 timer**、**ACL 點運作**（下個 course）、**PAT**（"we don't have enough time"）、**去 ISP 嘅 static route**（"I will not test this information"）。
- **Port numbers**："no need to memorize these numbers for your final exam"——但常見嘅（HTTP 80、DNS 53…）識咗冇蝕。
- **IPv6（Module 7）**。

---

## 5. MC 答題技巧（教授教嘅）

1. **Underline keywords** —— 教授每題開頭都問 🗣️ "**What do you underline?**"（例如 "**not forwarding broadcasts**" → router）。
2. 🗣️ "**If I didn't teach it, it cannot be the correct answer.**" —— 例如 Q4 嘅 *transceiver*、Q16 嘅 *checksum*、*authentication keys* 一律刪走。
3. **Choose two / three**：數清楚要揀幾多個；bubble sheet 可能變成組合選項（I and IV…），只填一個圈。
4. **計數題用 magic table**：mask ↔ bits ↔ hosts 唔使心算。
5. **Valid configuration 題**：先剔走 gateway 錯嘅選項（最快），再睇 mask，最後先計 IP。
6. 做完返轉頭 **double-check**（教授 24 Nov 都叫同學 "double-check and underline keywords"）。

## 6. Short answer 寫法（攞足分）

- **逐步寫**：broadcast domains 數目 → bits → mask → subnet table → assignment。教授要 **decimal**（唔好淨係寫 binary）。
- Subnet table 用佢嘅格式：**S.N# | Network address | Host range | Broadcast address**。
- 幅圖：**每個 interface 旁邊寫 IP**（用箭咀指住），router 用第一個 usable，PCs 跟住；router-to-router link 都要一個 network。
- IP / MAC table：每條 link 一行，寫齊 **source IP / destination IP / source MAC / destination MAC**。
- 🗣️ 10 / 12 Nov：**寫明每個符號代表咩**（e.g. "n = number of bits borrowed"），**成個 table 寫晒出嚟**，跟返 class table 嘅格式，"otherwise you might miss some marks"。
- 小心 **octet overflow**：冇 `x.x.0.256` 呢回事 —— 過咗 255 就要入下一個 octet（返去睇 bit pattern）。
- 一題入面有幾個部門（e.g. 題庫 Q3：40 + 24 + 15 subnets）= **同一個 scenario**：subnets **加埋**（79），hosts 跟**最大**嗰個（220）計。

---

## 7. 今晚溫習次序（約 4 小時；時間唔夠就由上而下）

| 次序 | 做咩 | 時間 |
|---|---|---|
| 1 | 呢頁 + 背熟 magic table | 10 分鐘 |
| 2 | 📕 M6 Subnetting 筆記 | 25 分鐘 |
| 3 | 🧮 Subnetting 無限練習（8 種題型各 2 題，錯嘅再做） | 30 分鐘 |
| 4 | ✏️ Short Answer 必殺技 + 🗺️ 填 IP 訓練（classful + subnet 各 2 幅） | 30 分鐘 |
| 5 | 📘 M4-A + 📗 M4-B 筆記 | 40 分鐘 |
| 6 | 📦 IP / MAC 逐跳 + ARP 訓練 | 10 分鐘 |
| 7 | 📙 M5 筆記 + 🔌 TCP / port 練習 | 30 分鐘 |
| 8 | ✍️ 官方 47 題（互動）→ 📕 錯題本 | 45 分鐘 |
| 9 | 🎲 模擬 MC 30 題 | 15 分鐘 |
| 10 | ⚡ Cheat Sheet（考試前） | 15 分鐘 |

[[trainer:quiz/official|✍️ 開始做官方 47 題]]

---

## ✅ 考試當日 Checklist

- [ ] 喺 ARO / Canvas 再確認時間（12:30？）同地點（Art Hall）
- [ ] UST ID card、2B 鉛筆、擦膠、原子筆
- [ ] 入場後**第一件事寫 magic table**（128…1、128/192/224/240/248/252/254/255、Class A/B/C 範圍）
- [ ] 每題 MC underline keywords；冇教過嘅選項唔揀
- [ ] 填 IP：數 broadcast domains（包 router-to-router links）→ 唔用 network / broadcast address
- [ ] 計 hosts 記得 **+1 router interface**
- [ ] Subnets = 2ⁿ（唔減 2）；hosts = 2ʰ − 2
- [ ] Valid config：gateway → mask → IP
- [ ] IP 唔變、MAC 每個 hop 換；ARP 遠端 → 搵 default gateway 嘅 MAC
- [ ] 交卷前 double-check 計數同「選幾多個」
