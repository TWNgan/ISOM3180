# 📘 Module 4-A：IPv4 Addressing · Classes · NAT · DHCP

> **Final Study Guide（M4 前半）考：** Internet Layer Protocols、Network Layer Addressing、Hierarchical IP addresses、Address Class、Identifying Address Class、IP Address Range、Reserved IP Addresses（Network / Broadcast）、Public and Private Address、NAT and Private IP Networks、NAT、Static Assignment、DHCP。
>
> 🎯 官方 Review 對應：**Q25–Q33、Q35、Q37**（Q15、Q36、Q38 都會用到本章）。Short answer 嘅「幅圖填 IP」同 IP / MAC 表，全部建基於本章嘅 class、N.H、network / broadcast address。

---

## 0. 教授特別提醒 🗣️

- Final 有兩份卷：**MC + short answer**。Short answer 一定有「俾你一幅圖，assign IP addresses everywhere」。

> 🗣️ 教授：「I give you guys a diagram, you have to assign addresses everywhere.」（6 Oct）

- **Class range 一定要識**，但唔使死背數字 —— 記住 leading bits 就推到。

> 🗣️ 教授：「Actually what you need to remember is this: 0, 10, 110, so you can work it out.」（6 Oct）

- **最多人失分**：將 network address / broadcast address assign 咗落 interface。

> 🗣️ 教授：「These addresses cannot be assigned to any of the interface… in the exam, some students still will assign it.」（17 Nov）

- **「四樣嘢」**（IP address、subnet mask、default gateway、DNS server）教授話 very important，DHCP 一次過俾晒。
- 開考未睇題目，先喺草稿寫低：**128 64 32 16 8 4 2 1** 同 **A 0 → 1–126、B 10 → 128–191、C 110 → 192–223**（唔可以帶入場，要自己寫）。

---

## 1. Internet Layer Protocols：IP 係點樣嘅 protocol？

TCP/IP 嘅 **Internet layer** = OSI 嘅 **Network layer（Layer 3）**，主角係 **IP（Internet Protocol）**。

**IP performs the following operations:**

- **Defining a packet and an addressing scheme** —— 定義 packet 同 IP address 制度
- **Transferring data between the Internet layer and the Network Access layer** —— 同下面嗰層交收 data
- **Routing packets to remote hosts** —— 搵路（path determination）送去遠方

**IP is sometimes referred to as an unreliable protocol: it provides connectionless, best-effort delivery routing of packets.**

| Characteristic | English exam sentence | 中文解釋 |
|---|---|---|
| **Connectionless** | No connection is established before sending data packets. | 唔使事先 set up connection，好似寄信 |
| **Best effort (unreliable)** | No overhead is used to guarantee packet delivery. | 盡力送，**唔保證送到、冇 acknowledgment** |
| **Media independent** | Operates independently of the medium carrying the data. | Copper、fiber、wireless 都照行 |

- **Encapsulation：** transport layer 嘅 segment + **IP header** = **IP packet**（**the network layer PDU is the packet**）。
- **As an unreliable protocol, IP does not guarantee that all sent packets will be received; other protocols (TCP) track packets and ensure delivery.**
- 教授定義：**reliable = error detection + error correction（+ guaranteed delivery）**。Error detection 喺 **transport layer（TCP）** 同 **data link layer（FCS）** 做，**唔係 IP**。
- 「TCP and IP are best buddies」：IP 搵 best path，TCP 負責 reliability —— 分工，所以 IP 唔使 reliable。

> 🗣️ 教授：「TCP take[s] care of the reliability, IP is taking care of finding the best path.」（24 Nov）

> 🎯 **Review Q25**：Why is IP considered a best-effort protocol? → **C. IP does not provide acknowledgment of the data delivery.**

⚠️ 陷阱：A「IP detects lost packets」= error detection → 係 TCP / FCS 嘅工；D「IP reorders the packets」→ 係 TCP 用 **sequence numbers** 做；B「validates the content」→ IP 唔做。

---

## 2. IPv4 Address 基本功

### 2.1 32 bits · 4 octets · dotted decimal

**Basic facts about IPv4 addresses（slide 9）：**

- **They are 32-bit numbers.**
- **They are written in dotted-decimal notation (e.g. 10.1.5.66).**
- **Each decimal number represents 8 bits, called an octet**（4 × 8 = 32 bits）。
- **Each decimal value is between 0 and 255, inclusive**（8 個 1 = 255）。
- **They must be unique inside a particular network.**

![IP Address as a 32-Bit Binary Number（slide 8）](../img/slides/M4_ip_32bit.jpg)

📝 Slide 8 上面嗰行 binary 其實係 **192.5.34.11**；下面 172.16.122.204 係另一個例子，兩行唔係同一個 address。

### 2.2 Binary ↔ Decimal：128 · 64 · 32 · 16 · 8 · 4 · 2 · 1

每個 octet 有 8 個 bit，由左至右嘅值係 2⁷ … 2⁰：

| Decimal | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | Binary |
|---|---|---|---|---|---|---|---|---|---|
| 192 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 11000000 |
| 172 | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 10101100 |
| 130 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 10000010 |
| 127 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 01111111 |
| 10 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 00001010 |

**Decimal → Binary（由 128 開始，夠減就寫 1）** —— 以 172 為例：

1. 172 ≥ 128 → 1，剩 44
2. 44 < 64 → 0
3. 44 ≥ 32 → 1，剩 12
4. 12 < 16 → 0
5. 12 ≥ 8 → 1，剩 4
6. 4 ≥ 4 → 1，剩 0 → 後面全部 0

→ 172 = **10101100**

**Binary → Decimal（有 1 嘅位加埋）：**

- 10110000 = 128 + 32 + 16 = **176**
- 11100000 = 128 + 64 + 32 = **224**
- 10111111 = 128 + 63 = **191**
- 11011111 = 128 + 64 + 31 = **223**

