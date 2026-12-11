# ⚡ 考前 Cheat Sheet（入場前 15 分鐘睇）

> 入場第一件事：**寫低 magic table**（唔准帶入去，要自己寫）。

## 1. Magic table + Class table

| Bit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Value** | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| **Mask octet（borrow n bits）** | 128 | 192 | 224 | 240 | 248 | 252 | 254 | 255 |

| Class | 1st octet | Leading bits | Default mask | N / H |
|---|---|---|---|---|
| A | 1–126（127 = **loopback**） | 0 | 255.0.0.0 /8 | N.H.H.H |
| B | 128–191 | 10 | 255.255.0.0 /16 | N.N.H.H |
| C | 192–223 | 110 | 255.255.255.0 /24 | N.N.N.H |
| D | 224–239 | 1110 | — | **multicast** |

- **Private**：`10.0.0.0/8` · `172.16.0.0 – 172.31.255.255` · `192.168.0.0/16`（上 Internet 要 **NAT**）
- **Network address** = host bits **全 0**；**broadcast address** = host bits **全 1** → 兩個都**唔可以**俾 host / interface。
- **Public IP must be unique across the entire Internet**（Q29）。

## 2. Subnetting formula + 速查表

- **N + S + H = 32**；borrow 由 host 部分**最左**開始；mask = N 同 S 全 1、H 全 0。
- **Subnets = 2ⁿ**（**唔減 2**，Q40）；**usable hosts = 2ʰ − 2**。
- **Max borrow**：Class C **6**、B **14**、A **22**（最少留 2 個 host bits）。
- **Block size** = 256 − mask 嗰個 octet（.224 → 32；.240 → 16）。

| Class C borrow | Mask | Prefix | Subnets | Block | Hosts |
|---|---|---|---|---|---|
| 1 | 255.255.255.128 | /25 | 2 | 128 | 126 |
| 2 | 255.255.255.192 | /26 | 4 | 64 | 62 |
| 3 | 255.255.255.224 | /27 | 8 | 32 | 30 |
| 4 | 255.255.255.240 | /28 | 16 | 16 | 14 |
| 5 | 255.255.255.248 | /29 | 32 | 8 | 6 |
| 6 | 255.255.255.252 | /30 | 64 | 4 | **2**（router-to-router link，Q41） |

| Class B 常見 | Mask | Subnets | Hosts |
|---|---|---|---|
| borrow 4 | 255.255.240.0 /20 | 16 | 4,094 |
| borrow 6 | 255.255.252.0 /22 | 64 | 1,022 |
| borrow 7 | **255.255.254.0 /23**（Q11：100 subnets） | 128 | 510 |
| borrow 8 | 255.255.255.0 /24 | 256 | 254 |
| borrow 10 | 255.255.255.192 /26 | 1,024 | 62 |

## 3. 解題步驟

1. **要 X subnets** → 數 broadcast domains（每個 router LAN interface + **每條 router-to-router link**）→ 最細 n 令 **2ⁿ ≥ X** = **minimum bits**。
2. **要 Y hosts** → **Y = 最大 LAN 嘅 PCs + 1（router interface）** → 最細 h 令 **2ʰ − 2 ≥ Y** → **maximum bits = H − h**。
3. "Maximize hosts" → borrow **最少** bits。
4. **邊個 subnet**：block size → 搵 ≤ 個值嘅最大倍數 = subnet；下一個 subnet − 1 = broadcast（或者 **ANDing**：IP AND mask）。
5. **Subnet table**：`S.N# | Network address | Host range | Broadcast address`，每行 + block size，過 255 就入上一個 octet。
6. **Valid host configuration**：① **default gateway**（= 同一 LAN 嘅 router interface）② **mask** ③ **IP**（同 subnet、唔係 network / broadcast）。

## 4. 幅圖填 IP —— 5 條規則

1. **每個 broadcast domain 一個 network**（router 每個 interface 一個；serial link 都計）。
2. Classful：192.168.**1**.0、192.168.**2**.0…（第 3 個 octet 加 1）；Subnetted：x.0、x.32、x.64…（加 block size）。
3. **Router LAN interface = 第一個 usable**（.1 / .33…）；PCs 跟住（.2、.3…）。
4. **Router-to-router link**：第一部 router 第一個 usable、第二部第二個 usable。
5. **PC default gateway = 自己 LAN 嘅 router interface IP**；mask 全部一樣；**永遠唔用 network / broadcast address**。

## 5. Module 4 一句過

