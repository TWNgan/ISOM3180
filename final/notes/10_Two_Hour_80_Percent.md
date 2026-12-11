# ⏱️ 2 小時 80 分衝刺（淨係溫最高回報嘅嘢）

> 時間唔夠就**淨係讀呢一頁**，由上而下跟住個鐘做。每個 block 都有 **🧪 自測**：自己喺紙上計 / 答完先撳「睇答案」。其他頁（M4 / M5 / M6 筆記）係用嚟查嘅，今晚唔使由頭讀。
>
> 點解揀呢啲：Final 分兩份 —— **MC（Quiz 22%）+ Short answer（Final 28%）**。Short answer 幾乎全部係 **subnetting + 幅圖填 IP + 填表**；官方 47 題 review 入面 **M4 佔 25 題、M6 13 題、M5 9 題**。呢頁 cover 晒呢啲，冇人保證到分數，但呢度係分數最集中嘅地方。

## ⏰ 時間表（120 分鐘）

| 時間 | Block | 做咩 | 攞邊啲分 |
|---|---|---|---|
| 0:00 – 0:10 | **① Magic table** | 背 + 喺紙上**默寫 3 次** | 所有計數題嘅基礎 |
| 0:10 – 0:40 | **② Subnetting 6 招** | 讀步驟 → 做自測 | Short answer 大分 + MC 13 題 |
| 0:40 – 1:00 | **③ 幅圖填 IP + valid config** | 跟 recipe 做一幅 | Short answer 大分 |
| 1:00 – 1:20 | **④ M4 十條** | 讀 + 自測 | MC 最多題（25 / 47） |
| 1:20 – 1:35 | **⑤ M5 七條** | 讀 + SEQ / ACK 自測 | MC + 填 TCP 表 |
| 1:35 – 1:55 | **⑥ 實戰** | 做官方 47 題（互動），錯嘅睇解釋 | 驗收 |
| 1:55 – 2:00 | **⑦ 考場 protocol** | 讀一次 | 唔好冤枉失分 |

**唔使溫（直接跳過）：** routing protocol 名（RIP / EIGRP / BGP 邊個係乜）、RIP 30 秒 timer、ACL、PAT、去 ISP 嘅 static route、背 port number 表（常見嗰幾個識就夠）、**IPv6（M7 唔考）**。

> 只得 1 小時？做 **① → ② → ③ → ⑥**。

---

## ① Magic table（10 分鐘）—— 入場第一件事寫低佢

> 🗣️ 教授：「The first thing when I say start the exam, **before reading one single question**, you have to complete the table by yourself. **You cannot bring it.**」

| Bit（左→右） | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Value** | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| **Mask octet（借 n bits）** | 128 | 192 | 224 | 240 | 248 | 252 | 254 | 255 |

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| **2ⁿ（subnets）** | 2 | 4 | 8 | 16 | 32 | 64 | 128 | 256 | 512 | 1024 |
| **2ⁿ − 2（hosts）** | 0 | 2 | 6 | 14 | 30 | 62 | 126 | 254 | 510 | 1022 |

| Class | 1st octet | Default mask | 格式 | 記住 |
|---|---|---|---|---|
| **A** | 1 – 126 | 255.0.0.0 /8 | N.H.H.H | **hosts 最多**（Q27）；**127 = loopback**，屬 Class A 範圍（Q28） |
| **B** | 128 – 191 | 255.255.0.0 /16 | N.N.H.H | |
| **C** | 192 – 223 | 255.255.255.0 /24 | N.N.N.H | **networks 最多**（Q26）；254 hosts（Q35） |

