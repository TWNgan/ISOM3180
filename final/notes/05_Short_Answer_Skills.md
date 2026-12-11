# ✏️ Short Answer 必殺技（Scenario 題）

> Short answer paper 幾乎每題都係「一幅圖 / 一個 scenario + 填表」。呢頁將教授堂上示範過嘅每種題型拆開：**教授嘅步驟 → 完整 worked example（表格）→ 常見失分位**。跟足佢嘅步驟、用佢嘅 table 格式寫，就係佢想見到嘅答案。

> 🗣️ 教授：「I give you guys some scenarios you need to work on.」（29 Oct）

**點用呢頁：** 每節先睇步驟，然後遮住答案自己做一次 worked example，再撳 trainer 練到唔使諗。

| 題型 | 去邊節 | 第一個諗法 |
|---|---|---|
| 一幅圖 + 一個 network → assign IP addresses everywhere | §2 | **Count broadcast domains** |
| PC A → PC B，每條 link 嘅 IP / MAC | §3 | **IP 唔變；MAC 每過一部 router 換一次** |
| ARP 問邊個 IP / 學到邊個 MAC | §4 | **Compare N part → destination 定 default gateway** |
| NAT 前後嘅 IP、NAT table | §5 | **Out 換 source；in 換 destination** |
| 描述成個 sending process | §6 | **NIC → DHCP → ports → DNS → ARP → 3-way handshake → data** |
| Port / IP / MAC table | §7 | **Reply 時 S、D 全部對調** |
| SEQ / ACK / window 填格 | §8 | **ACK = next expected；計之前睇 window size** |
| Valid host configuration | §9 | **Gateway → mask → IP** |

---

## 1. 開考第一件事：magic table + underline keywords

> 🗣️ 教授：「The first thing when I say start the exam, before reading one single question, you have to complete the table by yourself.」（17 Nov）

### 1.1 教授嘅步驟
1. 寫完名同 student ID，一聽到 start：**唔好睇任何題目**，先喺 paper 默寫 magic table。教授保證你會用佢 "at least 10 times"；**帶寫好嘅 table 入場 = zero marks**（22 Oct）。
2. 寫三樣：① bit values **128 64 32 16 8 4 2 1**；② mask octet **128 / 192 / 224 / 240 / 248 / 252 / 254 / 255**；③ Class **A / B / C** 嘅 first-octet range 同 leading bits **0 / 10 / 110**。
3. 自己加多一行 **2^n**（subnets）同 **2^n − 2**（hosts），之後計 bits 唔使心算。
4. 每題先 **underline keywords**：*starting from 192.168.1.0*、*maximize the number of hosts*、*same subnet mask*、*choose two*……（教授做 review 題時每題都先問 "What do you underline?"）
5. 卡住嗰陣，用返佢堂上教過嘅 method 同 terms 作答（N part、default gateway、ARP request、NAT table……）。

> 🗣️ 教授：「if I don't talk about it, that cannot be the correct answer」（20 Oct）

### 1.2 Worked example：喺 paper 上寫低呢三個表

| 幾多個 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Bit value** | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| **Mask octet** | 128 | 192 | 224 | 240 | 248 | 252 | 254 | 255 |

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **2^n**（subnets，唔減 2） | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |
| **2^n − 2**（hosts） | 0 | 2 | 6 | 14 | 30 | 62 | 126 | 254 | 510 | 1022 |

| Class | Leading bits | First octet | N / H | Default mask | H bits | 最多 borrow |
|---|---|---|---|---|---|---|
| **A** | 0 | 1 – 126（127 = loopback） | N.H.H.H | 255.0.0.0（/8） | 24 | 22 |
| **B** | 10 | 128 – 191 | N.N.H.H | 255.255.0.0（/16） | 16 | 14 |
| **C** | 110 | 192 – 223 | N.N.N.H | 255.255.255.0（/24） | 8 | 6 |
| D / E | 1110 / 1111 | 224 – 239 / 240 – 255 | multicast / research | ❌ 唔可以 assign | – | – |

「最多 borrow」= H bits − 2：最少要留 **2 個 H bits**，因為得 1 個 H bit 就淨係得 network（0）同 broadcast（1），冇 host range。

**點用（例）：**

| 題目俾你 | 查表 | 答案 |
|---|---|---|
| Class C，/27 | 27 − 24 = 3 個 1 | mask **255.255.255.224**；keep adding **32**；hosts 2^5 − 2 = **30** |
| Class C，255.255.255.240 | 240 = 4 個 1 | **/28**、borrow **4**；keep adding **16**；hosts 2^4 − 2 = **14** |
| Class B，255.255.252.0 | 252 = 6 個 1 | **/22**、borrow **6**；第 3 個 octet 每次 +4；hosts 2^10 − 2 = **1022** |
| 要 8 個 subnets | 2^3 = 8 | 最少 borrow **3** bits |
| 每個 subnet 要 11 個 IPs | 2^3 − 2 = 6 ✗；2^4 − 2 = 14 ✓ | H 最少 **4** bits |

🎯 Review Q12 / Q13 / Q14 / Q35 / Q40 全部係查表題，例如 Q40：192.168.35.0 /28 → 2^4 = **16 networks**、2^4 − 2 = **14 hosts**。

### 1.3 常見失分位
- 帶寫好嘅 table 入場 → **zero marks**，一定要入場先寫。
- **192 係 Class C，唔係 B** —— 教授自己都認會 confuse，所以記 **0 / 10 / 110**，再由 bits 推返 range。
- **Subnets = 2^S，唔減 2**；**hosts = 2^H − 2**（教授："H, don't forget minus"）。
- **/28 = 240**（4 個 1）；248 係 5 個 1 = /29。
- 127.x.x.x 係 loopback，Class A 可用嘅係 **1 – 126**。

---

## 2. 幅圖填 IP：assign IP addresses everywhere

> 🗣️ 教授：「… I give you guys a diagram, you have to assign addresses everywhere.」（6 Oct）

兩個版本：**2a classful**（M4：每個 broadcast domain 用一個新 network）同 **2b subnetted**（M6：只俾你一個 network，要自己 subnet）。教授講明 final 會比堂上 "much more complex"，但步驟一樣。

### 2a. Classful：教授嘅步驟
1. **數 broadcast domains**：每個 router interface 後面嘅 LAN（switch / hub + PCs）= 1 個；**每條 router-to-router link 都 = 1 個**。Switch / hub 唔會分 broadcast domain，只有 router 先分。
2. **一個 broadcast domain 一個新 N part**：由題目俾嘅 network 開始（e.g. 192.168.1.0），下一個 domain 用 192.168.2.0、再下一個 192.168.3.0……（Class C = N.N.N.H，所以郁第 3 個 octet）。
3. **題目俾嘅起點本身係 network address**（H 全 0）→ **唔可以 assign**，由 "one more than the network address" 開始。
4. **LAN：router interface = 第一個 usable（.1）**（best practice），PCs 跟住攞 .2、.3……
5. **Router-to-router link：第一部 router 攞 .1，第二部攞 .2。**
6. 全部 interface 用同一個 mask：classful Class C = **255.255.255.0**。
7. **每部 PC 嘅 default gateway = 佢自己 LAN 嗰個 router interface**（.1）。
8. 每個 address 寫喺 interface 隔籬、用箭咀指住；最後 check：**冇 .0、冇 .255、冇漏 interface**。