- **IP = connectionless, best-effort**（no acknowledgment，Q25）；Layer 3。
- **DHCP** 派「四樣嘢」：**IP address、subnet mask、default gateway、DNS server**；clients 用 DHCP，**servers 用 static**（Q30）；DORA = Discover → Offer → Request → Acknowledge（UDP 67 server / 68 client）。
- **NAT**（border router）：出去改 **source**（private → public）；返嚟改 **destination**（public → private）。
- **DNS**：resolve **host name → IP address**（port 53）；local DNS → ISP DNS → root → .com → authoritative。
- **ARP**：IP → MAC；**request = broadcast**（FF-FF-FF-FF-FF-FF），**reply = unicast**；結果存 **ARP cache**。
- 目的地喺**另一個 network** → ARP 搵 **default gateway 嘅 MAC**（Q46：攞到 Fa0/0 唔係 Fa0/1）。**Router 唔 forward broadcasts**（Q5）。
- **Router 轉發時：IP 唔變、MAC（L2 source + destination）每個 hop 換**（Q1、Q39）；MAC 換幾多次 = 經過幾多部 router。
- **Router**：Layer 3、用 **IP**、routing table、分隔 broadcast domains、唔識嘅目的地 **discard**。**Switch**：Layer 2、用 **MAC**、MAC table、唔識就 **flood**（Q6）。
- Routing table：**C = connected**、**R = learned by RIP**（outgoing interface = 收到 update 嗰個 interface，next hop = update 嘅 source IP）。
- **Metric**：RIP = **hop count**（揀最少）；EIGRP = **bandwidth**（+ delay；揀最大；path bandwidth = **最慢嗰條 link**）。

## 6. Module 5 一句過

| | **TCP** | **UDP** |
|---|---|---|
| Connection | **Connection-oriented**（three-way handshake） | **Connectionless** |
| Reliability | ACK + retransmission、sequence numbers、reassemble in order | **Best-effort**，冇 ACK；reliability 靠 **application layer**（Q22） |
| Flow control | **Windowing / sliding window** | 冇 |
| Overhead | 大 | 細、快 |
| Apps | HTTP 80、FTP 20/21、SMTP 25、Telnet 23、POP3 110 | DNS 53（TCP/UDP）、DHCP 67/68、TFTP 69、SNMP 161、VoIP / video |
| 共通 | **Port numbers** + **transport layer protocol**（Q44） | |

- Handshake：**SYN（SEQ=200）→ SYN-ACK（SEQ=1450, ACK=201）→ ACK（SEQ=201, ACK=1451）**；交換 initial SEQ、ports、window size。
- **ACK = 下一個想收嘅 number**（expectational）：SEQ 1000 + 500 bytes → ACK **1500**；冇 ACK → **retransmit**（Q24：transport layer）。
- **Window size** = 未收 ACK 前可以送幾多；receiver 決定、放喺每個 ACK；**dynamic sliding window** = flow control。
- Ports：**well-known 0–1023**（servers）、**registered 1024–49151**、**dynamic / private 49152–65535**（client source port）；reply 時 source / destination port **對調**。
- Transport layer 用 **port numbers、sequence numbers、acknowledgment numbers** 管理 data streams（Q16）。

## 7. 官方 47 題答案速查

| Q | Ans | Key | Q | Ans | Key |
|---|---|---|---|---|---|
| 1 | E | L2 source + destination | 25 | C | IP no acknowledgment |
| 2 | D | find paths between networks | 26 | C | Class C → most networks |
| 3 | A | dest IP vs routing table | 27 | A | Class A → most hosts |
| 4 | B | switch → router | 28 | A, D | Class A + loopback |
| 5 | B | router（no broadcasts） | 29 | B | public = unique on Internet |
| 6 | D | switch MAC / router IP | 30 | B | all servers static |
| 7 | C | gateway = Layer 3 | 31 | B | DHCP |
| 8 | C | broadcasts contained | 32 | C, D | auto IP + from local router |
| 9 | C | mask → which subnet | 33 | D | assign IP dynamically |
| 10 | B | one network, no gateway | 34 | C | ARP = broadcast |
| 11 | C | 255.255.254.0 | 35 | A | 254 |
| 12 | C | .224（27 hosts） | 36 | B | 255.255.255.0 |
| 13 | C | .240（14 hosts） | 37 | E | 192.168.32.255 |
| 14 | C | 30 | 38 | D, E, F | IP + mask + gateway |
| 15 | C | 172.32.0.0 | 39 | C, E | src MAC R5 / dst IP B |
| 16 | A, D, F | port / SEQ / ACK numbers | 40 | C | 16 networks / 14 hosts |
| 17 | C | negotiates a session | 41 | E | .252（/30） |
| 18 | B | TCP | 42 | B | .20 / .240 / gw .17 |
| 19 | B | UDP, connectionless | 43 | D | 172.16.192.160 |
| 20 | D | DNS | 44 | C, F | ports + transport layer |
| 21 | D | track conversations | 45 | A, B | .255.240 / .192.0 |
| 22 | A, D, E | no guarantee / app reliability / connectionless | 46 | E | Fa0/0 MAC（gateway） |
| 23 | D | Transport | 47 | C | default gateway wrong |
| 24 | D | transport（retransmission） | | | |

[[trainer:quiz/wrong|📕 最後再做一次錯題本]]