- **兩條 formula：Subnets = 2ⁿ（唔減 2！）；Usable hosts = 2ʰ − 2**（n = 借咗嘅 bits、h = 剩低嘅 host bits）。
- **Network address** = host bits 全 0；**broadcast** = host bits 全 1 → **永遠唔可以俾 interface**（教授講咗 "101 times"）。
- **Private**：10.x.x.x · 172.16 – 172.31.x.x · 192.168.x.x（上網要 NAT）。
- **/n → mask 秒殺**：/n 減 8、16 或 24，剩低嘅數 = 喺邊一格。/27 = 24 + **3** → 第 3 格 = **224** → 255.255.255.224。/20 = 16 + **4** → 255.255.**240**.0。
- **Block size = 256 − mask 嗰個 octet**（.224 → 32；.240 → 16；.248 → 8；.252 → 4）。

### 🧪 自測 ①

1. 150.10.5.1 用 default mask：Class？mask？network？broadcast？
2. 寫出 /26、/20、/23、/30 嘅 dotted mask。

<details class="ans"><summary>👀 睇答案</summary>

1. 150 喺 128 – 191 → **Class B**，**255.255.0.0**，network **150.10.0.0**，broadcast **150.10.255.255**。（同 Q15：172.32.65.13 default mask → **172.32.0.0**；留意 172.32 唔係 private！）
2. /26 = 24 + 2 → **255.255.255.192**；/20 = 16 + 4 → **255.255.240.0**；/23 = 16 + 7 → **255.255.254.0**；/30 = 24 + 6 → **255.255.255.252**。

</details>

---

## ② Subnetting 6 招（30 分鐘）—— 幾乎所有計數題都係呢 6 款

### 招 1：Borrow n bits → mask、subnets、hosts
1. Mask：喺 default mask 之後**由左邊**加 n 個 1（查 magic table）。
2. Subnets = **2ⁿ**；hosts = **2ʰ − 2**（h = 原本 host bits − n）。

例：192.168.35.0 /28 → Class C 借 **4** → 255.255.255.240 → **16 subnets、14 hosts**（**Q40**）。192.168.4.0 用 .224 → 借 3 → h = 5 → **30 hosts**（**Q14**）。

### 招 2：要 X 個 subnets → 揀 mask
**最細 n 令 2ⁿ ≥ X**（"maximize hosts" 都係用呢個最細 n）。

例：**Q11** Class B 要 100 subnets → 2⁶ = 64 ✗、2⁷ = 128 ✓ → n = 7 → 16 + 7 = /23 → **255.255.254.0**。

### 招 3：每個 subnet 要 Y 個 hosts → 揀 mask
**最細 h 令 2ʰ − 2 ≥ Y**，mask = 32 − h。⚠️ **LAN 要計埋 router interface**：10 PCs = **11** 個 IPs（教授："a **common mistake** you guys do on the exam"）。

例：**Q12** 27 hosts → 2⁵ − 2 = 30 ✓ → h = 5 → /27 → **255.255.255.224**。**Q13** 14 hosts → h = 4 → **255.255.255.240**。**Q41** router-to-router link 要 2 個 → h = 2 → **255.255.255.252**。**Q36** 254 hosts → h = 8 → **255.255.255.0**。

### 招 4：個 IP 屬於邊個 subnet？network / broadcast / range
1. 搵 **interesting octet**（mask 唔係 255 / 0 嗰格）→ **block size = 256 − 嗰格**。
2. 搵 **≤ IP 嗰格數值嘅最大 block 倍數** = **network**。
3. **下一個 network − 1 = broadcast**；中間 = host range。

例：**Q43** 172.16.192.166，mask .248 → block 8 → 8 × 20 = **160** ≤ 166 → network **172.16.192.160**、broadcast .167、hosts .161 – .166。
例：192.5.12.135 /27 → block 32 → **128** → network 192.5.12.128、broadcast .159。

> 想用 binary（教授叫 **ANDing**）都得：166 = 10100**110**，/29 → 最後 3 bits 變 0 → 10100**000** = 160。