> 🗣️ 教授：「These addresses should not be assigned … So please write it down. Please write it down.」（6 Oct）

> 🗣️ 教授：「First [address] to the router interface, that's the best practice, follow that」（6 Oct）

### 2a. Worked example：「Starting from 192.168.1.0」（6 / 8 Oct 堂上題）
幅圖：PC1、PC2 – **A** – PC3、PC4；A – **B**；B – PC5、PC6；B – **C**；C – PC7、PC8（3 routers、8 PCs）。
→ 4 LANs + 2 links = **6 個 broadcast domains** = 6 個 networks；8 PCs + A × 3 + B × 3 + C × 2 = **16 個 addresses**。

| Broadcast domain | Network | Router interface | 其他 interfaces | PC 嘅 default gateway |
|---|---|---|---|---|
| PC1 / PC2 LAN | 192.168.1.0 | A = 192.168.1.1 | PC1 = 192.168.1.2、PC2 = 192.168.1.3 | 192.168.1.1 |
| PC3 / PC4 LAN | 192.168.2.0 | A = 192.168.2.1 | PC3 = 192.168.2.2、PC4 = 192.168.2.3 | 192.168.2.1 |
| A – B link | 192.168.3.0 | A = 192.168.3.1 | B = 192.168.3.2 | – |
| PC5 / PC6 LAN | 192.168.4.0 | B = 192.168.4.1 | PC5 = 192.168.4.2、PC6 = 192.168.4.3 | 192.168.4.1 |
| B – C link | 192.168.5.0 | B = 192.168.5.1 | C = 192.168.5.2 | – |
| PC7 / PC8 LAN | 192.168.6.0 | C = 192.168.6.1 | PC7 = 192.168.6.2、PC8 = 192.168.6.3 | 192.168.6.1 |

Subnet mask 全部 **255.255.255.0**；冇一個 address 係 .0 或者 .255。

![教授手寫答案：由 192.168.1.0 開始 classful 填 IP（router 攞 .1；C = 之後連 ISP 嘅 NAT router）](../img/slides/M4s_nat.jpg)

⚠️ 陷阱：教授 8 Oct 扮學生示範嘅兩個錯 —— ① 將起點 **192.168.1.0** 本身放咗落 interface（network address！）；② 下一個 domain 接住用 **192.168.1.4**（"Different broadcast domain should be different N part"，要轉 192.168.2.x）。

⚠️ 陷阱：起點唔係 Class C 都係同一個 rule —— 改 **N part**。例如 slide 22 三個 Class A networks 係 **10.0.0.0、11.0.0.0、12.0.0.0**。

[[trainer:assign?mode=classful|🗺️ 練 classful 填 IP]]

### 2a. 常見失分位
- **將 network address（題目俾嘅起點）或者 broadcast address（.255）assign 落 interface** —— 教授話講咗 "100 times" 都仲有人中，係佢第一警告。
- 漏咗 **router-to-router link** 嗰兩個 address，或者漏咗 router 某個 interface。
- Router 冇攞 .1（教授要你跟 best practice）。
- Address 寫得離 interface 太遠，marker 唔知係邊個嘅。
- 以為 switch / hub 會分開 broadcast domain；或者將 switch 當 gateway。

### 2b. Subnetted：教授嘅步驟（22 / 29 Oct、10 / 12 Nov）
1. **寫好 magic table**（§1）。
2. **數 broadcast domains** = 要幾多個 subnets（LANs + router-to-router links）。
3. **Minimum S**：最細嘅 S 令 **2^S ≥ broadcast domains**（subnets 唔減 2）。
4. **每個 broadcast domain 要幾多個 IPs**：LAN = **PCs + 1（router interface）**；link = 2。攞**最大**嗰個。
5. **Minimum H**：最細嘅 H 令 **2^H − 2 ≥ 最大 IPs needed**。
6. **Maximum S** = 原本 H bits − minimum H（Class C 最多 6、B 14、A 22）。如果 **min S 大過 max S** → 呢個 network 唔夠用。
7. **揀 S，睇 keyword**："maximize the number of hosts" → **minimum S**；"maximize the number of subnets" → **maximum S**；冇講就用 minimum（教授堂上都係用 minimum）。
8. **Mask** = N + S 個 1 → 查表，dotted 同 /n 都寫。
9. **砌 subnet table**：S.N#、bits、network address（H → 0s）、host range（one more, one less）、broadcast address（H → 1s）。
10. **一個 broadcast domain 用一個 subnet，順序由 subnet 0 開始**：router LAN interface = 嗰個 subnet 第一個 usable，PCs 跟住；link 第一部 router 攞第一個 usable、第二部攞第二個。全部 interface **同一個 mask**；PC 嘅 gateway = 自己 LAN 嘅 router interface。

> 🗣️ 教授：「10 PCs require 10 IP addresses and one more to the router, that is a common mistake you guys do on the exam」（29 Oct）

### 2b. Worked example：192.168.10.0、4 部 router（A – B – C – D）

> 🗣️ 教授：「in the exam, I'm going to give you guys a diagram like this, I'm going to give you guys a network [address]」（29 Oct）

幅圖：A 有兩個 LANs（PC1、PC2）同（PC3、PC4）；B（PC5、PC6）；C（PC7、PC8）；D（PC9、PC10）；links A – B、B – C、C – D。

| Step | 計算 | 結果 |
|---|---|---|
| ① Broadcast domains | 5 LANs + 3 links | **8** |
| ② Min S | 2^2 = 4 ✗；2^3 = 8 ≥ 8 ✓ | **S ≥ 3** |
| ③ IPs needed（最大 LAN） | 2 PCs + 1 router interface | **3** |
| ④ Min H | 2^2 − 2 = 2 ✗；2^3 − 2 = 6 ≥ 3 ✓ | **H ≥ 3** |
| ⑤ Max S | 8 − 3 | **S ≤ 5** → 3、4、5 都 valid |
| ⑥ 揀 S | 用 minimum（hosts 最多） | **S = 3** |
| ⑦ Mask | N.N.N + 3 個 1 → 224 | **255.255.255.224（/27）**：2^3 = 8 subnets，每個 2^5 − 2 = 30 hosts |

**Subnet table**（X = 192.168.10；last octet = SSS hhhhh）：