快技：**n 個連續 1（右邊）= 2ⁿ − 1** → 01111111 = 127、00111111 = 63、00011111 = 31。答案一律寫 **decimal**。

> 🗣️ 教授：「Write in decimal, write in decimal… Not binary.」（22 Oct）

### 2.3 Address 屬於 interface，唔屬於 device

**A device cannot be said to have an address; each of its connection points (interfaces) to a network has an address**（slide 10：dual-homed computer）。

- 數幾多個 address = 數幾多個 interface：每部 PC（1 張 NIC）1 個；router 每個用緊嘅 interface 1 個。
- 例：8 部 PC + router A（3 個 interfaces）+ router B（3 個）= **14 個 addresses**。

### 2.4 Network part + Host part（Network Layer Addressing）

- **Network number identifies the network to which a device is attached (high-order / leftmost bits).**
- **Host portion identifies the specific device on that network (low-order / rightmost bits).**
- **Network ID enables a router to put a packet onto the appropriate network segment. Host ID helps the router deliver the packet to a specific host.**
- 教授寫法：**N.H**。Slide 11：router 三個 interfaces 係 1.1、2.1、3.1；同 1.1 同一條 segment 嘅 PCs 係 1.2、1.3。

⭐ **教授嘅 RULE（改唔到）：All interfaces in the same broadcast domain must have the same network (N) part; different broadcast domains must have different N parts.**

> 🗣️ 教授：「Everybody in the same broadcast domain should have the same [N part]… Different broadcast domain means different N part, we cannot change it.」（17 Nov）

- **Good practice（建議跟）：router interface 攞第一個 host address（.1）**，PCs 跟住 .2、.3…
- Routing table 只記 **network address（N.0）**：**Routers can scale their routing tables because they need only one entry for each IP network.**

### 2.5 Hierarchical IP vs flat MAC（slide 13）

| | MAC address | IP address |
|---|---|---|
| 長度 | 48 bits（12 hex digits） | 32 bits（4 octets） |
| 結構 | **Flat** | **Hierarchical**（network → host，好似 國家 → 城市 → 街 → 門牌） |
| 範圍 | **Locally significant** | **Globally significant** |
| 由邊度嚟 | 燒死喺 **NIC**，唔可以 configure | **Logical**：static 或 DHCP，換地方就要換 |
| 教授比喻 | 「Percy」（個名） | 「HKUST, ISOM」（地址），遠距離通訊用佢 |

---

## 3. Address Classes（Classful Addresses）

### 3.1 五個 Class 一覽

![Address Class：A = N.H.H.H、B = N.N.H.H、C = N.N.N.H（slide 14）](../img/slides/M4_classes.jpg)

| Class | Leading bits | First octet | N.H 格式 | Default mask | 用途 |
|---|---|---|---|---|---|
| **A** | **0** | **1–126** | **N.H.H.H** | 255.0.0.0（/8） | Unicast，超大 network |
| **B** | **10** | **128–191** | **N.N.H.H** | 255.255.0.0（/16） | Unicast，中型 |
| **C** | **110** | **192–223** | **N.N.N.H** | 255.255.255.0（/24） | Unicast，細 network |
| **D** | **1110** | **224–239** | 唔分 N / H | — | **Multicast** |
| **E** | **1111** | **240–255** | — | — | **Research（experimental）** |

- **Class D addresses are used for multicast groups (no need to separate network and host bits). Class E addresses are reserved for research use only.**
- **只有 A、B、C 可以 assign 俾 interface**；D、E 有特別用途。教授比喻：multicast = 淨係寄俾一班指定嘅人，唔係全部人。
- **Allocation of addresses is managed by ARIN（American Registry for Internet Numbers）**（識個名就夠）。

### 3.2 由 leading bits 推 range（IP Address Range）

> 🗣️ 教授：「For your final exam… you should know, what is the range for Class A? … Class B? … Class C?」（6 Oct）

方法：固定 leading bits，其餘 bits 由全 0 行到全 1。

| Class | 最細（其餘全 0） | 最大（其餘全 1） | Range |
|---|---|---|---|
| A（0xxxxxxx） | 00000000 = 0 | 01111111 = 127 | 0–127 → 用得 **1–126** |
| B（10xxxxxx） | 10000000 = 128 | 10111111 = 191 | **128–191** |
| C（110xxxxx） | 11000000 = 192 | 11011111 = 223 | **192–223** |
| D（1110xxxx） | 11100000 = 224 | 11101111 = 239 | **224–239** |
| E（1111xxxx） | 11110000 = 240 | 11111111 = 255 | **240–255** |

![IP Address Range（slide 16）：127 係 Class A，留俾 loopback testing](../img/slides/M4_class_ranges.jpg)

⚠️ 陷阱：Slide 15 寫 Class A **0–127**（純粹由 bits 推），slide 16 寫 **1–126**（扣咗 0 同 127 兩個特別值）。問「Class A 嘅 range」答 **1–126**；問「127.0.0.1 屬邊個 class」答 **Class A**。

⚠️ 陷阱：**127 唔係 Class B**（B 由 128 開始）；**192 係 Class C 唔係 B**（教授自己都話成日撈亂，所以靠 0 / 10 / 110 推）。

### 3.3 每個 Class 有幾多 networks / hosts？

教授嘅邏輯（MC 夠用）：**N 嘅 octets 越多 → networks 越多；H 嘅 octets 越多 → 每個 network 嘅 hosts 越多。**

| Class | N bits（扣 leading bits 後可變） | H bits | Networks | Usable hosts per network |
|---|---|---|---|---|
| A | 8（7） | 24 | 126（2^7 − 2） | 16,777,214（2^24 − 2） |
| B | 16（14） | 16 | 16,384（2^14） | 65,534（2^16 − 2） |
| C | 24（21） | 8 | 2,097,152（2^21） | **254**（2^8 − 2） |