### 招 5：Minimum / maximum bits to borrow
1. **Min n**：2ⁿ ≥ 要嘅 subnets（同招 2）。
2. **Min h**：2ʰ − 2 ≥ 最大 subnet 要嘅 hosts（同招 3）。
3. **Max n = 原本 host bits − min h**（Class C 8、B 16、A 24）。如果 min n > max n → 呢個 network 唔夠用。
4. 一題有幾個部門 = **同一個 network**：subnets **加埋**、hosts 跟**最大**嗰個。

例（題庫 Q3）：178.13.0.0（Class B）要 40 + 24 + 15 = **79** subnets、最大 220 hosts → min n = **7**（128 ≥ 79）；min h = 8（254 ≥ 220）→ max n = 16 − 8 = **8**。

### 招 6：寫 subnet table
格式（照抄）：**S.N# | Network address | Host range | Broadcast address**，每行加 block size；network +1 = 第一個 host、broadcast −1 = 最後一個 host。

例：192.15.22.0 借 4（.240，block 16）：

| S.N# | Network | Host range | Broadcast |
|---|---|---|---|
| 0 | 192.15.22.0 | .1 – .14 | .15 |
| 1 | 192.15.22.16 | .17 – .30 | .31 |
| 2 | 192.15.22.32 | .33 – .46 | .47 |
| … | 每行 + 16 | | |

⚠️ **Class B 嘅 block 可能喺第 3 個 octet**：130.12.0.0 借 6 → 255.255.**252**.0 → block **4**（第 3 octet）→ subnet 0 = 130.12.0.0、hosts 130.12.0.1 – 130.12.**3.254**、broadcast 130.12.**3.255**；subnet 1 = 130.12.4.0。
⚠️ 借 10 → 255.255.255.192 → block 64（第 4 octet）→ 130.12.0.0、.64、.128、.192，**之後係 130.12.1.0**（冇 .256 呢回事）。

⚠️ **Class B 可以用嘅 mask** 一定係 255.255.x.x 而且比 /16 長（**Q45**：255.255.255.240 ✓、255.255.192.0 ✓）。

[[trainer:subnet?type=borrow|🧮 練招 1]] [[trainer:subnet?type=which|🧮 練招 4]] [[trainer:subnet?type=minmax|🧮 練招 5]] [[trainer:subnet?type=table|🧮 練招 6]]

### 🧪 自測 ②（紙筆計，唔准用計數機）

1. Class C 借 3 bits：mask、subnets、hosts？
2. Class C 要 5 個 subnets，maximize hosts：mask？
3. 一個 LAN 有 20 部 PCs，揀最少浪費嘅 mask？
4. 192.168.1.77 /28：network、broadcast、host range？
5. 172.16.0.0 要 50 個 subnets、每個最多 500 hosts：min / max bits？兩個 mask？
6. 200.1.1.0 借 2 bits：寫晒 subnet table。

<details class="ans"><summary>👀 睇答案</summary>

1. **255.255.255.224（/27）**，2³ = **8** subnets，2⁵ − 2 = **30** hosts。
2. 2² = 4 ✗、2³ = 8 ✓ → n = 3 → **255.255.255.224**。
3. 20 PCs **+ 1 router = 21** → 2⁵ − 2 = 30 ✓ → **255.255.255.224（/27）**。（如果漏咗 router 都係 /27，但考試數字通常專登卡住，例如 14 PCs + 1 = 15 → 要 /27 唔係 /28！）
4. Block 16 → 16 × 4 = **64** → network **192.168.1.64**、broadcast **192.168.1.79**、hosts **.65 – .78**。
5. Min n：2⁶ = 64 ≥ 50 → **6**；min h：2⁹ − 2 = 510 ≥ 500 → h = 9 → max n = 16 − 9 = **7**。Mask：**255.255.252.0（/22）** 或 **255.255.254.0（/23）**。
6. Block 64：

| S.N# | Network | Host range | Broadcast |
|---|---|---|---|
| 0 | 200.1.1.0 | .1 – .62 | .63 |
| 1 | 200.1.1.64 | .65 – .126 | .127 |
| 2 | 200.1.1.128 | .129 – .190 | .191 |
| 3 | 200.1.1.192 | .193 – .254 | .255 |