| S.N# | Bits（network / broadcast） | Network address | Host range | Broadcast address |
|---|---|---|---|---|
| 0 | 000 00000 / 000 11111 | X.0 | X.1 – X.30 | X.31 |
| 1 | 001 00000 / 001 11111 | X.32 | X.33 – X.62 | X.63 |
| 2 | 010 00000 / 010 11111 | X.64 | X.65 – X.94 | X.95 |
| 3 | 011 00000 / 011 11111 | X.96 | X.97 – X.126 | X.127 |
| 4 | 100 00000 / 100 11111 | X.128 | X.129 – X.158 | X.159 |
| 5 | 101 00000 / 101 11111 | X.160 | X.161 – X.190 | X.191 |
| 6 | 110 00000 / 110 11111 | X.192 | X.193 – X.222 | X.223 |
| 7 | 111 00000 / 111 11111 | X.224 | X.225 – X.254 | X.255 |

![教授手寫：192.168.10.0 borrow 3 bits 嘅 subnet table（每個 bit pattern 寫兩次：H 全 0 = network、H 全 1 = broadcast）](../img/slides/M6s_table_borrow3.jpg)

[[trainer:subnet?type=table|🧮 練 subnet table]]

**Assignment**（mask 全部 255.255.255.224；表入面 ".2" = 192.168.10.2。考試用 X 簡寫就要寫明 "X = 192.168.10"）：

| S.N# | Broadcast domain | Network | Router interface | 其他 interfaces | PC 嘅 default gateway |
|---|---|---|---|---|---|
| 0 | A LAN（PC1、PC2） | 192.168.10.0 | A = .1 | PC1 = .2、PC2 = .3 | 192.168.10.1 |
| 1 | A LAN（PC3、PC4） | 192.168.10.32 | A = .33 | PC3 = .34、PC4 = .35 | 192.168.10.33 |
| 2 | A – B link | 192.168.10.64 | A = .65 | B = .66 | – |
| 3 | B LAN（PC5、PC6） | 192.168.10.96 | B = .97 | PC5 = .98、PC6 = .99 | 192.168.10.97 |
| 4 | B – C link | 192.168.10.128 | B = .129 | C = .130 | – |
| 5 | C LAN（PC7、PC8） | 192.168.10.160 | C = .161 | PC7 = .162、PC8 = .163 | 192.168.10.161 |
| 6 | C – D link | 192.168.10.192 | C = .193 | D = .194 | – |
| 7 | D LAN（PC9、PC10） | 192.168.10.224 | D = .225 | PC9 = .226、PC10 = .227 | 192.168.10.225 |

![教授手寫：4 部 router、8 個 broadcast domains，用 192.168.10.0 /27 填晒 IP](../img/slides/M6s_assign_diagram.jpg)

⚠️ 陷阱：教授手寫圖 C 嘅 LAN 寫咗 PC7 = x.167、PC8 = x.168 —— 都喺 .161 – .190 入面所以都 valid；跟次序寫 .162、.163 最穩陣。

**PC 數目改咗點算？**（教授 29 Oct / 10 Nov 嘅 variants；broadcast domains 仍然係 8 → min S = 3）

| 最大 LAN | IPs needed | Min H（hosts） | Max S | 可以 borrow |
|---|---|---|---|---|
| 2 PCs | 3 | 3（6） | 5 | 3、4、5 |
| 10 PCs | **11** | 4（14） | 4 | 3、4 |
| 16 PCs | **17** | 5（30） | 3 | 只有 3 |
| 32 PCs | **33** | 6（62） | 2 | ❌ min 3 大過 max 2 → 呢個 Class C 唔夠（教授："I'll give you a Class B or maybe Class A"） |

🎯 Subnet Q1：200.1.1.0，"maximize the number of hosts per subnet"；一部 router 連住 3 部 router，每部各有一個 LAN → 4 LANs + 3 links = **7** → minimum S = **3**（2^3 = 8 ≥ 7）→ **255.255.255.224（/27）**，每個 subnet **30** hosts。

⚠️ 陷阱：Subnet Q1 嘅 "think out of the box" 版本 —— 有個 LAN 太大（32 PCs + 1 router = 33 IPs），但 7 個 domains 逼你用 S = 3（得 30 hosts）。教授解法：將嗰啲 PCs 拆去 router 嘅**兩個 interfaces**（每邊 16 PCs = 17 IPs）→ 8 個 domains → /27 啱啱好（"If a given subnet doesn't have enough IP addresses, we can have more subnet[s]"）。

🎯 Review Q41：point-to-point link 只要 2 個 IPs → 2^2 − 2 = 2 → **255.255.255.252** 最少浪費。

[[trainer:assign?mode=subnet|🗺️ 練 subnet 填 IP]]

### 2b. 常見失分位
- **漏咗 router 嗰個 IP**：10 PCs = **11** IPs。
- Subnets 又減 2（錯）／hosts 唔減 2（錯）。教授連 subnet 0 同最後一個 subnet（X.224）都照用。
- 數 broadcast domains 漏咗 router-to-router links。
- Assign 咗 **subnet 嘅 network / broadcast address**（.32、.63、.64、.95……）—— subnet 嘅 network address 唔一定係 .0，broadcast 唔一定係 .255。
- 下一個 domain 寫 x.4（接住數）—— 要**跳去下一個 subnet**（x.33）。
- 唔同 interface 用唔同 mask —— 全部 /27。
- Keep adding 加到過咗 255（e.g. X.0.256）—— 冇 256 呢回事，返去寫 bit pattern（Subnet Q7：X.0.192 之後係 **X.1.0**）。
- 一題有幾個部門（Subnet Q3：40 + 24 + 15 subnets）= **一個 scenario**：subnets **加埋**（79），hosts 睇**最大**嗰個（220）。

---

## 3. IP / MAC 逐跳表（per hop）

> 🗣️ 教授：「Usually IP address do not change, MAC address, both source and destination MAC address keep [changing], is that clear?」（13 Oct）

### 3.1 教授嘅步驟
1. 畫出條 path（PC A → R1 → R2 → PC B），**每條 link 寫一行**（一條 link = 一個 frame）。
2. **IP (S, D)**：每一行都係 (original sender, ultimate destination)，**由頭到尾唔變**。唯一例外：NAT router 將 private ↔ public（§5）。
3. **MAC (S, D)**：每條 link 重新寫：
   - **Source MAC** = 將 frame 送出呢條 link 嗰個 interface（PC 嘅 NIC，或者 router 嘅 **outgoing interface**）
   - **Destination MAC** = 呢條 link 另一頭收嘅 interface（下一部 router，或者最後嗰部 PC）
4. **MAC 換幾多次 = router 數目**（frames 數 = routers + 1）。Switch / hub 乜都唔改。
5. **Reply**：IP 嘅 S、D 對調；MAC 跟 reply 方向逐條 link 再寫。

### 3.2 Worked example：Slide 54（PC1 → R1 → R2 → PC3，連 reply）
Addresses（全部 /24）：PC1 **172.16.1.1**；R1 FA0/0 **172.16.1.251**、FA0/1 **172.16.2.251**；R2 FA0/0 **172.16.2.252**、FA0/1 **172.16.3.252**；PC3 **172.16.3.3**。