- **Usable hosts = 2^H − 2**（減 2 = 扣 network address 同 broadcast address）。
- 大數唔使背（教授冇要求），但 **Class C default = 254 hosts** 要即答。

> 🗣️ 教授：「Class C, N dot N dot N. There are three [octets] for N. So most network[s] is Class C.」（24 Nov）

> 🎯 **Review Q26**：Which IPv4 class of addresses provides the most networks? → **C. Class C**
>
> 🎯 **Review Q27**：Which IPv4 class provides the highest number of host addresses per network? → **A. Class A**（N.H.H.H，24 個 H bits）
>
> 🎯 **Review Q35**：Class C + default subnet mask 有幾多 usable hosts？→ **A. 254**（default mask = 冇 borrow，H = 8 → 2^8 − 2）
>
> 🎯 **Review Q36**：192.168.32.0 要每個 network 有 254 usable hosts，用咩 mask？→ **B. 255.255.255.0**（254 → H = 8 → Class C default）

⚠️ 陷阱：Q26 / Q27 唔好調轉 —— **most networks = C，most hosts = A**；D / E 永遠唔係答案。Q35 唔好揀 256 / 255（要減 2）。

### 3.4 Identifying the class：3 步

1. 睇 **first octet**（或者佢嘅 leading bits）。
2. 對 range → 知 **class**。
3. 知 class → 知 **N.H 分界**：A 頭 1 個 octet 係 N、B 頭 2 個、C 頭 3 個。