</details>

---

## ③ 幅圖填 IP + valid configuration（20 分鐘）

> 🗣️ 教授：「I am going to give you guys a diagram… you have to **assign addresses everywhere**.」—— 會比堂上 "much more complex"，但步驟一模一樣。

### Recipe（8 步，照寫出嚟就有 method marks）
1. **數 broadcast domains** = 每個 router LAN interface **+ 每條 router-to-router link**（switch / hub 唔分 domain）。
2. **Min n**：2ⁿ ≥ domains。
3. **最大 LAN 要幾多 IPs** = PCs **+ 1（router）**；link = 2。
4. **Min h**：2ʰ − 2 ≥ 最大 IPs → **max n** = host bits − h。
5. 揀 n（"maximize hosts" / 冇講 → **min n**；"maximize subnets" → max n）→ **mask（dotted + /n）**。
6. 寫 **subnet table**。
7. **一個 domain 一個 subnet**，由 subnet 0 開始順序派：**router LAN interface = 第一個 usable**，PCs 跟住；**link：第一部 router 第一個 usable、第二部第二個**。
8. 寫埋 **mask（全部一樣）** 同每部 PC 嘅 **default gateway = 自己 LAN 嘅 router interface**。最後 check：冇 network / broadcast address、冇漏 interface。

> **Classful 版本**（冇叫你 subnet）：每個 domain 用一個新 network —— 192.168.**1**.0、192.168.**2**.0、192.168.**3**.0…，mask 255.255.255.0，router = .1、PCs = .2、.3…。起點 192.168.1.0 本身係 network address，唔可以派！

### Worked example（教授堂上題）：192.168.10.0、4 部 router
A 有兩個 LANs（各 2 PCs）；B、C、D 各一個 LAN（2 PCs）；links A – B、B – C、C – D。

- Domains = 5 LANs + 3 links = **8** → 2³ = 8 → **n = 3**。最大 LAN = 2 + 1 = 3 IPs → h = 3 夠 → max n = 5。用 n = 3 → **255.255.255.224（/27）**，block 32、每個 30 hosts。

| S.N# | Domain | Network | Router | 其他 | PC gateway |
|---|---|---|---|---|---|
| 0 | A LAN 1 | .0 | A = .1 | PC1 .2、PC2 .3 | .1 |
| 1 | A LAN 2 | .32 | A = .33 | PC3 .34、PC4 .35 | .33 |
| 2 | A – B link | .64 | A = .65 | B = .66 | – |
| 3 | B LAN | .96 | B = .97 | PC5 .98、PC6 .99 | .97 |
| 4 | B – C link | .128 | B = .129 | C = .130 | – |
| 5 | C LAN | .160 | C = .161 | PC7 .162、PC8 .163 | .161 |
| 6 | C – D link | .192 | C = .193 | D = .194 | – |
| 7 | D LAN | .224 | D = .225 | PC9 .226、PC10 .227 | .225 |

（全部 = 192.168.10.x，考試用簡寫要寫明 "X = 192.168.10"。）

**最常見失分：** ① 派咗 subnet 嘅 network / broadcast（.32、.63、.64、.95…）② 漏 router-to-router link ③ 下一個 domain 接住數（.4）而唔係跳去下一個 subnet ④ hosts 冇 +1 router ⑤ 唔同 interface 用唔同 mask。

### Valid host configuration（Q42 / Q47 款）—— 次序：**gateway → mask → IP**
1. **Default gateway** 一定 = host **自己 LAN 嗰個 router interface**（switch IP ✗、router 另一邊 ✗）。好多時一步剔晒。
2. **Mask** 要同 LAN 一樣（/28 = **.240**，唔係 .248）。
3. **IP**：同 gateway 同一個 subnet（用招 4），而且唔係 network / broadcast。