| Link | Source IP | Destination IP | Source MAC | Destination MAC |
|---|---|---|---|---|
| ① PC1 → R1 | 172.16.1.1 | 172.16.3.3 | PC1 | R1 FA0/0 |
| ② R1 → R2 | 172.16.1.1 | 172.16.3.3 | R1 FA0/1 | R2 FA0/0 |
| ③ R2 → PC3 | 172.16.1.1 | 172.16.3.3 | R2 FA0/1 | PC3 |
| ④ Reply：PC3 → R2 | 172.16.3.3 | 172.16.1.1 | PC3 | R2 FA0/1 |
| ⑤ Reply：R2 → R1 | 172.16.3.3 | 172.16.1.1 | R2 FA0/0 | R1 FA0/1 |
| ⑥ Reply：R1 → PC1 | 172.16.3.3 | 172.16.1.1 | R1 FA0/0 | PC1 |

2 部 router → 每個方向 MAC 換 **2 次**；IP 由頭到尾一樣。

![Slide 54：Use of the ARP Cache in Routing —— IP packet 唔變，Eth. header 每部 router 重寫](../img/slides/M4_arp_cache_routing.jpg)

### 3.3 Worked example：🎯 Review Q39（Host A → R4 → R5 → Host B，全部 /27）

| Link | Source IP | Destination IP | Source MAC | Destination MAC |
|---|---|---|---|---|
| Host A → R4（Ethernet） | 192.168.10.34 | 192.168.10.134 | BBBB.3333.5677 | 9999.DADC.1234 |
| R4 → R5（serial link） | 192.168.10.34 | 192.168.10.134 | exhibit 冇俾 MAC | exhibit 冇俾 MAC |
| R5 → Host B（Ethernet） | 192.168.10.34 | 192.168.10.134 | **5555.AAAA.6666** | DDDD.4444.1357 |

答案 **C + E**：R5 送俾 Host B 嘅 frame = source MAC **5555.AAAA.6666** + destination IP **192.168.10.134**。
- ✗ A（source IP 192.168.10.129）：R5 自己個 interface —— router 唔會將 IP 改做自己。
- ✗ B（BBBB.3333.5677）、F（9999.DADC.1234）：第一條 link 嘅 MAC，過咗 R4 已經換咗。
- ✗ D（destination IP 192.168.10.33）：係 Host A 嘅 default gateway，唔係 destination。

🎯 Review Q1：router 由一個 Ethernet interface 收、另一個送出時改嘅係 **"the Layer 2 source and destination address"（E）**。

### 3.4 MAC 換幾多次？
PC1 – A – B – C – D – E – PC2：6 個 frames = original + **5 changes = 5 routers**。好多同學答 6（數咗 frames）。

> 🗣️ 教授：「How many times change? Five times. Equal to? … Number of router[s].」（13 Oct）

![教授手寫：PC1 → R → PC3（destination MAC = default gateway MAC-E0；R → PC3 用 MAC-E1）+ 5 部 router 嘅 S / D chain](../img/slides/M4s_default_gateway.jpg)

⚠️ 陷阱：Router → PC3 嗰段嘅 source MAC 係 router 嘅 **outgoing interface（MAC-E1）**，唔係 frame 入嚟嗰個（MAC-E0）。13 Oct 堂上同學答 MAC-E0，教授即場改正。

[[trainer:hop|📦 練 IP / MAC 逐跳]]

**Exam 句子：** "The router does not change the source and destination IP addresses. It changes both the source and destination MAC addresses: the source MAC becomes its outgoing interface's MAC and the destination MAC becomes the next device's MAC."

### 3.5 常見失分位
- 經過 router 就將 IP 改咗做 router 嘅 IP（教授："No way… just continue as it is"）。
- Source MAC 寫咗 router 嘅 incoming interface。
- 第一段嘅 destination MAC 寫咗最終 PC —— 唔同 network 一定係 **default gateway 嘅 MAC**。
- MAC 換幾多次答咗 frames 數。
- 以為 switch 會改 address —— 教授："Only routers change the address"。
- 漏咗 NAT 例外：過咗 NAT router，outside 嗰幾段嘅 source IP 係 public IP。

---

## 4. ARP decisions：ARP 邊個 IP？

> 🗣️ 教授：「I just compare my network address and the destination network… If it is the same, I send ARP request, if it's different, I send to my [default gateway]」（15 Oct）

### 4.1 教授嘅步驟（host 同 router）
**Host（PC）：**
1. 已知：自己 IP + subnet mask + **default gateway IP**（DHCP 俾）、destination IP（DNS 俾）。
2. **Compare N part**：兩個 IP 各自 AND subnet mask，睇 network address 係咪一樣（subnet 咗就一定要用 mask）。
3. **Same network** → destination MAC = destination 自己嘅 MAC → 查 ARP table；冇就 **ARP request for the destination IP**。
4. **Different network** → destination MAC = **default gateway 嘅 MAC** → 用 gateway IP 查 ARP table；冇就 **ARP request for the default gateway's IP**。DHCP 只俾 gateway 嘅 **IP**，MAC 一定靠 ARP。
5. **ARP request = broadcast**：MAC (S, D) = (own MAC, **FF-FF-FF-FF-FF-FF**)。**ARP reply = unicast**：(target MAC, requester MAC)。
6. 收到 ARP message 嘅一方將佢嘅 **source IP + source MAC** 寫入 ARP table（request → target 學到 requester；reply → requester 學到 target）。
7. **Router 唔 forward broadcast** → ARP 永遠過唔到 router。

**Router：**
1. De-encapsulate → 睇 **destination IP** 嘅 N part → 查 **routing table** → outgoing interface + next hop。
2. **有 next hop** → ARP **next-hop IP**（下一部 router 喺共用 link 上嗰個 interface）。
3. **Next hop = N/A（directly connected）** → ARP packet 嘅 **destination IP**。
4. 新 frame：source MAC = **outgoing interface** 嘅 MAC。

> 🗣️ 教授：「If there is a next [hop], we look at the next [hop] IP… in the ARP table.」（15 Oct）

### 4.2 Worked example：一部 router（13 Oct 堂上題）
PC1 192.168.10.2（MAC-1）、PC2 192.168.10.3（MAC-2）、Router E0 192.168.10.1（MAC-E0）/ E1 192.168.11.1（MAC-E1）、PC3 192.168.11.2（MAC-3）；mask 255.255.255.0；PC1 嘅 default gateway = 192.168.10.1。

| PC1 送去 | Compare N part | Destination MAC 用 | ARP request 問邊個 IP |
|---|---|---|---|
| PC2（192.168.10.3） | 192.168.10 = 192.168.10 → **same** | PC2 嘅 MAC（MAC-2） | 192.168.10.3 |
| PC3（192.168.11.2） | 192.168.10 ≠ 192.168.11 → **different** | **Default gateway 嘅 MAC（MAC-E0）** | **192.168.10.1** |

PC1 → PC3（ARP tables 一開始全部係空）：