> 🗣️ 教授：「If I give you guys any IP address, you should know whether [it's] class A or B or C, because [you must] know which part is N, which part is H.」（17 Nov）

| IP address | First octet → Class | Network part | Host part |
|---|---|---|---|
| 10.1.1.1 | 10 → **A** | 10 | 1.1.1 |
| 172.22.3.4 | 172 → **B** | 172.22 | 3.4 |
| 192.168.55.66 | 192 → **C** | 192.168.55 | 66 |
| 130.6.8.9 | 130 → **B** | 130.6 | 8.9 |
| 200.3.9.11 | 200 → **C** | 200.3.9 | 11 |
| 127.0.0.1 | 127 → **A**（loopback） | — | — |

![Analyzing the Structure of IP Addresses（slide 17）](../img/slides/M4_first_octet.jpg)

> 🎯 **Review Q28**：127.0.0.1（choose two）→ **A. It belongs to the Class A range of addresses** + **D. It is reserved for loopback testing.**

⚠️ 陷阱：Q28 E「reserved for multicast group testing」✗ —— multicast 係 Class D（224–239）；F「unicast testing」✗。

---

## 4. Reserved Addresses：Network · Broadcast · Loopback

### 4.1 Network address（host bits 全 0）

**All zeros in the host portion of the address are reserved for the network itself (the network address).**

- 做法：**H 全部變 0**（N.H → N.0）。
- 用途：**routing table** 記嘅就係 network address；每個 broadcast domain 有自己一個。
- **The network address is numerically the smallest number in the network.**
- ❌ **Cannot be assigned to any interface.**

### 4.2 Broadcast address（host bits 全 1）

**All ones in the host portion of the address specify the broadcast address for that network; a packet sent to it is delivered to every host on the network.**

- 做法：**H 全部變 1**（Class C → 最後一個 octet = 255；Class B → 最後兩個 = 255.255）。
- **The broadcast address is numerically the largest number in the network.**
- ❌ **Cannot be assigned to any interface.**

![Network address（H 全 0）vs Broadcast address（H 全 1）：176.10.0.0 / 176.10.255.255（slide 21）](../img/slides/M4_broadcast_address.jpg)

**兩種 broadcast（教授版本）：**

| Destination IP | 名 | 去到邊？ |
|---|---|---|
| **255.255.255.255**（32 bits 全 1） | Local broadcast | 只喺**自己 broadcast domain**，**router 唔會 forward** |
| **198.150.12.255**（某個 network 嘅 broadcast） | Network-specific（directed）broadcast | 可以由**另一個 network** 發去 198.150.12.0 全部 hosts |

- PC 喺 198.150.11.0，想 broadcast 俾自己 LAN：**255.255.255.255 或 198.150.11.255** 都得。
- 想 broadcast 俾隔籬 198.150.12.0：**只可以用 198.150.12.255**。

> 🗣️ 教授：「Router will not forward 255.255.255.255, so remember that.」（17 Nov）

📝 現實 Cisco router 預設唔 forward directed broadcast（M6 slide 都寫 "if configured"）；考試跟教授版本。

### 4.3 Host addresses：真正可以用嘅 range

**Two addresses in each network are reserved and cannot be assigned to any host: the network address and the broadcast address. The term host address describes any address that can be assigned to an interface in a network.**

- **First valid host = network address + 1；last valid host = broadcast address − 1。**
- **Usable hosts = 2^H − 2。**

### 4.4 Worked examples

| IP address | Class | Network（H → 0） | Broadcast（H → 1） | Valid host range |
|---|---|---|---|---|
| 10.3.4.6 | A | **10.0.0.0** | **10.255.255.255** | 10.0.0.1 – 10.255.255.254 |
| 130.6.8.9 | B | **130.6.0.0** | **130.6.255.255** | 130.6.0.1 – 130.6.255.254 |
| 200.3.9.11 | C | **200.3.9.0** | **200.3.9.255** | 200.3.9.1 – 200.3.9.254 |
| 198.150.11.15 | C | 198.150.11.0 | 198.150.11.255 | 198.150.11.1 – 198.150.11.254 |
| 176.10.x.x | B | 176.10.0.0 | 176.10.255.255 | 176.10.0.1 – 176.10.255.254 |
| 172.32.65.13 | B | **172.32.0.0** | 172.32.255.255 | 172.32.0.1 – 172.32.255.254 |

![教授 handout：10.3.4.6 / 130.6.8.9 / 200.3.9.11 嘅 network 同 broadcast address](../img/slides/M4s_class_net_bcast.jpg)

![Correct Convention for Classful Network Numbers（slide 22）：3 個 broadcast domains = network 10、11、12](../img/slides/M4_classful_convention.jpg)

- Slide 22：「network 10」寫做 **10.0.0.0**；first valid **10.0.0.1**；last valid **10.255.255.254**；broadcast **10.255.255.255**（11.0.0.0、12.0.0.0 一樣）。

> 🎯 **Review Q37**：Class C 192.168.32.0（default mask）嘅 network broadcast address → **E. 192.168.32.255**（8 個 H bits 全變 1）
>
> 🎯 **Review Q15**：172.32.65.13 + default subnet mask 屬於邊個 network？→ **C. 172.32.0.0**（172 → Class B → N.N.H.H → H 變 0）

⚠️ 陷阱：**「network address 以 .0 結尾、broadcast 以 .255 結尾」只係 classful（default mask）先啱。** M6 subnetting 之後可以係 .32、.63 咁 —— 一樣唔可以 assign。

### 4.5 Loopback：127.0.0.1

**127.0.0.1 is a Class A address reserved for loopback testing; it cannot be assigned to a network.**

- 用途：**testing and diagnosis**（測試自己部機嘅 NIC / TCP/IP）。
- 教授故事：上唔到網，打去 PCCW 投訴之前，先開 C prompt `ping 127.0.0.1`：
  - **有 reply** → 自己部機 OK，問題喺外面（ISP）。
  - **冇 reply** → 自己問題：**NIC 壞咗** 或者 **TCP/IP configuration** 錯。
- 0 同 127 都有特別用途 → Class A 用得嘅 network 只有 **1–126**。

> 🗣️ 教授：「Before complaining… Is it possible you don't have internet connection because of a problem in your side?」（6 Oct）

### 4.6 秒判：呢個 address 可唔可以俾 host？（default mask）

以下**唔可以**：

1. **Host bits 全 0**（network address）
2. **Host bits 全 1**（broadcast address）
3. **127.x.x.x**（loopback）同 first octet **0**
4. First octet **224–255**（Class D / E）
5. **255.255.255.255**

| Address | 得唔得？ | 原因 |
|---|---|---|
| 10.0.0.255 | ✅ | Class A，H = 0.0.255，唔係全 0 / 全 1 |
| 172.16.255.0 | ✅ | Class B，H = 255.0，唔係全 0 / 全 1 |
| 192.168.1.255 | ❌ | Class C broadcast |
| 200.3.9.0 | ❌ | Class C network address |
| 130.6.255.255 | ❌ | Class B broadcast |
| 127.0.0.1 | ❌ | Loopback |
| 230.1.1.1 | ❌ | Class D（multicast） |

⚠️ 陷阱：唔好一見 **.0 / .255** 就打交叉 —— 要睇**成個 H part**（Class A 有 3 個 H octets、Class B 有 2 個）。

[[trainer:subnet?type=classful|🧮 練 Classful：認 class、default mask、network / broadcast address]]

---

## 5. Public vs Private Addresses

- **Public IP addresses are unique: no two machines that connect to a public network can have the same IP address.**
- **Private networks that are not connected to the Internet can use any valid address, as long as it is unique within the private network.**
- **Grabbing "just any address" is strongly discouraged, because that network might eventually be connected to the Internet.**
- **Internet routers immediately discard private addresses.**

| | Public address | Private address |
|---|---|---|
| Uniqueness | **Unique across the entire Internet** | 喺**自己 network 入面**唔撞就得；唔同 network 可以重複用 |
| 點攞 | 要向 **ISP 買**（registered） | **免費**，唔使問任何人 |
| 出唔出到 Internet | ✅ | ❌ 會被 discard → 要靠 **NAT** |
| 例子 | 170.1.1.1、200.1.1.1 | 10.1.1.1、192.168.1.2 |

> 🗣️ 教授：「Anyone can pick from private range. We don't have to ask anybody's [permission].」（8 Oct）

### 5.1 Private ranges（必背）

| Class | Slide 寫法（range of network numbers） | 完整 range | Networks |
|---|---|---|---|
| A | 10.0.0.0 | 10.0.0.0 – 10.255.255.255（10.0.0.0/8） | 1 |
| B | 172.16.0.0 – 172.31.0.0 | 172.16.0.0 – 172.31.255.255 | 16 |
| C | 192.168.0.0 – 192.168.255.0 | 192.168.0.0 – 192.168.255.255（192.168.0.0/16） | 256 |

![Private IP Addresses（slide 26）](../img/slides/M4_private_ranges.jpg)

- 教授叫全班即刻睇自己部機嘅 IP：開頭係 **10** → private。佢話世界上幾乎所有公司內部都係用 private address + NAT。

⚠️ 陷阱：**172.15.x.x、172.32.x.x、192.169.x.x、11.x.x.x 全部唔係 private**（Q15 個 172.32.65.13 係 public Class B）。

> 🎯 **Review Q29**：Which statement accurately describes public IP addresses? → **B. Public IP addresses must be unique across the entire Internet.**

⚠️ 陷阱：Q29 其他選項 ——

- A「Public addresses cannot be used within a private network」✗：冇限制，想用都得。
- C「can be duplicated only within a local network」✗：**同一個 network 入面，public 定 private 都唔可以重複**。
- D「only required to be unique within the local network」✗：呢個講緊 private。
- E「administrators are free to select any public addresses」✗：public 要向 ISP 買 / 由 ISP 分配。

> 🗣️ 教授：「Single [network], doesn't matter public or private, we cannot [duplicate]… but public address should be unique [for] the entire [Internet].」（24 Nov）

---

## 6. NAT（Network Address Translation）

- **Connecting a network to the Internet using private addresses requires translating the private address to a public address: Network Address Translation (NAT).**
- **NAT allows a company to use a few registered (public) IP addresses instead of an entire network; hosts inside the company network typically use private IP addresses.**

### 6.1 點解一定要 NAT？

**Private addresses are not unique and are discarded by Internet routers, so a NAT router must translate them into a public (registered) address before the packets go to the Internet.**

1. Private address 人人用得 → 一定有人撞。
2. 如果 source 192.168.1.2 直接出 Internet，對方 reply 去 192.168.1.2 —— 全世界用緊呢個 address 嘅人都可能收到。
3. 所以 **ISP / Internet routers 一見 private address 就 discard**。
4. 唯一辦法：向 ISP **買 public address**，出去之前換咗佢 → NAT。

### 6.2 NAT router + NAT table

- **NAT router = 最後一個 router before the ISP（border router）**。
- 佢 keep 一個 **NAT table：private IP ↔ public IP** 嘅 mapping。

> 🗣️ 教授：「We keep in the NAT table, so remember that.」（17 Nov）

### 6.3 ⭐ 出去改 SOURCE，返嚟改 DESTINATION

| 方向 | NAT 改邊個 address？ | 點改 | 另一個 address |
|---|---|---|---|
| **Outbound**（inside → Internet） | **Source IP** | **private → public** | Destination **唔變** |
| **Inbound**（reply 返嚟） | **Destination IP** | **public → private** | Source **唔變** |

> 🗣️ 教授：「When we go out, which address we change? Source… Private to public. When we come in… Destination… Public to private.」（8 Oct）

**Slide 28 例子：** Client 10.1.1.1 → `www.cisco.com`（170.1.1.1）；NAT 嘅 public address = 200.1.1.1。

| Leg | Source IP | Destination IP | NAT 做咗咩 |
|---|---|---|---|
| ① Client → NAT（private 嗰邊） | 10.1.1.1 | 170.1.1.1 | — |
| ② NAT → Server（Internet 嗰邊） | **200.1.1.1** | 170.1.1.1 | Source：private → public |
| ③ Server → NAT（reply） | 170.1.1.1 | 200.1.1.1 | — |
| ④ NAT → Client | 170.1.1.1 | **10.1.1.1** | Destination：public → private |

NAT table：**10.1.1.1 ↔ 200.1.1.1**

![Network Address Translation（slide 28）](../img/slides/M4_nat.jpg)

### 6.4 教授例子：PC1（香港）→ 女朋友 PC100（英國）

Handout：3 個 routers A、B、C，**C 接 ISP，做 NAT router**。PC1 = **192.168.1.2**（private）；PC100 = **200.3.4.6**；C 向 ISP 買咗 public address（錄音聽落係 **201.4.8.9**）。

| Leg | Source IP | Destination IP |
|---|---|---|
| PC1 → A → B → C | 192.168.1.2 | 200.3.4.6 |
| C → ISP → PC100 | **201.4.8.9** | 200.3.4.6 |
| PC100 → ISP → C（reply） | 200.3.4.6 | **201.4.8.9** |
| C → B → A → PC1 | 200.3.4.6 | **192.168.1.2** |

![教授 handout：由 192.168.1.0 開始 assign 全圖 + C 做 NAT router](../img/slides/M4s_nat.jpg)

⚠️ 陷阱（教授堂上捉到好多人錯）：女朋友 reply 嗰陣，**destination 唔係 192.168.1.2**！佢只見過 public address → destination = **201.4.8.9**，要去到 NAT router C 先換返做 192.168.1.2。

> 🗣️ 教授：「This girlfriend does not know my real name. My real name has been changed by the NAT router.」（8 Oct）

⚠️ 陷阱：出去嗰陣 **destination 唔好郁**；返嚟嗰陣 **source 唔好郁**。

- 🔗 連去 M4-B 逐跳題：**IP address 由頭到尾唔變，唯一例外就係經過 NAT（private ↔ public）**；MAC 就每過一個 router 都變。

### 6.5 PAT（只識概念）

- **PAT = Port Address Translation**，NAT 嘅「next level」：**one public address shared by many private hosts**（handout：one public → 4,000 private）。
- 現實公司多數用 PAT；但教授話呢科冇時間教，考 NAT 為主。

> 🗣️ 教授：「In this class, we don't have enough time to go through PA[T].」（8 Oct）

---

## 7. Obtaining an IP Address：Static vs Dynamic

IP 係 **logical address**，換地方（屋企 → UST → 機場）就要換，所以要「攞」IP：**IP addresses can be assigned either statically or dynamically.**

> 🗣️ 教授：「Dynamic means automatic. Static means manually [by the] administ[rator].」（8 Oct）

### 7.1 Static assignment（slide 31）

- **When IP addresses are assigned statically, each device must be configured manually with an IP address.**
- **Assign a static IP address if the device needs to be referenced by other devices (like the address of a building).**
- **Records of the address assignments must be kept, because problems occur if duplicate IP addresses are used.**
- **Servers should be assigned static IP addresses so workstations and other devices know how to access the needed services.**
- **Other devices that should have static IP addresses: network printers, application servers and routers.**

教授例子：email server 如果成日轉 IP，大家點 check email？Server 亦唔會由屋企搬嚟 UST → **static**。

**Windows 點設（slide 30）：** Local Area Connection Properties → **Internet Protocol Version 4 (TCP/IPv4)** → **Use the following IP address** → 填 **IP address、Subnet mask、Default gateway** → **Use the following DNS server addresses** → 填 **Preferred / Alternate DNS server**。

![Windows Static IP Configuration（slide 30）](../img/slides/M4_static_ip.jpg)

📝 Slide 30 嘅 default gateway 係 **10.0.0.254** 唔係 .1 —— 「router 攞 .1」係 good practice，唔係 rule。

### 7.2 Static vs Dynamic 對照

| | Static | Dynamic（DHCP） |
|---|---|---|
| 點設 | **Manually by the administrator** | **Automatically** from a **DHCP server** |
| Windows 選項 | Use the following IP address | **Obtain an IP address automatically** |
| IP 會唔會變 | 唔會（除非 admin 改） | 會（關機後還返 server，下次可能唔同） |
| 用喺 | **Servers**、network printers、application servers、**router interfaces** | **Clients**：PC、laptop、手機 |
| 點解 | 其他 device 要喺固定地址搵到佢 | 會周圍走；**reduces the burden on network staff, virtually eliminates entry errors** |

> 🎯 **Review Q30**：（Exhibit：PC1、PC2 laptop、DHCP server、Web server、E-mail server）Which devices are recommended to have the IP addresses manually configured? → **B. all servers**

> 🗣️ 教授：「Remember, manually configured — all the servers.」（24 Nov）

⚠️ 陷阱：DHCP server 自己都係 server → 一樣 **static**；PCs / laptop 先用 DHCP。

---

## 8. DHCP（Dynamic Host Configuration Protocol）

- **DHCP allows a host to obtain an IP address automatically from a defined range (pool) of addresses on a DHCP server.**
- **The client makes a request and the server supplies the IP address plus other information: subnet mask, default gateway and DNS server address.**
- **DHCP is the preferred method of assigning IPv4 addresses to hosts on large networks because it reduces the burden on network support staff and virtually eliminates entry errors.**

### 8.1 ⭐「四樣嘢」（The four things）

**To operate in a network environment, a host needs four things: an IP address, a subnet mask, a default gateway and a DNS server address. A DHCP server supplies all four.**

| # | 四樣嘢 | 做咩用 |
|---|---|---|
| 1 | **IP address** | 自己嘅 logical address |
| 2 | **Subnet mask** | 分邊部分係 N、邊部分係 H（M6） |
| 3 | **Default gateway** | 自己 LAN 嗰個 router interface 嘅 **IP**；去其他 network 靠佢（M4-B） |
| 4 | **DNS server** | 將 domain name 換做 IP（M4-B） |

> 🗣️ 教授：「To operate in a network environment, we need to have all together four things… Very important.」（8 Oct）

- 🔗 發 message 要 4 個 address：**自己 MAC ← NIC；自己 IP ← DHCP；destination IP ← DNS；destination MAC ← ARP**（詳見 M4-B）。

⚠️ 陷阱：DHCP 俾嘅係 default gateway 嘅 **IP**，**唔係 MAC**（gateway 嘅 MAC 要靠 ARP）。

⚠️ 陷阱：**MAC address 唔可以 configure，亦唔係 DHCP 俾** —— 由 NIC 嚟。

> 🗣️ 教授：「We cannot configure MAC address… We obtain MAC address from NIC.」（24 Nov）

> 🎯 **Review Q38**：Host B 要同 router 另一邊嘅 file server 通訊，Host B 要 configure 咩？（choose three）→ **D. a unique host IP address、E. the subnet mask for the LAN、F. the default gateway address**（MAC 唔可以 configure；Switch A 唔使有 IP，除非要 remote access）

### 8.2 DHCP 運作：DORA 四步

**前提：network administrator 要預先喺 DHCP server 設定一個 address pool（range）。**

> 🗣️ 教授：「If you have to give me something, you should have it in the first place.」（8 Oct）

（教授借 $100 食 lunch 故事：自己冇錢就借唔到俾人 —— DHCP server 冇 pool 就派唔到 IP。）

| Step | Message | 方向 | Cast | 意思 |
|---|---|---|---|---|
| 1 | **DHCPDISCOVER** | Client → 所有人 | **Broadcast** | 「邊個係 DHCP server？我要 IP！」（client 唔知 server 喺邊） |
| 2 | **DHCPOFFER** | 每個 server → Client | **Unicast** | 各自由 pool offer 一個 IP |
| 3 | **DHCPREQUEST** | Client → 所有 servers | **Broadcast** | 「我揀 IP-5」，等所有 server 都知 |
| 4 | **DHCPACK** | 被揀中嘅 server → Client | **Unicast** | 「OK，用得」（連埋 mask、gateway、DNS） |

記法：**D-O-R-A；client 發嘅（D、R）= broadcast，server 發嘅（O、A）= unicast。**

**Exam answer：The client broadcasts a DHCPDISCOVER; each DHCP server unicasts a DHCPOFFER; the client broadcasts a DHCPREQUEST for one offer; the chosen server unicasts a DHCPACK with the IP address, subnet mask, default gateway and DNS server.**

![DHCP IP Address Assignment（slide 33）：Discover / Request = broadcast，Offer / Ack = unicast](../img/slides/M4_dhcp_process.jpg)

- **The DHCP client configuration process involves a combination of broadcast and unicast messages.**
- 幾部 server 同時 offer → client 只需要一個 IP → **揀第一個 offer**。

> 🗣️ 教授：「PC is going to pick only the first [offer].」（8 Oct）

- Request 用 broadcast：等**冇被揀中**嘅 server 都聽到，收返個 offer 留俾其他人。
- Slide 33 嘅 DHCP server 係一部 **Cisco router** → router 都可以做 DHCP server（Q32 D）。

📝 現實中 Offer / Ack 有時會用 broadcast（因為 client 未有 IP）；考試跟 slide：**Offer、Ack = unicast**。

### 8.3 逐個 message 填 IP / MAC（handout：PC5 + 兩部 DHCP server）

Setup：DHCP-1 = IP-2 / MAC-2（pool：IP-5 至 IP-9）；DHCP-2 = IP-3 / MAC-3（pool：IP-10 至 IP-14）；PC5 啱啱開機，未有 IP，MAC = MAC-5。

| Message | Source IP | Dest IP | Source MAC | Dest MAC |
|---|---|---|---|---|
| ① Discover（PC5 → 全部） | 未有 IP（寫 **0.0.0.0**） | **255.255.255.255** | MAC-5（由 NIC） | **FF-FF-FF-FF-FF-FF** |
| ② Offer（DHCP-1 → PC5） | IP-2 | **IP-5**（offer 緊嗰個） | MAC-2 | **MAC-5**（抄 Discover 嘅 source MAC） |
| ② Offer（DHCP-2 → PC5） | IP-3 | IP-10 | MAC-3 | MAC-5 |
| ③ Request（PC5 → 全部） | 0.0.0.0 | 255.255.255.255 | MAC-5 | FF-FF-FF-FF-FF-FF |
| ④ Ack（DHCP-1 → PC5） | IP-2 | IP-5 | MAC-2 | MAC-5 |

📝 ①② 係教授堂上講（0.0.0.0 佢講到一半，係標準寫法）；③④ 堂上冇逐格講，按 broadcast / unicast 推出嚟。PC5 揀咗 IP-5 之後，DHCP-2 會留返 IP-10 俾其他人。

![教授 handout：PC5、PC1 同兩部 DHCP server（各有自己嘅 address range）](../img/slides/M4s_dhcp.jpg)

### 8.4 Lease · UDP 67 / 68

- **The DHCP server chooses an address and leases it to a device, then reclaims the address for another user after the first user releases it.**
- 教授講法：關機 → IP 還返 DHCP server → 下次開機可能攞到另一個 IP（所以 dynamic IP「keep on changing」）。`ipconfig /all` 會見到 **Lease Obtained / Lease Expires**。
- **DHCP requests use UDP port 67 and replies use UDP port 68**（slide 34）：client → server 去 **67**，server → client 去 **68**。即係 DHCP 行 **UDP**（M5）；教授堂上冇特別講，記住呢句就夠。

### 8.5 MC 實戰

![Assigning a Dynamic IPv4 Address（slide 32）：Obtain an IP address automatically + ipconfig 驗證](../img/slides/M4_dhcp_config.jpg)

> 🎯 **Review Q31**：「Obtain an IP address automatically」option 嘅作用？→ **B. to configure the computer to use DHCP**
>
> 🎯 **Review Q33**：What is the purpose of a DHCP server on a network? → **D. to assign IP addresses dynamically to hosts**

⚠️ 陷阱：Q33 其他選項 —— host names → IP = **DNS**；IP → MAC = **ARP**；assign MAC ✗（MAC 由 NIC 嚟）；MAC → IP 堂上冇教過。

> 🗣️ 教授：「If I don't talk about it, that cannot be the correct answer.」（20 Oct）

> 🎯 **Review Q32**（`ipconfig /all`：DHCP Enabled Yes；IP 192.168.1.100；mask 255.255.255.0；Default Gateway 192.168.1.1；DHCP Server 192.168.1.1；DNS 68.87.64.196）choose two → **C. The host automatically obtained the IP address 192.168.1.100** + **D. The host received the IP address from the router on the local LAN segment.**

| 選項 | ✓ / ✗ | 點判（教授逐個講） |
|---|---|---|
| A. subnetted to allow 254 subnets | ✗ | 192 → Class C；mask 255.255.255.0 = **default mask → 冇 subnet** |
| B. DNS server on the same network as the host | ✗ | DNS 68.x = **Class A**，host 192.168.x = Class C → 唔可能同一個 network |
| C. automatically obtained 192.168.1.100 | ✓ | **DHCP Enabled: Yes** |
| D. received the IP from the router on the local LAN | ✓ | **DHCP Server = Default Gateway = 192.168.1.1** → 即係本地 router |
| E. MAC assigned by the administrator | ✗ | MAC 由 **NIC** 嚟，唔可以 assign |

> 🗣️ 教授：「Default gateway and the DHCP server [are] exactly the same.」（24 Nov）

---

## 9. 預告：Short Answer「幅圖填 IP」規則

> 🗣️ 教授：「First [address] to the router interface, that's the best practice, follow that.」（6 Oct）

1. **數 broadcast domains**：router 每個 interface 一個；**router 同 router 之間條 link 都係一個**。
2. **每個 broadcast domain 用一個新 N part**（192.168.1.x → 192.168.2.x → 192.168.3.x …）。
3. **永遠唔好 assign network address 或 broadcast address**（包括題目俾你嘅起始 address 192.168.1.0 本身）。
4. **Router interface 攞 .1**（best practice），PCs 跟住 .2、.3…
5. **每個 interface 都要填**（唔好漏 router-to-router link），address 寫喺 interface 旁邊 + 畫箭咀指住。

例：「Assign addresses everywhere, starting from 192.168.1.0」（3 routers、8 PCs → 6 個 broadcast domains）：

| Broadcast domain | Network address | Router（.1） | 其他 interfaces |
|---|---|---|---|
| PC1 / PC2 LAN | 192.168.1.0 | A = 192.168.1.1 | PC1 = 192.168.1.2、PC2 = 192.168.1.3 |
| PC3 / PC4 LAN | 192.168.2.0 | A = 192.168.2.1 | PC3 = 192.168.2.2、PC4 = 192.168.2.3 |
| A–B link | 192.168.3.0 | A = 192.168.3.1 | B = 192.168.3.2 |
| PC5 / PC6 LAN | 192.168.4.0 | B = 192.168.4.1 | PC5 = 192.168.4.2、PC6 = 192.168.4.3 |
| B–C link | 192.168.5.0 | B = 192.168.5.1 | C = 192.168.5.2 |
| PC7 / PC8 LAN | 192.168.6.0 | C = 192.168.6.1 | PC7 = 192.168.6.2、PC8 = 192.168.6.3 |

⚠️ 陷阱（教授扮學生親自示範）：① 將 **192.168.1.0** 寫落 interface（佢係 network address！）；② 第二個 LAN 照住數落去用 **192.168.1.4**（新 broadcast domain 要新 N part → 192.168.2.x）。

教授話 final 會比堂上練習複雜（例如要先 subnet 一個 Class C）→ 完整步驟睇 [✏️ Short Answer 必殺技](#/page/sa)。

[[trainer:assign?mode=classful|🗺️ 練「幅圖填 IP」（Classful 模式）]]

---

[[trainer:quiz/official?topic=M4|✍️ 做官方 Review Q（M4）即時對答案]]

## 🔥 秒殺重點

1. **IP = connectionless, best-effort (unreliable)**：冇 acknowledgment（Q25 → C）；reliability 靠 TCP。
2. IPv4 = **32 bits = 4 octets**，dotted decimal，每個 octet **0–255**。
3. Bit 值 **128 64 32 16 8 4 2 1**；8 個 1 = 255；答案寫 decimal。
4. Leading bits **A 0 / B 10 / C 110 / D 1110 / E 1111** → **1–126 / 128–191 / 192–223 / 224–239 / 240–255**。
5. **A = N.H.H.H（/8）、B = N.N.H.H（/16）、C = N.N.N.H（/24）**；D = multicast、E = research，唔可以 assign。
6. **Most networks = Class C（Q26）；most hosts per network = Class A（Q27）**。
7. **Usable hosts = 2^H − 2** → Class C default = **254**（Q35）；254 hosts → **255.255.255.0**（Q36）。
8. **Network address = H 全 0**（最細，放 routing table）；**broadcast = H 全 1**（最大）—— 兩個**永遠唔 assign**。
9. 192.168.32.0 → broadcast **192.168.32.255**（Q37）；172.32.65.13 → network **172.32.0.0**（Q15）。
10. **127.0.0.1 = Class A range + loopback testing**（Q28 → A, D）；ping 有 reply = 自己部機 OK，問題喺外面。
11. **255.255.255.255 router 唔 forward**；去隔籬 network 要用嗰個 network 嘅 broadcast（教授版本）。
12. **Private：10.0.0.0/8、172.16.0.0 – 172.31.255.255、192.168.0.0/16**；Internet routers immediately discard private addresses。
13. **Public = unique across the entire Internet**（Q29 → B）；同一個 network 入面，任何 address 都唔可以重複。
14. **NAT router = 最後一個 router before the ISP**，keep **NAT table（private ↔ public）**。
15. **NAT：outbound 改 SOURCE（private → public）；inbound 改 DESTINATION（public → private）**；IP 只係經 NAT 先會變。
16. **Static = manually by admin → servers、printers、router interfaces**（Q30 → all servers）；**dynamic = automatic = DHCP → clients**。
17. **四樣嘢：IP address、subnet mask、default gateway、DNS server** —— DHCP 全部俾；MAC 由 NIC，唔可以 configure（Q38 → D, E, F）。
18. **DORA：Discover（broadcast）→ Offer（unicast）→ Request（broadcast）→ Ack（unicast）**；admin 預先 set pool；client 揀第一個 offer。
19. DHCP 行 **UDP：request → port 67，reply → port 68**；IP 係 **lease**，關機 / release 後收返。
20. 「Obtain an IP address automatically」= **DHCP**（Q31）；DHCP server = **assign IP addresses dynamically**（Q33）；`ipconfig /all` 見 DHCP Enabled Yes + DHCP server = gateway → **Q32 C, D**。

## ✅ 考前自我檢查

- [ ] 我可以 30 秒內寫低 128 64 32 16 8 4 2 1，同 A / B / C / D / E 嘅 leading bits 同 first-octet range
- [ ] 我識將 172、200、130 轉 binary，將 11100000、10111111 轉 decimal
- [ ] 俾任何 IPv4 address，我即刻講到 class、N part、H part、default mask
- [ ] 我識寫任何 classful address 嘅 network address、broadcast address、first / last valid host
- [ ] 我知點解 10.0.0.255、172.16.255.0 可以 assign，而 192.168.1.255、200.3.9.0 唔得
- [ ] 我講得出 127.0.0.1 嘅兩個答案（Class A + loopback）同 ping 佢嘅診斷意義
- [ ] 我分得清 255.255.255.255 同 directed broadcast（邊個 router 唔 forward）
- [ ] 我背得出 3 個 private ranges，知 172.32.x.x 唔係 private
- [ ] 我講得出 Q29 每個錯選項錯喺邊
- [ ] 我可以填 NAT 四段 leg 嘅 source / destination IP（出去改 source、返嚟改 destination）
- [ ] 我知 NAT router 喺邊、NAT table 記咩、PAT 只需識概念
- [ ] 我講得出邊啲 device 用 static、點解（servers、printers、routers）
- [ ] 我背得出「四樣嘢」，知 DHCP 俾 gateway 嘅 IP 唔係 MAC，MAC 唔可以 configure
- [ ] 我寫得出 DORA 四步、邊步 broadcast / unicast，同 Discover 嘅 IP / MAC（0.0.0.0 → 255.255.255.255；MAC-5 → FF-FF-FF-FF-FF-FF）
- [ ] 我記得幅圖填 IP 嘅 5 條規則（尤其唔好 assign 192.168.1.0、新 broadcast domain 要新 N part）