例 **Q42**：Router1 LAN = 192.168.100.17 /28 → block 16 → subnet .16 – .31 → 答案 **IP .20 / mask .240 / gateway .17**。
例 **Q47**：A ping 到 B（同一個 LAN）但 ping 唔到 R3 → **default gateway 錯**。**Q10**：全部 hosts 喺同一個 network → 冇 gateway 都通。

[[trainer:assign?mode=subnet|🗺️ 做一幅 subnet 填 IP]] [[trainer:subnet?type=validHost|🧮 練 valid config]]

### 🧪 自測 ③
用 **192.168.5.0** 填 IP：R1 有 LAN1（10 PCs）；R1 – R2 一條 link；R2 有 LAN2（12 PCs）同 LAN3（5 PCs）。Maximize hosts。

<details class="ans"><summary>👀 睇答案</summary>

- Domains = 3 LANs + 1 link = **4** → 2² = 4 ✓ → **min n = 2**。
- 最大 LAN = 12 + 1 = **13** IPs → 2⁴ − 2 = 14 ✓ → h = 4 → **max n = 4**。
- Maximize hosts → n = 2 → **255.255.255.192（/26）**，block 64、62 hosts。

| Domain | Network | Router | 其他 | Gateway |
|---|---|---|---|---|
| LAN1 | 192.168.5.0 | R1 = .1 | PCs .2 – .11 | .1 |
| R1 – R2 | 192.168.5.64 | R1 = .65 | R2 = .66 | – |
| LAN2 | 192.168.5.128 | R2 = .129 | PCs .130 – .141 | .129 |
| LAN3 | 192.168.5.192 | R2 = .193 | PCs .194 – .198 | .193 |

如果題目話 "maximize subnets" → n = 4 → **255.255.255.240（/28）**（14 hosts ≥ 13 ✓）。

</details>

---

## ④ M4 十條（20 分鐘）

1. **Router 轉發：IP 唔變，MAC（source + destination）每個 hop 都換**（**Q1** = "Layer 2 source and destination address"）。Source MAC = router **送出**嗰個 interface；destination MAC = 呢條 link 對面。**MAC 換幾多次 = 經過幾多部 router**。（**Q39**：R5 送俾 Host B → source MAC = R5 LAN interface、destination IP = Host B。）
2. **ARP（IP → MAC）**：先比 network part —— **同一個 network → ARP 目的地本身；唔同 → ARP default gateway**（**Q46**：ping router 另一邊都係攞到近自己嗰個 interface 嘅 MAC）。**Request = broadcast（FF-FF-FF-FF-FF-FF）、reply = unicast**（**Q34**），結果存 ARP cache。
3. **Default gateway** = 自己 LAN 嘅 router interface，係 **Layer 3** device（**Q7**）。
4. **Router vs switch**：

| | Router | Switch |
|---|---|---|
| Layer | **3** | **2** |
| 用咩決定 | **IP address**、routing table | **MAC address**、MAC table（**Q6**） |
| Broadcast | **唔 forward** → 分隔 broadcast domains（**Q5**、**Q8**） | flood 晒 |
| 唔識個目的地 | **discard** | **flood** |

   **Q4**：要上 Internet / 連兩個 networks → 用 **router**（唔係 Layer 2 switch）。
5. **Routing**：目的 = **find paths from one network to another**（**Q2**）；router 用 **destination IP 對 routing table**（**Q3**）。Table：**C = connected、R = learned by RIP**。**Metric**：RIP = **hop count（越少越好）**；EIGRP = **bandwidth（越大越好，睇條 path 最慢嗰條 link）**。
6. **IP = connectionless、best-effort**：**冇 acknowledgment**（**Q25**）。
7. **NAT**（last router before the ISP）：出去改 **source**（private → public）；返嚟改 **destination**（public → private）。呢個係 IP 中途**唯一**會變嘅情況。Public IP **must be unique across the entire Internet**（**Q29**）。
8. **DHCP** 派**四樣嘢：IP、subnet mask、default gateway、DNS server**；**DORA** = Discover（broadcast）→ Offer → Request → Ack。Clients 用 DHCP（"Obtain an IP address automatically"，**Q31**、**Q33**），**servers 用 static**（**Q30**）。
9. **DNS**：**host name → IP address**（**Q20**），port 53。
10. Host 一定要 configure：**unique IP、subnet mask、default gateway**（**Q38**）—— **MAC 唔使，嚟自 NIC**。