| Message | IP (S, D) | MAC (S, D) | Cast | 之後 |
|---|---|---|---|---|
| ARP request，PC1 → all | (192.168.10.2, 192.168.10.1) | (MAC-1, FF-FF-FF-FF-FF-FF) | broadcast | Router 記低 192.168.10.2 = MAC-1 |
| ARP reply，Router → PC1 | (192.168.10.1, 192.168.10.2) | (MAC-E0, MAC-1) | unicast | PC1 記低 192.168.10.1 = MAC-E0 |
| Data，PC1 → Router | (192.168.10.2, 192.168.11.2) | (MAC-1, MAC-E0) | unicast | Router 查 routing table → out E1 |
| Data，Router → PC3 | (192.168.10.2, 192.168.11.2) | (MAC-E1, MAC-3) | unicast | Router 冇 PC3 MAC 就 ARP 192.168.11.2 |

![教授手寫：ARP request（MAC-1 → FFF…，broadcast）、ARP reply（MAC-3 → MAC-1，unicast）；中間有 router 就 Discard](../img/slides/M4s_arp.jpg)

### 4.3 Worked example：Slide 54 —— 每部 device ARP 邊個 IP

| Device | 查咩 | 結果 | ARP 邊個 IP | 新 frame MAC (S, D) |
|---|---|---|---|---|
| PC1 | 172.16.1.1 vs 172.16.3.3 | different network → default gateway | **172.16.1.251** | (PC1, R1 FA0/0) |
| R1 | Routing table：172.16.3.0 → FA0/1，next hop **172.16.2.252** | 有 next hop | **172.16.2.252** | (R1 FA0/1, R2 FA0/0) |
| R2 | Routing table：172.16.3.0 → FA0/1，next hop **N/A** | directly connected | **172.16.3.3**（destination IP） | (R2 FA0/1, PC3) |

### 4.4 Review Q46 / Q34 / Q10
- 🎯 **Review Q46**：Workstation 1 ping Router 1 嘅 **Fa0/1** → Fa0/1 喺另一個 network → ARP 嘅係 **default gateway（Fa0/0）** → 學到 **00-08-A3-B6-CE-02（E）**。唔係 CE-03（F）：個 ARP broadcast 根本去唔到 Fa0/1。
- 🎯 **Review Q34**：ARP cache 空 → **sends an ARP request as a broadcast to all hosts in the local network（C）**。
- 🎯 **Review Q10**：一個 hub 上面嘅 hosts 冇 gateway 都 ping 到 → **the hosts are all in one network, so default gateway information is not needed（B）**。

### 4.5 常見失分位
- 話 DHCP 俾 gateway 嘅 MAC —— DHCP 只俾 gateway 嘅 **IP**，MAC 要靠 ARP。
- ARP request 嘅 destination MAC 留空或者寫 target 嘅 MAC —— 一定係 **FF-FF-FF-FF-FF-FF**。
- ARP reply 寫成 broadcast —— reply 係 **unicast**。
- 唔同 network 都直接 ARP destination —— router 會 discard 個 broadcast，永遠冇 reply。
- Subnet 咗仲淨係睇 classful N part：Q39 嘅 192.168.10.34 /27 同 192.168.10.134 /27 classful 一樣，但 subnet 係 **.32 vs .128** → 唔同 network → 要經 gateway。
- Router 有 next hop 都 ARP 最終 destination。

---

## 5. NAT translation table

> 🗣️ 教授：「When we go out, which address we change? … Source … Private to public. When we come in … Destination … Public to private.」（8 Oct）

### 5.1 教授嘅步驟
1. 搵 **NAT router = the last router before the ISP**；佢 keep 一個 **NAT table**（private IP ↔ public IP）。
2. **Outbound**（inside → Internet）：改 **source IP**，private → public；destination 唔郁。
3. **Inbound**（reply 返嚟）：改 **destination IP**，public → private；source 唔郁。
4. 外面個 server 只見過 public IP → reply 嘅 destination 一定係 **public IP**。
5. 呢個係 IP 喺途中**唯一**會改嘅情況；MAC 照樣每部 router 換（§3）。

### 5.2 Worked example：Slide 28（client 10.1.1.1 → www.cisco.com 170.1.1.1）

| NAT table：Private IP | Public IP |
|---|---|
| 10.1.1.1 | 200.1.1.1 |

| Leg | Source IP | Destination IP | NAT 做咗咩 |
|---|---|---|---|
| Client → NAT router（inside） | 10.1.1.1 | 170.1.1.1 | – |
| NAT router → server（outside） | **200.1.1.1** | 170.1.1.1 | source：private → public |
| Server → NAT router（outside） | 170.1.1.1 | **200.1.1.1** | – |
| NAT router → client（inside） | 170.1.1.1 | **10.1.1.1** | destination：public → private |

堂上版本（8 Oct，§2a 嗰幅圖）：PC1 **192.168.1.2**（香港）送去 PC100 **200.3.4.6**（UK）。冇 NAT 嘅話 ISP 會 **discard**（source 係 private）；有 NAT 就由 **router C**（last router before the ISP）將 source 換做佢向 ISP 買返嚟嘅 public IP。

**認出邊個係 private（slide 26）：**

| Class | Private range | 數量 |
|---|---|---|
| A | 10.0.0.0 | 1 個 Class A network |
| B | 172.16.0.0 – 172.31.0.0 | 16 個 Class B networks |
| C | 192.168.0.0 – 192.168.255.0 | 256 個 Class C networks |

⚠️ 陷阱：**PAT**（one public → 約 4,000 private，用 port）係 NAT 嘅 "next level"，教授話堂上冇時間教 —— 識個概念就夠。

🎯 Review Q29：public IP addresses **must be unique across the entire Internet（B）**。

### 5.3 常見失分位
- 倒轉：出去改 destination、返嚟改 source。
- Reply 嘅 destination 寫咗 PC 嘅 private IP —— 對方只知 public IP。
- 以為每部 router 都做 NAT —— 只係 last router before the ISP。
- 以為 NAT 之後 MAC 唔使換 —— MAC 照換。

---

## 6. 成個 sending process（教授：「I am going to test」）

> 🗣️ 教授：「So this is the process of sending data. Is that clear? … So remember that. I am going to test.」（17 Nov）

### 6.1 教授嘅步驟（6 個 addresses = IP、MAC、port × sender、receiver）
1. **Source MAC** ← 自己個 **NIC**。
2. **Source IP + subnet mask + default gateway + DNS server**（"four things"）← **DHCP**：Discover（broadcast）→ Offer（unicast）→ Request（broadcast）→ Ack（unicast）。Servers 就用 static。
3. **Ports**：client application 攞一個 **dynamic source port**（e.g. 50,000 / 49152）；destination port = server 嘅 **well-known port**（e.g. HTTP 80）。
4. **Destination IP** ← **DNS**：將 domain name 送去 DNS server（佢個 IP 係 DHCP 俾）→ 本地搵唔到就 ISP DNS → root → top-level domain（.com）→ 目的地嘅 DNS → 答案沿路返嚟。
5. **Destination MAC** ← **ARP**：先 **compare N part** —— same network 就 ARP destination；different 就 ARP **default gateway**（§4）。ARP table 有就唔使問。
6. **Three-way handshake**（TCP）：SYN（ISN x）→ SYN + ACK（ISN y、ACK x + 1）→ ACK（y + 1）。同意三樣嘢：**initial sequence numbers、port numbers、initial window size**。**仲未 send data**。
7. **Send data**：segments 帶 SEQ；每送一個就 copy 入 **retransmission queue** + 開 **timer**；receiver 回 **ACK（next expected）+ window size**；timer expire 就重送。