### 🗣️ 「I am going to test」：成個 sending process（7 步，次序要啱）
PC1 開 browser 去 www.ust.hk（另一個 network）：

1. **Source MAC** ← NIC。
2. **IP、mask、gateway、DNS server** ← **DHCP**（DORA）。
3. **Ports**：source = dynamic port（e.g. 50000）、destination = well-known **80**。
4. **Destination IP** ← **DNS**（先 DNS！）。
5. **Destination MAC** ← **ARP**：唔同 network → 攞 **default gateway 嘅 MAC**。
6. **Three-way handshake**（SYN → SYN-ACK → ACK）—— **仲未 send data**。
7. **Send data**：segments + SEQ；receiver 回 ACK + window size；冇 ACK 就 retransmit。

> 英文模板：*"PC1 gets its MAC from the NIC, and its IP address, subnet mask, default gateway and DNS server from DHCP. It uses a dynamic source port and destination port 80. It sends a DNS request to get the server's IP. Because the server is on a different network, it ARPs for the default gateway's MAC. It then sets up a TCP connection with the three-way handshake and sends the data in segments."*

### 🧪 自測 ④
1. PC 192.168.1.10 /24（gateway .1）ping 192.168.2.20：ARP 邊個 IP？ping 192.168.1.30 呢？
2. PC – R1 – R2 – R3 – PC：MAC 換幾多次？IP 換幾多次（冇 NAT）？
3. PC 192.168.1.5 經 NAT（public 203.0.113.9）去 8.8.8.8：出去個 packet 嘅 source IP？返嚟去到 NAT router 嘅 destination IP？
4. 邊樣嘢 DHCP **唔會**俾你？

<details class="ans"><summary>👀 睇答案</summary>

1. 唔同 network → ARP **192.168.1.1（gateway）**；同一個 network → 直接 ARP **192.168.1.30**。
2. MAC 換 **3 次**（= 3 部 router）；IP **0 次**。
3. 出去：source = **203.0.113.9**（destination 8.8.8.8 唔郁）；返嚟：destination = **203.0.113.9** → NAT 改返做 **192.168.1.5**。
4. **MAC address**（嚟自 NIC）。

</details>

---

## ⑤ M5 七條（15 分鐘）

1. **TCP vs UDP**：

| | TCP | UDP |
|---|---|---|
| Connection | **Connection-oriented** = **negotiates a session**（**Q17**），three-way handshake | **Connectionless** |
| Reliability | ACK、sequence numbers、retransmission | **No guaranteed delivery**；reliability 靠 **application layer**（**Q22**） |
| Flow control | **Windowing** | 冇（**Q19** = UDP, connectionless） |
| 例子 | HTTP 80、FTP（**Q18** = TCP）、SMTP 25、Telnet 23 | DNS 53、DHCP 67/68、TFTP、VoIP / video |
| 共通 | **Port numbers + transport layer protocol**（**Q44**） | |