### 6.2 Worked example：PC1 開 browser 去 www.ust.hk（server 喺另一個 network）

| # | 要咩 | 結果（例） | 點攞 |
|---|---|---|---|
| 1 | Source MAC | MAC-1 | NIC |
| 2 | Source IP、mask、gateway、DNS | IP-1、255.255.255.0、GW-IP、DNS-IP | DHCP（Discover / Offer / Request / Ack） |
| 3 | Source port / destination port | 50,000 / 80 | Dynamic port（client）/ well-known port（server） |
| 4 | Destination IP | IP-2 | DNS request → DNS reply |
| 5 | Destination MAC | **Default gateway 嘅 MAC**（IP-1 同 IP-2 唔同 network） | ARP table → ARP request（broadcast）→ ARP reply（unicast） |
| 6 | 建立 connection | SYN → SYN + ACK → ACK | Three-way handshake |
| 7 | Data | Segments + ACKs | TCP（sequence numbers、ACK、window size、timer） |

### 6.3 Exam 答案模板（英文，照呢個結構寫）
1. "PC1 gets its source MAC address from its NIC."
2. "PC1 gets its IP address, subnet mask, default gateway and DNS server address from the DHCP server (Discover, Offer, Request, Ack)."
3. "The browser uses a dynamic source port (e.g. 50,000); the destination port is the web server's well-known port 80."
4. "PC1 sends a DNS request with the domain name www.ust.hk to its DNS server and receives the destination IP address."
5. "PC1 compares the network part of its IP address with the destination IP. They are different, so the destination MAC is the default gateway's MAC. If it is not in the ARP table, PC1 sends an ARP request (broadcast) for the gateway's IP and receives an ARP reply (unicast)."
6. "PC1 and the server establish a TCP connection with the three-way handshake (SYN, SYN-ACK, ACK) to agree the initial sequence numbers, port numbers and initial window size."
7. "PC1 sends the data in segments; the server acknowledges with the next expected sequence number and the window size."

🎯 Review Q20（DNS）、Q31 / Q33（DHCP）、Q38（Host B 要 configure **a unique host IP address、the subnet mask for the LAN、the default gateway address** —— MAC 唔使 configure，教授："We obtain MAC address from NIC"）。

### 6.4 常見失分位
- 先 ARP 後 DNS —— destination 一定 **IP first（DNS），then MAC（ARP）**。
- ARP 之前冇 compare N part。
- 話 DHCP 俾 MAC —— MAC 來自 NIC；DHCP 俾嘅係 four things。
- Handshake 入面已經 send data —— 教授："We have not started sending a data yet, only established"。
- 漏咗 ports（係 6 個 addresses，唔係 4 個）。
- Client 用 port 80 —— client 用 dynamic port，server 先用 80。

---

## 7. Port / IP / MAC table

> 🗣️ 教授：「Port numbers are useful to the sender or the receiver? … receiver」（5 Nov）

### 7.1 教授嘅步驟
1. 列晒 addresses：PC（IP-1、MAC-1；browser 1 = port 50,000、browser 2 = port 50,001）、UST web server（IP-2、MAC-2、port 80）、FB server（IP-3、MAC-3、port 80）。
2. **每個 client application 一個唔同嘅 dynamic port**；server 全部 connections 都用同一個 well-known port（80）。
3. Request：Port (S, D) = (client port, 80)；IP、MAC 都係 (PC, server)。
4. **Reply：Port、IP、MAC 嘅 S 同 D 全部對調**。
5. 收到 reply：de-encapsulate **MAC → IP → port**，destination port 決定交俾邊個 browser。
6. 層數：port = **transport layer（segment header）**；IP = **network layer（packet header）**；MAC = **data link layer（frame header）**。

### 7.2 Worked example：PC → UST web server / Facebook server（5 Nov 堂上題）

| Communication | Port (S, D) | IP (S, D) | MAC (S, D) |
|---|---|---|---|
| PC → UST | (50,000, 80) | (IP-1, IP-2) | (MAC-1, MAC-2) |
| PC → FB | (50,001, 80) | (IP-1, IP-3) | (MAC-1, MAC-3) |
| UST → PC | (80, **50,000**) | (IP-2, **IP-1**) | (MAC-2, **MAC-1**) |
| FB → PC | (80, **50,001**) | (IP-3, **IP-1**) | (MAC-3, **MAC-1**) |

兩個 replies 嘅 destination IP（IP-1）同 destination MAC（MAC-1）**一模一樣** → 只有 **destination port**（50,000 vs 50,001）分得到係 browser 1 定 browser 2。

![教授手寫：PC → UST / FB 同兩個 replies 嘅 Port、IP、MAC（圈住嘅 destination 只有 port 唔同）](../img/slides/M5s_ports_ip_mac.jpg)

⚠️ 陷阱：呢幅圖將三部機畫喺同一個 LAN。如果中間有 router，IP 同 ports 照樣由頭到尾唔變，但 MAC 要跟 §3 逐條 link 寫（第一段 destination MAC = default gateway）。

**Port ranges（識概念，數字教授話 "no need to memorize"）：** well-known = below 1024（servers，e.g. HTTP 80）；registered = 1024 – 49151；dynamic / private = 49152 – 65535（clients）。

🎯 Review Q21：port numbers 用嚟 **track different conversations crossing the network at the same time（D）**；Q16：**port numbers、sequence numbers、acknowledgment numbers（A、D、F）**；Q44：TCP 同 UDP 共通 = **uses port numbers + classified as a transport layer protocol（C、F）**。

### 7.3 常見失分位
- Reply 冇對調 port。
- 兩個 browser 用同一個 port。
- 話 port 對 sender 有用 —— 係 **receiver**（揀 application）。
- 以為 destination IP 或者 MAC 分到係邊個 browser。
- Q44 只揀 port numbers，漏咗 "transport layer protocol"。

---

## 8. TCP SEQ / ACK / window size 表

> 🗣️ 教授：「This is what I'm checking in the exam, by the way」（5 Nov）

> 🗣️ 教授：「I just put a box on top and box on the bottom, and I ask you guys to figure out what are those.」（10 Nov）

### 8.1 教授嘅規則
1. **SEQ** = "this is what we are sending"（呢個 segment 嘅編號）。
2. **ACK** = "please send me starting from that number" = 最後順序收到嗰個 **+ 1**（expectational / forward acknowledgement）。
3. **Window size** = 未收 ACK 前可以送幾多個；**由 receiver 決定**、每個 ACK 都帶住；receiver 忙就 slide down，得閒就 slide up。
4. **Ports 每個方向對調**（client 1028 → server 23；返嚟 23 → 1028）。
5. 對方下一個 SEQ = 你 ACK 嘅數；你嘅 ACK = 對方 SEQ + 佢送咗幾多個（window）。
6. Three-way handshake = SYN（seq x）→ SYN + ACK（seq y、ack x + 1）→ ACK（ack y + 1），交換 **ISNs、port numbers、initial window size**，未有 data。Slide 29 **唔係** handshake，係 "the middle of the data communication"。

### 8.2 Worked table 1：Slide 29（Telnet，window size = 1）

| Box | 方向 | Source port | Destination port | SEQ | ACK | Window |
|---|---|---|---|---|---|---|
| 上 | Client → Server | 1028 | 23 | 10 | 5 | 1 |
| 中 | Server → Client | 23 | 1028 | 5 | 11 | 1 |
| 下 | Client → Server | 1028 | 23 | 11 | 6 | 1（之後 receiver 可以改） |

**遮咗上下兩格，由中間格推（window 1）：**
- 上格：ports = 中間格對調（1028, 23）；SEQ = 中間 ACK − 1 = **10**；ACK = 中間 SEQ = **5**。
- 下格：ports 同上格；SEQ = 中間 ACK = **11**；ACK = 中間 SEQ + 1 = **6**。

**Window 唔同，ACK 就唔同：**

| 情況 | 對方送咗 | 下一個 ACK |
|---|---|---|
| ACK 5，window 1 | #5 | 6 |
| ACK 5，window 2 | #5、#6 | 7 |
| ACK 5，window 3 | #5、#6、#7 | 8 |
| SEQ 10，window 1 | #10 | 11 |
| SEQ 10，window 2 | #10、#11 | 12 |

> 🗣️ 教授：「Depending on the window size, the acknowledgement number will be different … So you have to be careful.」（5 Nov）

![Slide 29：TCP Sequence and Acknowledgment（"I sent # 10." / "I received # 10. now send #11."）](../img/slides/M5_seq_ack.jpg)

### 8.3 Worked table 2：Three-way handshake（Slide 12）

| # | 方向 | Flags | Source port | Destination port | SEQ | ACK |
|---|---|---|---|---|---|---|
| 1 | Browser → Server | SYN | 49152 | 80 | 200 | – |
| 2 | Server → Browser | SYN, ACK | 80 | 49152 | 1450 | 201 |
| 3 | Browser → Server | ACK | 49152 | 80 | 201 | 1451 |

![Slide 12：TCP connection establishment（SEQ 200 → ACK 201；SEQ 1450 → ACK 1451；port 49152 ↔ 80）](../img/slides/M5_handshake_ports.jpg)

[[trainer:tcp?type=handshake|🔌 練 SEQ / ACK]]

### 8.4 Worked table 3：Lost segment
教授自己個例子（window 3，#2 lost）：

| Step | Sender → Receiver | Receiver → Sender | 點解 |
|---|---|---|---|
| 1 | Send #1、#2、#3（**#2 lost**） | – | Receiver 只收到 #1、#3 |
| 2 | – | **ACK 2，window 1** | 要返 #2；只缺一個，所以 window 1 |
| 3 | Resend **#2 only** | – | – |
| 4 | – | **ACK 4**，window 由 receiver 再定 | 而家有齊 #1 – #3 → next = 4 |

Slide 18 版本（window 3，#3 lost）：send 1、2、3 → **ACK 3，window 2** → send 3、4 → **ACK 5，window 2** → send 5、6 → **ACK 7，window 2**。

Bytes 版本（slides 14 – 15，每個 segment 1500 bytes）：SEQ 1、SEQ 1501 → **ACK 3001**；SEQ 3001 lost、SEQ 4501 收到 → **ACK 3001，window 1500**。

![教授手寫："I miss you" 三個 segments 行唔同 path、亂咗次序 → 靠 sequence numbers 排返](../img/slides/M5s_i_miss_you.jpg)

⚠️ 陷阱：#2 lost 仲回 **ACK 4** = 錯（ACK 4 即係話 #1 – #3 全部收齊，sender 唔會再送 #2）。教授 3 Nov 專登問過係咪 ACK 4：唔係，係 ACK 2、window 1；補返 #2 之後先 ACK 4。ACK 一定係**第一個未收到**嘅編號。

🎯 Review Q16（A、D、F）、Q17（connection-oriented = **TCP negotiates a session for data transfer between hosts**）、Q24（retransmission → **transport layer**）。

### 8.5 常見失分位
- ACK = 收到嗰個 number（漏咗 + 1）。
- 唔睇 window size 就計 ACK。
- Lost segment 都 ACK 過咗個窿。
- 話 **sender** 決定 window size —— 係 **receiver**。
- 當 slide 29 係 three-way handshake。
- Reply 方向 ports 冇對調。

---

## 9. Valid host configuration：gateway → mask → IP

> 🗣️ 教授：「I might give you some IP addresses, and I might ask you which IP addresses are the valid [ones]」（26 Nov）

> 🗣️ 教授：「First, default gateway. Second, subnet mask. Third, [IP address].」（26 Nov）

### 9.1 教授嘅步驟（次序唔好亂）
1. **Default gateway（最易，好多時一步就答到）**：一定要係 host **自己 LAN 嗰個 router interface 嘅 IP**（exhibit 通常寫咗）。Switch 嘅 IP（只係 management）、router 另一邊嘅 interface、其他 router 全部 ✗。
2. **Subnet mask**：slash → magic table（**/28 = 24 + 4 → 4 個 1 → 255.255.255.240**）；要同 LAN 嘅 mask 一樣。
3. **IP address**：
   - 將 gateway 同候選 IP 嘅 interesting octet 寫 binary，按 mask 分 S / H，**H 全變 0** → network 要一樣（same N part）。
   - **唔可以係 network（H 全 0）或者 broadcast（H 全 1）**，亦唔好同 gateway / 其他 device 撞。

### 9.2 Worked example：🎯 Review Q42（Router1 LAN = 192.168.100.17 /28；switch = 192.168.100.18 /28）

Last octet（/28 → SSSS hhhh）：

| Decimal | Binary | H → 0 | 角色 |
|---|---|---|---|
| 16 | 0001 0000 | 16 | network address ❌ |
| 17 | 0001 0001 | 16 | Router1 interface = **default gateway** |
| 18 | 0001 0010 | 16 | switch management IP |
| 20 | 0001 0100 | 16 | ✅ valid host |
| 30 | 0001 1110 | 16 | ✅ 最後一個 usable |
| 31 | 0001 1111 | 16 | broadcast ❌ |
| 32 | 0010 0000 | 32 | 下一個 subnet ❌ |