2. **Transport layer** 負責 reliable、connection-oriented 傳送（**Q23**）同 **retransmission**（**Q24**）；用 **port numbers、sequence numbers、acknowledgment numbers** 管理 data streams（**Q16**）。
3. **Port numbers** = **track different conversations at the same time**（**Q21**）。Well-known **0 – 1023**（server）、registered 1024 – 49151、dynamic **49152 – 65535**（client）。**Reply 時 source / destination port 對調**。
4. **Three-way handshake**：SYN（SEQ **x**）→ SYN-ACK（SEQ **y**、ACK **x + 1**）→ ACK（SEQ x + 1、ACK **y + 1**）。交換：**initial SEQ numbers、port numbers、initial window size**。
5. **ACK = 下一個想收嘅編號**（expectational）：收到 #10 → ACK **11**；bytes 版：SEQ 1000 + 500 bytes → ACK **1500**。
6. **Window size** = 未收 ACK 前可以送幾多；**receiver 決定**，每個 ACK 帶住；dynamic sliding window = **flow control**。
7. **Segment 唔見**：ACK = **第一個未收到**嘅編號（window 3、#2 lost → **ACK 2**，唔係 ACK 4）。

### 🗣️ 「This is what I'm checking in the exam」：Slide 29 遮格題
中間格（server → client）：port **23 → 1028**、SEQ **5**、ACK **11**、window 1。上下兩格被遮：

| 格 | Ports | SEQ | ACK | 點推 |
|---|---|---|---|---|
| 上（client → server） | 1028 → 23 | **10** | **5** | ports 對調；SEQ = 中間 ACK − 1；ACK = 中間 SEQ |
| 下（client → server） | 1028 → 23 | **11** | **6** | SEQ = 中間 ACK；ACK = 中間 SEQ + 1 |

⚠️ Window 唔係 1 就唔同：window 2 → 對方送咗 #5、#6 → 下一個 ACK = **7**。

[[trainer:tcp?type=handshake|🔌 練 handshake]] [[trainer:tcp?type=ack|🔌 練 ACK number]]

### 🧪 自測 ⑤
1. Browser（port 49152）SYN SEQ = 300；server（port 80）揀 ISN 800。寫晒三步嘅 ports、SEQ、ACK。
2. Window 3，sender 送 #7、#8、#9，#8 唔見咗：receiver 回咩 ACK？
3. 邊個決定 window size？

<details class="ans"><summary>👀 睇答案</summary>

1. ① 49152 → 80、SYN、SEQ **300** ② 80 → 49152、SYN-ACK、SEQ **800**、ACK **301** ③ 49152 → 80、ACK、SEQ **301**、ACK **801**。
2. **ACK 8**（第一個未收到；補返 #8 之後先 ACK 10）。
3. **Receiver**。

</details>

---

## ⑥ 實戰（20 分鐘）

1. 做 **官方 47 題**（互動，即時改卷 + 解釋）。目標 **≥ 38 / 47（≈ 80%）**。
2. 錯咗嘅題自動入 **錯題本** → 睇解釋 → 再做一次。
3. 仲有時間：做一幅 **填 IP** + 3 題 **subnet table**。

[[trainer:quiz/official|✍️ 開始官方 47 題]] [[trainer:quiz/wrong|📕 錯題本]] [[trainer:assign|🗺️ 填 IP]]

---

## ⑦ 考場 protocol（5 分鐘）

- [ ] 一開考：**寫 magic table**（128…1 / 128…255 / 2ⁿ / 2ⁿ − 2 / Class A B C）
- [ ] MC：**underline keywords**；🗣️ "If I didn't teach it, it cannot be the correct answer"；數清楚 **choose two / three**
- [ ] Subnets = 2ⁿ（**唔減 2**）；hosts = 2ʰ − 2；**LAN 要 +1 router**
- [ ] 數 broadcast domains **包埋 router-to-router links**
- [ ] **永遠唔派 network / broadcast address**；冇 .256
- [ ] Valid config：**gateway → mask → IP**
- [ ] IP 唔變、MAC 每 hop 換；ARP 遠端 = **default gateway**
- [ ] ACK = next expected；window 由 **receiver** 定
- [ ] Short answer **逐步寫**：domains → bits（寫 "n = bits borrowed"）→ mask（dotted + /n）→ table → 圖；答案用 **decimal**
- [ ] 交卷前 double-check 計數

> 呢頁讀完 → 入場前再睇一次 [**⚡ Cheat Sheet**](#/page/cheatsheet)。加油！💪