| Option（IP / mask / gateway） | ① Gateway = .17？ | ② Mask = .240？ | ③ IP OK？ | 結果 |
|---|---|---|---|---|
| A：.19 / .248 / 192.16.1.2 | ✗ 唔喺 LAN | ✗ | ✓ | ✗ |
| **B：.20 / .240 / 192.168.100.17** | **✓** | **✓** | **✓** | **✓ 答案** |
| C：.21 / .248 / 192.168.100.18 | ✗ switch | ✗ | ✓ | ✗ |
| D：.22 / .240 / 10.1.1.5 | ✗ R2 去 ISP 嗰條 link | ✓ | ✓ | ✗ |
| E：.30 / .240 / 192.168.1.1 | ✗ R1 去 R2 嗰條 link | ✓ | ✓ | ✗ |
| F：.31 / .240 / 192.168.100.18 | ✗ switch | ✓ | ✗ broadcast | ✗ |

（Options 嘅 IP 全部係 192.168.100.x；mask .240 / .248 即 255.255.255.240 / 255.255.255.248。）

### 9.3 Worked example：🎯 Review Q47（Host A ping 到 Host B，但 ping 唔到 R3 172.16.3.2）
Host A ipconfig：IP 172.16.1.2、mask 255.255.255.0、gateway **172.16.3.1**；R1 喺 Host A 個 LAN（172.16.1.0 /24）嘅 interface = **172.16.1.1**。

| Check | Host A 而家 | 應該係 | 結果 |
|---|---|---|---|
| ① Default gateway | 172.16.3.1（R2 去 R3 嗰邊） | **172.16.1.1** | **✗ → 答案 C** |
| ② Subnet mask | 255.255.255.0 | /24 = 255.255.255.0 | ✓ |
| ③ IP address | 172.16.1.2 | N part 172.16.1，同 R1 一樣；唔係 .0 / .255 | ✓ |

點解 symptoms 咁：A ↔ B 同一個 network，唔使 gateway → ping 到；去 R3 要經 gateway，但 172.16.3.1 唔喺 A 個 LAN → ping 唔到。

**Bonus（同一個 binary 技巧）：** 🎯 Review Q43：172.16.192.166，mask 255.255.255.248（/29）→ 166 = **10100 110** → H 變 0 = **10100 000 = 160** → **172.16.192.160（D）**；broadcast .167，usable .161 – .166。

[[trainer:subnet?type=validHost|🧮 練 valid configuration]]

### 9.4 常見失分位
- 一開始就計 IP（最難）—— 教授：先 check gateway（最易）。
- 揀 switch IP 做 gateway（Q42 C、F）。
- 揀 router 另一邊 / 另一部 router 嘅 interface（Q42 D、E；Q47 嘅 172.16.3.1）。
- /28 寫咗 248。
- 當 broadcast（.31）係 host（Q42 F）。
- 淨係比 classful N part —— Q42 全部 options 都係 192.168.100.x，一定要用 mask 拆 S / H。

---

## 10. 答題寫法：唔好冤枉失分

> 🗣️ 教授：「You have to specifically write which one is X … Otherwise, when we grade it, we might miss your answer.」（12 Nov）

### 10.1 教授嘅要求
1. **逐步寫**：broadcast domains → bits（寫明 "borrow 3 bits"）→ mask（dotted + /n）→ subnet table → assignment。教授話 "Better entire table"。
2. **寫明符號**：address 上面標 N.N.N.H；用 X 簡寫就寫 "X = 192.168.10"；寫清楚 N / S / H 點分。
3. **Decimal**：network、broadcast、mask 全部寫 decimal，binary 只係 working（"Write in decimal … Not binary"，22 Oct）。
4. **跟佢嘅 table 格式**：S.N# / network address / host range / broadcast address；IP (S, D)、MAC (S, D)、Port (S, D) 每條 link 一行。
5. **幅圖**：每個 interface 隔籬寫 address + 箭咀；router-to-router links 唔好漏；寫埋 mask 同每部 PC 嘅 default gateway。
6. **一句講原因**，用佢嘅 keywords（N part、default gateway、broadcast、NAT table、next expected……）。
7. **Double-check**：冇 .0 / .255 / subnet network / subnet broadcast 落咗 interface；冇 256；IPs needed 有冇計 router。

### 10.2 直接用得嘅英文句子

| 情境 | 寫呢句 |
|---|---|
| Bits to borrow | "There are 8 broadcast domains, so at least 8 subnets are needed: 2^3 = 8, so borrow 3 bits. The largest LAN needs 2 PCs + 1 router interface = 3 IPs, and 2^5 − 2 = 30 ≥ 3. Mask = 255.255.255.224 (/27)." |
| Router 改咩 | "The router does not change the source and destination IP addresses; it changes both the source and destination MAC addresses." |
| ARP across networks | "192.168.10.2 and 192.168.11.2 are in different networks, so PC1 sends an ARP request (broadcast FF-FF-FF-FF-FF-FF) for its default gateway 192.168.10.1 and uses the gateway's MAC as the destination MAC." |
| NAT | "On the way out, the NAT router changes the source IP from private 10.1.1.1 to public 200.1.1.1; on the way in, it changes the destination IP from public 200.1.1.1 back to private 10.1.1.1 using the NAT table." |
| SEQ / ACK | "ACK 11 means the receiver has received segment 10 and asks for segment 11 next, so the window size is 1." |
| Valid config | "The default gateway must be the router interface on Host A's LAN, 192.168.100.17. /28 = 255.255.255.240. 20 = 0001 0100, so its network is 192.168.100.16, the same as the gateway, and it is not the network (.16) or broadcast (.31) address." |

### 10.3 常見失分位
- 答案啱但 marker 跟唔到你寫法（冇寫 X 係咩、冇寫 borrow 幾多 bits）。
- 淨係寫 binary。
- 淨係寫 min / max 兩個數，冇 table、冇 working。
- 幅圖啲 address 擺得太遠，唔知屬於邊個 interface。
- 冇 double-check，assign 咗 network / broadcast address 都唔知。

---

## ✅ 考前自我檢查

- [ ] 1 分鐘內默寫到 magic table（128…1、128 / 192 / 224 / 240 / 248 / 252 / 254 / 255、A / B / C range + 0 / 10 / 110）
- [ ] 一眼數到 broadcast domains（包埋 router-to-router links）
- [ ] 由 192.168.1.0 開始 classful 填晒成幅圖：router = .1、冇 .0 / .255、冇漏 interface
- [ ] 計到 min S（2^S ≥ domains）同 max S（2^H − 2 ≥ PCs + 1）
- [ ] 1 分鐘砌好 /27 subnet table（network / host range / broadcast，寫 decimal）
- [ ] 逐條 link 寫到 IP (S, D) + MAC (S, D)，知道 MAC 換幾多次 = routers 數目
- [ ] 講到 PC ARP 邊個（same N part vs default gateway）同 router ARP 邊個（next hop vs N/A）
- [ ] NAT：outbound 換 source（private → public）；inbound 換 destination（public → private）
- [ ] 背到 sending process 7 步（NIC → DHCP → ports → DNS → ARP → 3-way handshake → data）
- [ ] Port / IP / MAC table：reply 全部對調；只有 destination port 分到 browser
- [ ] SEQ / ACK：ACK = next expected；window 影響 ACK；lost segment 要 ACK 第一個缺嘅
- [ ] Valid configuration：gateway → mask → IP（binary 拆 S / H，唔係 network / broadcast）
