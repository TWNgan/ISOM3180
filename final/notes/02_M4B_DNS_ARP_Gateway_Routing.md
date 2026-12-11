# 📗 Module 4-B：DNS · ARP · Default Gateway · Routing

> **Final Study Guide（M4 後半）列明：** DNS Request and Reply、Address Resolution Protocol (ARP)、Default Gateway、Comparing the Benefits of Routing and Switching、Comparing Routers and Switches、Routing Protocol、Connected Routes Only, on R1 and R2、Using Metrics to Pick the Best Routes、Route Types
>
> 🎯 對應官方 Review Q：**Q1–Q7、Q10、Q20、Q34、Q38、Q39、Q46、Q47**（14 題），另外 Q8、Q9、Q32、Q42 都用到呢章嘅概念。
>
> ✍️ Short answer 高危：**「送 data 之前要做咩」完整流程**（教授親口講「I am going to test」）、**每段 link 嘅 IP / MAC 表**、**幅圖填 default gateway**。
>
> ⏱️ 時間唔夠：先讀 **第 4–9 節** + 🔥 秒殺重點。（DHCP、NAT、classes 喺 M4-A 嗰章。）

---

## 1. 🗣️ 教授考試提示（先睇呢度）

| ✅ 教授話要識 / 會考 | ❌ 教授話唔使記 |
|---|---|
| 送 data 前嘅完整流程：6 addresses → DNS → ARP → three-way handshake → data | Routing protocol 名單（RIP、IGRP、EIGRP、OSPF）：「I'm not going to ask which ones」 |
| IP 唔變，MAC 每經一部 router 都換（Q1、Q39） | RIP「every 30 seconds」呢個 timer |
| Slide 54「ultimate challenge」：PC1、R1、R2 各自點樣決定 MAC | ACL 點樣運作（只需要知 router security 較強） |
| RIP 揀 lowest hop count，EIGRP 揀 highest bandwidth | 去 ISP 嘅 static / default route（UK 女朋友例子） |
| Host config 檢查次序：gateway → mask → IP（Q42、Q47） | — |

> 🗣️ 教授：「So this is the process of sending… remember that. I am going to test.」（17 Nov）

> 🗣️ 教授：「Usually IP address do not change… both source and destination MAC address keep changing.」（13 Oct）

> 🗣️ 教授：「EIGRP defines the best as path having the higher bandwidth, keep that in mind… for RIP, which is the hop count.」（15 Oct）

MC 技巧：每題先 **underline keywords**；堂上冇教過嘅選項，通常唔係答案。

> 🗣️ 教授：「If I don't talk about it, that cannot be the correct answer.」（20 Oct）

---

## 2. 大圖：一部 PC 要知道啲咩先可以通訊？

### 2.1 四個設定（DHCP 一次過俾晒）
**To operate in a network, a host needs four settings: IP address, subnet mask, default gateway and DNS server address.**
→ 用 DHCP 嘅話，四樣都係自動攞（M4-A）。

> 🗣️ 教授：「These four things are very important to operate in network environment.」（13 Oct）

### 2.2 六個 address（17 Nov 版本 = 13 Oct 嘅 4 個 + port）
**In TCP/IP communications, a datagram on a local-area network must contain both a destination MAC address and a destination IP address.**（slide 35）
→ 所以先要 **DNS（name → IP）** 同 **ARP（IP → MAC）**。

| Layer | 自己（source） | 對方（destination） |
|---|---|---|
| Transport：**Port** | **Dynamic port**（例如 49152），開 browser 時分配 | Server 嘅 **well-known port**（例如 HTTP = 80） |
| Network：**IP** | **DHCP**（或者 static） | **DNS**（**先**搵 IP） |
| Data link：**MAC** | 自己部機嘅 **NIC** | **ARP**（**後**搵 MAC）：同一個 network 就搵對方，唔同就搵 **default gateway** |

| Protocol | 做咩 | 英文一句（MC 用嚟分選項） |
|---|---|---|
| **DHCP** | 自動派 IP（連 mask、gateway、DNS） | **assigns IP addresses dynamically to hosts** |
| **DNS** | Name → IP | **resolves host names to IP addresses** |
| **ARP** | IP → MAC | **finds the MAC address for a known IP address** |

⚠️ 陷阱：**DHCP 俾你嘅係 default gateway 嘅 IP，唔係 MAC**。Gateway 嘅 MAC 一定要靠 ARP。

> 🗣️ 教授：「DHCP give a MAC address? Which address give to my DHCP? IP.」（13 Oct）

⚠️ 陷阱：**MAC address 唔可以 configure**，佢係嚟自 NIC。所以 Q32 E、Q38 A/B 全部錯。

> 🗣️ 教授：「We cannot configure MAC address… We obtain MAC address from NIC.」（24 Nov）

---

## 3. DNS（Domain Name System）

### 3.1 點解要 DNS？
**DNS is an Application layer protocol that resolves host (domain) names to IP addresses.**
→ 用家打嘅係 domain name（www.cisco.com），但 packet 要寫 destination IP，所以 PC 要先問 DNS server。

- **TCP/IP needs a way to let a computer find the IP address of another computer based on its name.**（slide 35）
- **The DNS server's IP address can be preconfigured or learned using DHCP.**（slide 36）→ 即係四個設定之一。
- 屋企有冇 DNS server？有，喺你嘅 **ISP** 嗰度。UST 有自己嘅 DNS server，記住晒全部 UST servers（例如 Canvas）。
- DNS 用 well-known port **53**（TCP、UDP 都用，M5 slide 27）。

> 🎯 Review Q20：邊個 Application layer protocol resolve host names 做 IP？→ **D. DNS**。教授話：「Easy, right? I don't want to even talk about it」。

### 3.2 DNS Request and Reply（slide 38）
Hannah（10.1.1.1）問 DNS server「What is Jessie's IP address?」，DNS 回覆「Jessie's IP address is 10.1.1.2.」之後 Hannah 再用 **ARP** 搵 Jessie 嘅 MAC。

- **Hannah knows her own name, IP address and MAC address because they are configured in advance. To find Jessie's IP and MAC address, she uses DNS and ARP.**（slide 36）

### 3.3 DNS Hierarchy（教授版本，要識講）
例子：UST 部 PC 想上 **www.cisco.com**：

| 步驟 | 邊個問邊個 | 發生咩事 |
|---|---|---|
| 1 | UST PC → **UST DNS server**（local DNS） | UST DNS table 淨係有 UST 嘅 servers，搵唔到 |
| 2 | UST DNS → **UST 嘅 ISP DNS server** | 都冇 |
| 3 | ISP DNS → **Root DNS server** | Root 知道邊個負責每個 top-level domain（.com、.org、.hk、.cn…） |
| 4 | Root → **.com**（top-level domain server） | .com 知道 cisco.com 嘅 DNS server 喺邊（Cisco 喺 .com 註冊） |
| 5 | .com → **Cisco DNS server**（目的地自己嘅 DNS） | 查到 www.cisco.com = IP-100 |
| 6 | 答案**原路返**：Cisco DNS → .com → root → ISP DNS → UST DNS → PC | PC 攞到 IP，跟住先做 ARP / 連線 |

- 如果個名 UST DNS 本身已經有（例如 www.canvas.ust.hk），第 1 步就答到。
- **Caching**：第二次上同一個網快好多，因為答案已經存咗喺最近嗰部 DNS server。
- **打錯字**：成條鏈搵晒都冇，就回 error message。
- 開 server 要 **register**（UST 喺 .hk、Cisco 喺 .com）。

![DNS Hierarchy：Root → Top-level domain → cisco.com 自己嘅 DNS server (slide 39)](../img/slides/M4_dns_hierarchy.jpg)

- Slide 39 入面叫「Local DNS server」嗰部係 **cisco.com 自己嘅 DNS**（"I have the records for www.cisco.com"），即係教授講嘅「destination DNS」。

![教授手寫：UST PC → UST DNS → UST ISP DNS → Root（M4 Supplementary）](../img/slides/M4s_dns.jpg)

✍️ **Short answer 英文範本：**

> The PC sends a DNS request containing the domain name to its local (UST) DNS server. If the local DNS server cannot resolve it, the request is passed to the ISP's DNS server, then to a root DNS server, then to the top-level domain (.com) server, and finally to the destination domain's own DNS server, which returns the IP address. The reply travels back to the PC, and the answer is cached for next time.

📝 現實中通常係 local / ISP DNS（resolver）自己逐個問 root → TLD → 目的地 DNS，答案唔會真係逐層傳返。**考試照寫教授版本**。

---

## 4. ARP（Address Resolution Protocol）

### 4.1 定義 + ARP table
**ARP (Address Resolution Protocol) finds the MAC address that belongs to a known IP address on the same LAN (IP → MAC).**

**Some devices keep ARP tables (ARP cache), which contain the IP addresses and MAC addresses of other devices connected to the same LAN.**（slide 40）

| 問題 | 答案 |
|---|---|
| 邊啲 device 有 ARP table？ | **PCs 同 routers**（switch 冇，switch 有嘅係 switching table） |
| 入面有咩？ | **鄰居**嘅 IP ↔ MAC（加 time stamp），**唔包自己** |
| 點樣填？ | **Dynamic**：收到 message 時記低佢嘅 **source IP + source MAC**（同 switch 用 source MAC 建 table 一樣道理） |
| 幾時刪？ | Timeout：**depends on the OS, typically a few hours**（slide 41） |
| 一開始？ | **Empty**，所以要發 ARP request |
| Lab 指令 | `arp -a` 睇 ARP table；`arp -d` 刪 entries |

### 4.2 ARP Request / ARP Reply
**If a host knows the IP address but not the MAC address, it builds an ARP request and broadcasts it to all devices on the LAN (destination MAC = FF-FF-FF-FF-FF-FF). The destination device responds with an ARP reply (unicast) containing its MAC address.**（slide 42）

教授 handout 例子（PC1 想搵 PC3，ARP table 全部空）：

| Message | IP (S, D) | MAC (S, D) | 類型 | 收到嗰部記低咩 |
|---|---|---|---|---|
| **ARP request**：PC1 → 成個 LAN | (IP-1, IP-3) | (MAC-1, **FF-FF-FF-FF-FF-FF**) | **Broadcast** | PC3 記低 IP-1 → MAC-1 |
| **ARP reply**：PC3 → PC1 | (IP-3, IP-1) | (MAC-3, MAC-1) | **Unicast** | PC1 記低 IP-3 → MAC-3 |

- IP-1 嚟自 DHCP，IP-3 嚟自 DNS，MAC-1 嚟自 NIC。Destination MAC 唔知又唔可以留空，所以寄俾「everybody」，即係 12 個 F。
- Reply 嘅目的地直接用 request 入面寄件人嘅地址：「sender's address becomes the receiver」。

> 🗣️ 教授：「Can I leave the message without receiver's address? … No… send it to everybody.」（13 Oct）

![Example of the ARP Process：ARP broadcast → ARP reply (slide 44)](../img/slides/M4_arp_example.jpg)

![教授手寫：ARP request / reply + 兩邊 ARP table；中間有 router 就 Discard（M4 Supplementary）](../img/slides/M4s_arp.jpg)

📝 現實中 ARP 唔係裝喺 IP packet 入面（ARP message 自己帶 sender / target IP），但教授用 IP (S, D) 格式填表，**考試照跟**。

### 4.3 ARP 過唔到 router
**An ARP request is a broadcast, and routers do not forward broadcasts (each router interface is a separate broadcast domain). So a host can only ARP for devices in its own network.**
→ 如果 PC1 同 PC3 中間有 router，PC1 嘅 ARP request 去到 router 就被 **discard**。PC3 永遠收唔到、唔會 reply，所以 PC1 永遠學唔到 PC3 嘅 MAC。解決方法係 **default gateway**（第 5 節）。

> 🗣️ 教授：「One broadcast doesn't go to other broadcast domain.」（13 Oct）

> 🎯 Review Q34：ARP cache 係空，下一步點搵 destination MAC？→ **C. sends an ARP request as a broadcast to all hosts in the local network**。

⚠️ 陷阱：D「unicast to the default gateway」係錯嘅。**ARP request 永遠係 broadcast**，就算問緊 gateway 嘅 MAC 都係。只有 **reply 先係 unicast**。

> 🎯 Review Q46：Workstation 1 ping Router 1 嘅 **Fa0/1**，佢 ARP 攞到邊個 MAC？→ **E. 00-08-A3-B6-CE-02（Fa0/0）**。

⚠️ 陷阱：唔好揀 F（Fa0/1 = …CE-03）！Fa0/1 喺**另一個 network**，所以 WS1 ARP 嘅係 **default gateway，即 Fa0/0**。ARP broadcast 最遠只去到 router，永遠攞唔到 Fa0/1 嘅 MAC。兩部 switch 嘅 MAC（C、D）亦唔會係答案。

> 🗣️ 教授：「Is it possible broadcast message can go up to here? No, the maximum can go up to the router.」（26 Nov）

---

## 5. Default Gateway

### 5.1 定義
**The default gateway is the IP address of the router interface that connects to the network segment on which the source host is located. It must be in the same network as the host.**（slide 45）
→ 即係「我最近嗰部 router」喺**我自己 LAN 嗰邊**嘅 interface。

> 🗣️ 教授：「Who is my nearest router? My nearest router is my default gateway.」（13 Oct）

- Gateway 嘅 **IP** 由 DHCP 俾。佢嘅 **MAC** 就用 ARP 問：PC 同 gateway 之間冇 router，所以 ARP 過到，router 會 reply。
- Default gateway 係一部 router，所以係 **Layer 3（network layer）**。

> 🎯 Review Q7：做 default gateway 嘅 device 喺 OSI 邊一層？→ **C. Layer 3**。

### 5.2 Host 點樣決定：比較 network part（slide 46）
**With a default gateway set, the host compares the destination IP address with its own IP address. If the destination is in another network, the destination MAC address is the default gateway's MAC address, while the destination IP address is still the final destination's IP address.**

1. 用 **subnet mask** 搵出自己 IP 同 destination IP 嘅 **N part**（M6 嘅 H 變 0 / ANDing。🎯 Review Q9：subnet mask 決定 IP 屬於邊個 subnet）。
2. **N part 一樣**：同一個 network，ARP table / ARP request 問 **destination IP**，攞 destination MAC。
3. **N part 唔同**：另一個 network，ARP table / ARP request 問 **default gateway IP**。Frame 嘅 **destination MAC = gateway MAC**，**destination IP = 最終目的地**。

> 🗣️ 教授：「Compare my IP and the destination IP.」（13 Oct，答「send ARP request 之前做咩」）

- 背後規則：**Same broadcast domain = same N part；different broadcast domain = different N part.**
- 📝 教授喺 M4 用 class 嚟比較（例如 Class C = N.N.N.H）。有 subnetting 嘅話就用 subnet mask 搵 N part，道理一樣。

### 5.3 教授 handout 例子（「starting from 192.168.10.0」）

| Device | IP | Default gateway |
|---|---|---|
| Router E0 | 192.168.10.1 | — |
| PC1 | 192.168.10.2 | 192.168.10.1 |
| PC2 | 192.168.10.3 | 192.168.10.1 |
| Router E1 | 192.168.11.1 | — |
| PC3 | 192.168.11.2 | 192.168.11.1 |

- PC1 → PC2：192.168.10 = 192.168.10，**同一個 network**，直接 ARP PC2。
- PC1 → PC3：192.168.10 ≠ 192.168.11，**唔同 network**，交俾 gateway 192.168.10.1（MAC-E0）。

⚠️ 陷阱：**192.168.10.0 係 network address，唔可以 assign**。Router 另一邊係另一個 broadcast domain，要用**新嘅 N part**（192.168.11.x），唔可以用 192.168.10.4。

- Tip：router interface 用第一個 host address（.1），教授話係「good practice」。

![Host Logic：PC1 ARP 問 default gateway 10.1.1.251 嘅 MAC，然後送 frame (slide 48)](../img/slides/M4_gateway_logic.jpg)

![教授手寫：192.168.10.x / 192.168.11.x 例子 + 每部 router 都換 MAC 嘅 chain（M4 Supplementary）](../img/slides/M4s_default_gateway.jpg)

[[trainer:assign?mode=classful|🗺️ 練習：幅圖填 IP + default gateway]]

### 5.4 Review Q 集中營

> 🎯 Review Q10：5 部 PC 接同一個 hub，冇 set default gateway，但全部 ping 到對方。→ **B. The hosts are all in one network, so default gateway information is not needed.** 同一個 network 嘅 N part 一樣，直接 ARP 就得。Gateway 只係去**另一個 network** 先會用到。

> 🎯 Review Q38：Router PADI 將 Host B 同 File Server 分隔喺兩個 network。Host B 要 configure 乜？→ **D, E, F：unique host IP + subnet mask + default gateway**。File server 喺另一個 network，所以一定要 gateway。A/B 係 MAC，唔可以 configure；C（Switch A 嘅 IP）唔需要，switch IP 只係用嚟 remote management。

> 🎯 Review Q47：Host A ping 到 Host B，但 ping 唔到 R3（172.16.3.2）；Host A 嘅 gateway 係 172.16.3.1。→ **C. default gateway 錯**，應該係 R1 喺 A 個 LAN 嘅 **172.16.1.1**。A↔B 喺同一個 LAN，唔使 gateway，所以 local ping 冇問題。

> 🎯 Review Q32 D：`ipconfig /all` 入面 DHCP Server = Default Gateway = 192.168.1.1，所以 IP 係「the router on the local LAN segment」俾嘅。

**Host configuration 檢查次序（Q42、Q47，教授話「Very important」）：**

| 次序 | Check 咩 | 點樣 check |
|---|---|---|
| ① | **Default gateway** | 必須 = host **自己 LAN** 嗰個 router interface IP（唔係 switch IP、唔係 router 另一邊嘅 interface、唔係第二部 router） |
| ② | **Subnet mask** | 同題目嘅 /n 一致（用 the table，例如 /28 = 255.255.255.240） |
| ③ | **IP address** | N part 同 gateway 一樣，而且唔係 network / broadcast address |

> 🗣️ 教授：「First, default gateway. Second, subnet mask. Third, IP address.」（26 Nov）

- Q42（M6 章詳解）：gateway 一定係 Router1 LAN interface 192.168.100.17，第一步已經得返 **B**。

⚠️ 陷阱：**local ping OK、remote ping 唔得，第一個懷疑 default gateway**。

---

## 6. ⭐ 送 Data 之前嘅完整流程（教授：「I am going to test」）

> 🗣️ 教授：「If I want to send the data to somebody, what is the very first thing to do? … Six addresses.」（17 Nov）

| 步 | 做咩 | 用咩 |
|---|---|---|
| 1 | 攞自己嘅 **MAC** | 自己 **NIC** |
| 2 | 攞自己嘅 **IP**（連 mask、gateway、DNS） | **DHCP** |
| 3 | 攞 **ports** | 自己用 **dynamic port**（例如 49152）；server 用 **well-known port**（例如 80） |
| 4 | **先**搵 destination **IP** | **DNS** request → DNS reply |
| 5 | 決定 ARP 邊個 | 比較 N part：一樣就問 destination，唔同就問 **default gateway** |
| 6 | **後**搵 destination **MAC** | 查 **ARP table**；冇就發 **ARP request（broadcast）**，收 **ARP reply（unicast）** |
| 7 | **TCP three-way handshake** | SYN（ISN x）→ SYN + ACK（ISN y，ACK x+1）→ ACK（ACK y+1）；講好 **ISN、window size、port numbers** |
| 8 | **Send data** | 「Now only we can send」 |

✍️ **Short answer 英文範本：**

> Before sending data, the host must obtain six addresses. (1) Its own MAC address comes from its NIC. (2) Its own IP address, together with the subnet mask, default gateway and DNS server, comes from the DHCP server. (3) Its source port is a dynamic port; the destination port is the server's well-known port (e.g. 80). (4) The destination IP address is found first, by sending a DNS request with the domain name to the DNS server. (5) The host compares the network part of its own IP address with that of the destination. If they are the same, it looks up the destination IP address in its ARP table; if they are different, it looks up the default gateway's IP address. (6) If there is no entry, it broadcasts an ARP request and records the MAC address from the ARP reply. (7) TCP then establishes the connection with a three-way handshake (SYN, SYN-ACK, ACK), agreeing the initial sequence numbers, window size and port numbers. (8) Only then is the data sent.

[[trainer:tcp?type=handshake|🤝 練習：Three-way handshake（SEQ / ACK）]]

---

## 7. IP vs MAC：每過一個 hop 點樣變？

### 7.1 規則
**The source and destination IP addresses do not change from end to end, except at a NAT router, which translates between private and public addresses. Every router de-encapsulates the frame and builds a new one, changing both the source and destination MAC addresses. Therefore the number of MAC address changes equals the number of routers.**

| | IP（Layer 3） | MAC（Layer 2） | Port（Layer 4） |
|---|---|---|---|
| 沿途變唔變？ | **唔變** | **每部 router 都換 source + destination** | 唔變 |
| 例外 / 備註 | **NAT**（last router before ISP）：出去時 source 由 private 變 public，返嚟時 destination 由 public 變 private | **Switch 永遠唔改**任何 address | Router 只 de-encapsulate 到 Layer 3 |
| 點解？ | Logical、**globally significant**，用嚟搵 path | Physical、**locally significant**，只喺一條 link 上面有用 | — |

> 🗣️ 教授：「Private to public, public to private, we change the address, otherwise we don't change address.」（13 Oct）

**每條 link 嘅 MAC 點樣填：**
- **Source MAC** = 而家**送出** frame 嗰個 interface（如果係 router，就係佢嘅 **outgoing interface**）。
- **Destination MAC** = 呢條 link 另一邊**接收**嗰個 interface（下一部 router，或者最終嘅 host）。

通用模板（PC A → R1 → R2 → PC B，A ping B）：

| Link | Src IP | Dst IP | Src MAC | Dst MAC |
|---|---|---|---|---|
| PC A → R1 | A | B | A | R1（近 A 嗰邊） |
| R1 → R2 | A | B | R1（outgoing） | R2（入口） |
| R2 → PC B | A | B | R2（outgoing） | B |

- B 回覆（echo reply）時：IP 調轉（src = B、dst = A），MAC 一樣逐段重新填。

⚠️ 陷阱：Router → PC3 嗰段，source MAC 係 **MAC-E1（outgoing interface）**，唔係 MAC-E0。堂上好多同學答錯呢個位。

### 7.2 MAC 變幾多次？
PC1 – A – B – C – D – E – PC2：一共 6 段 frame，即係 **original + 5 次 change = 5 部 router**。

> 🗣️ 教授：「How many times change? Five times. Equal to? … Number of routers.」（13 Oct）

⚠️ 陷阱：答「6」即係數咗 frame / link 數目。**Change 次數 = router 數目**。

### 7.3 Review Q

> 🎯 Review Q1：Router 由一個 Ethernet interface 收 frame，再由另一個 interface 送出之前，會改咩 address？→ **E. the Layer 2 source and destination address**（Layer 3 唔改）。

> 🎯 Review Q39：Host A ping Host B，R5 由 Ethernet interface 送去 B 嘅 frame 入面有咩？→ **C（source MAC 5555.AAAA.6666）+ E（destination IP 192.168.10.134）**。

| Link | Src MAC | Dst MAC | Src IP | Dst IP |
|---|---|---|---|---|
| Host A → R4 | BBBB.3333.5677 | 9999.DADC.1234 | 192.168.10.34 | 192.168.10.134 |
| R4 → R5（serial） | serial L2 | serial L2 | 192.168.10.34 | 192.168.10.134 |
| **R5 → Host B** | **5555.AAAA.6666（C）** | DDDD.4444.1357 | 192.168.10.34 | **192.168.10.134（E）** |

- A ✗：.129 係 R5 自己嘅 IP，source IP 由頭到尾都係 Host A 嘅 .34。
- B ✗、F ✗：BBBB…（Host A）同 9999…（R4）係第一段 link 先有嘅 MAC。
- D ✗：.33 係 R4（Host A 嘅 gateway），唔會出現喺 IP header。

[[trainer:hop|📦 練習：每個 hop 嘅 IP / MAC + ARP（Q1、Q39、Q46 款）]]

---

## 8. Router 點樣決定送去邊？（slide 54「ultimate challenge」）

> 🗣️ 教授：「Not easy. Very challenging… But if you can make it, you understand everything.」（13 Oct）

### 8.1 邊部機有咩 table（教授簡化版）

| Device | Table | 用嚟做咩 |
|---|---|---|
| **PC** | 淨係 **ARP table** | IP → MAC |
| **Router** | **ARP table + routing table** | Routing table：destination network → outgoing interface + next-hop IP；ARP table：next-hop IP（或 destination IP）→ MAC |
| **Switch** | **Switching table**（MAC / CAM table） | Destination MAC → port（flood / forward / filter） |

📝 現實中 PC 都有一個細 routing table，有 management IP 嘅 switch 都有 ARP table。**考試跟教授版本：PC 淨係有 ARP table**。

### 8.2 Slide 54：PC1（172.16.1.1）→ PC3（172.16.3.3）

![Use of the ARP Cache in Routing：PC1 → R1 → R2 → PC3 (slide 54)](../img/slides/M4_arp_cache_routing.jpg)

| 段 | 邊個決定 | IP (S → D) | MAC (S → D) | 點樣決定 |
|---|---|---|---|---|
| ① PC1 → R1 | PC1 | 172.16.1.1 → 172.16.3.3 | PC1 → **R1 FA0/0** | N part 172.16.1 ≠ 172.16.3，用 gateway **172.16.1.251**；查 PC1 ARP table，得 R1-FA0/0-MAC |
| ② R1 → R2 | R1 | 不變 | **R1 FA0/1 → R2 FA0/0** | R1 routing table：172.16.3.0 → out **FA0/1**、next hop **172.16.2.252**；再查 R1 ARP table 搵 172.16.2.252，得 R2-FA0/0-MAC |
| ③ R2 → PC3 | R2 | 不變 | **R2 FA0/1 → PC3** | R2 routing table：172.16.3.0 → out **FA0/1**、next hop **N/A**（directly connected）；所以查 R2 ARP table 搵 **packet 嘅 destination IP 172.16.3.3**，得 PC3-MAC |

- 任何一步 ARP table 冇 entry：就向嗰個 IP 發 **ARP request**，收到 reply 再填 table。
- 2 部 router，所以 MAC pair 換 2 次；三段嘅 IP 都一樣。

### 8.3 Router forwarding 步驟（英文背）
1. **The router receives the frame and de-encapsulates it up to Layer 3 to read the destination IP address.**
2. **It matches the network part of the destination IP address with the networks in its routing table to find the outgoing interface and the next-hop IP.** 搵唔到就 **discard**（router 唔會 flood）。
3. **If there is a next hop, it looks up the next-hop IP in its ARP table. If the network is directly connected (no next hop), it looks up the packet's destination IP instead.** 都冇就發 ARP request。
4. **It re-encapsulates the packet in a new frame: the source MAC is its outgoing interface and the destination MAC is the MAC it just found. The IP header is unchanged.**

> 🗣️ 教授：「If there is a next hop, we look at the next hop IP… in the ARP table.」（15 Oct）

- **Next-hop router** = 向目的地方向嘅下一部鄰居 router。**Next-hop IP** = 嗰部鄰居喺**共用 link** 上面嘅 interface IP（例如 R1 嘅 next hop 172.16.2.252 = R2 FA0/0）。

> 🎯 Review Q3：Router 點樣決定收到嘅 frame 內容要 forward 去邊？→ **A. by matching destination IP addresses with networks in the routing table**。

⚠️ 陷阱：好多人揀 **B（ARP table）**。ARP table 係**查完 routing table 之後**先用，用嚟搵 next-hop 嘅 MAC。C（CAM table）係 switch 用嘅；D（送去入口以外全部 interface）係 flooding。

> 🗣️ 教授：「Router look at which table? … Routing table, so why you guys pick B?」（24 Nov）

### 8.4 加埋 switch（slide 55）：三種 table

![Comparing Routing and Switching Logic：SW1/SW2/SW3 CAM table + R1/R2 routing table (slide 55)](../img/slides/M4_routing_vs_switching.jpg)

- 每部 switch 只睇 **destination MAC**，查 CAM table 之後 forward（SW1：R1-FA0/0-MAC → F1；SW2：R2-FA0/0-MAC → F3；SW3：PC3-MAC → F2）。
- Frame 入面嘅 MAC 同 slide 54 **完全一樣**，因為 switch 唔改 address。

> 🗣️ 教授：「Switches don't change. Switch refers only. Only routers change the address.」（15 Oct）

---

## 9. Routing vs Switching；Router vs Switch

### 9.1 Routing 係咩？
- **Routing is the process of finding the most efficient path from one device to another.**（slide 52）
- **Path determination enables a router to compare the destination address to the available routes in its routing table, and to select the best path.**（slide 51）
- **A router has two key functions: (1) maintain its routing table and make sure other routers know of changes in the network topology; (2) when packets arrive at an interface, use the routing table to decide where to send them.**（slide 52）
- Routing table 只記 **network address（N.0）**，每個 network 一條 entry，而且只留 **best path**。
- 比喻：冇 Google Maps 揸車去機場接女朋友，每個迴旋處都睇 road sign 上面嘅飛機標誌揀出口。**Routing table 就係 road sign**。

> 🗣️ 教授：「Router has routing table. Routing table is like a road sign.」（13 Oct）

> 🎯 Review Q2：Routing process 嘅 primary purpose？→ **D. to find paths from one network or subnet to another**。A（propagate broadcasts）✗：router 唔 forward broadcast；B（map IP → MAC）✗：嗰個係 ARP；C（送去全部 interfaces）✗：嗰個係 flooding。

### 9.2 Router vs Switch（slide 56、57 + 教授補充）
- **Switches provide the performance benefits of making collision domains smaller and providing full-duplex transmission.**（slide 56）
- **Routers provide a method of using sophisticated security tools such as access control lists (ACLs).**（slide 56）

![Comparing Routers and Switches (slide 57)](../img/slides/M4_router_vs_switch.jpg)

| Feature | Router | Switch |
|---|---|---|
| Relative speed | **Slower** | **Faster** |
| OSI layer used for the forwarding decision | **Layer 3** | **Layer 2** |
| Address forwarding is based on | **IP** | **MAC** |
| Table | Routing table（+ ARP table） | Switching / MAC / CAM table |
| Separates **broadcast** domains? | **Yes** | **No** |
| Separates **collision** domains? | **Yes** | **Yes** |
| Security | **Stronger**（ACL） | Weaker |
| Destination 唔喺 table | **Discard** | **Flood** |
| Broadcast（FF-FF-FF-FF-FF-FF / 255.255.255.255） | **唔 forward**（但可以 reply） | Flood |
| 改唔改 address？ | 改 source + destination MAC | 乜都唔改 |

**點解 switch 快啲（3 個原因，用英文寫）：**
1. **A switch only de-encapsulates up to Layer 2 ("one up, one down"), while a router must go up to Layer 3 ("two up, two down").**
2. **A router must make complex best-path decisions; a switch does not.**
3. **A routing table is bigger and more complex than a switching table.**

- 但係問「Which is a better device?」，教授答「**Of course, router.**」因為佢 security 強：ACL 做到 restricted access，例如學生入到 email server 但入唔到 exam server。ACL 細節 ISOM 3380 先教，唔考。

> 🗣️ 教授：「Router can reply to a broadcast message, but router will never forward it.」（24 Nov）

> 🎯 Review Q4：Hub → Layer 2 switch → Internet，老師應該建議乜？→ **B. Replace the Layer 2 switch with a router**。要連去另一個 network / Internet，一定要 Layer 3 device。Transceiver 堂上冇教，唔係答案。

> 🎯 Review Q5：邊種 device 因為唔 forward broadcasts 而加強 security？→ **B. router**。

> 🎯 Review Q6：Switch 同 router 用乜做 forwarding decision？→ **D. Switches use MAC addresses. Routers use IP addresses.**

> 🎯 Review Q8（M6）：Subnetting 點樣提供 security？→ **C. The broadcasts are contained within a subnet.** Subnet 之間要經 router，router 唔 forward broadcast，仲可以加 ACL。

---

## 10. Routed Protocol vs Routing Protocol

![Routed Protocol vs Routing Protocol (slide 58)](../img/slides/M4_routed_vs_routing.jpg)

| | **Routed protocol** | **Routing protocol** |
|---|---|---|
| 英文定義 | **A protocol that transfers data from one host to another across a router; its network-layer address gives a router enough information to forward the packet to the next device and ultimately to its destination.** | **A protocol used between routers to exchange routing tables and share routing information, so routers can update and maintain their routing tables through routing updates.** |
| 做咩 | 裝住**用家嘅 data**，俾人 route | Routers 之間「**gossip**」，交換路線資料 |
| 例子 | **IP**、IPX、AppleTalk（而家 99% 都係 IP） | RIP、IGRP、EIGRP、OSPF（**名唔使背**） |

**Routing protocols determine the path that routed protocols follow to their destinations.**（slide 58）

⚠️ 陷阱：**IP 係 routed protocol**，唔係 routing protocol；**RIP 先係 routing protocol**。

> 🗣️ 教授：「For our exam, no need to memorize them.」（15 Oct，講 routing protocol 名單）

---

## 11. Routing Table 點樣建立？

### 11.1 Routing table 有咩欄（slide 69）
- **Protocol type**：the type of routing protocol that created the entry（**C** = connected，**R** = learned by RIP）。
- **Destination / next-hop association**：the destination is either directly connected, or reached via another router called the **next hop**。
- **Routing metric**：used to determine a route's desirability（例如 hop count）。
- **Outbound interface**：the interface the data must be sent out of to reach the destination。
- 教授 handout 嘅欄位：Source／Network address／Next hop／Distance (metric)。

### 11.2 Connected routes only（slide 61）
**Initially, a router knows only its directly connected networks. These appear in the routing table as connected routes (C), with no next hop.**
- 3 個 network（172.16.1.0、172.16.2.0、172.16.3.0），即係 **3 個 broadcast domains**。

| Router | Source | Network | Out int. | Next hop |
|---|---|---|---|---|
| R1 | C | 172.16.1.0 /24 | FA0/0 | N/A |
| R1 | C | 172.16.2.0 /24 | Se0/0 | N/A |
| R2 | C | 172.16.2.0 /24 | Se0/0 | N/A |
| R2 | C | 172.16.3.0 /24 | FA0/1 | N/A |

- 呢個時候 R1 **唔知道** 172.16.3.0，所以去 3.0 嘅 packet 會被 **discard**。
- Slide 62 將 R1–R2 條 link 改畫成 Ethernet（R1 FA0/1、R2 FA0/0）。

### 11.3 Learned route：R1 點樣學到 172.16.3.0（slide 62）
1. R2 由 FA0/0 **broadcast 一個 RIP update**：source IP **172.16.2.252**、destination **255.255.255.255**、UDP，內容係「**172.16.3.0, metric 1**」。
2. R1 喺 **FA0/1** 收到。
3. R1 加一條：**R　172.16.3.0　255.255.255.0　out FA0/1　next hop 172.16.2.252**。

**Rule: for a learned route, the outgoing interface is the interface on which the routing update arrived, and the next-hop IP is the source IP address of the update.**

> 🗣️ 教授：「The routing messages enter through the FA0/1, that's the outgoing interface; routing message's source address, copy.」（15 Oct）

![R1 收到 RIP update，加 R 172.16.3.0 via FA0/1、next hop 172.16.2.252 (slide 62)](../img/slides/M4_rip_update.jpg)

- **Each router sends routing updates to the routers on the same subnets, listing the routes it knows; eventually all the routers learn all the routes.**（slide 63）
- RIP update 本身係 broadcast，只會去到同一條 link 嘅鄰居。所以消息係「neighbour to neighbour」咁傳：slide 72 入面 C 話俾 B 知，B 再話俾 A 知；每次 next hop 都係講消息嗰部 router 喺共用 link 上面嘅 IP。

### 11.4 Slide 70：數 broadcast domains + 讀 routing table

![Routing Tables：兩部 router、5 個 networks (slide 70)](../img/slides/M4_routing_tables.jpg)

| 左邊 router（Learned、Network、Hop、Interface） | 右邊 router（Learned、Network、Hop、Interface） |
|---|---|
| C　192.168.11.0　0　E0 | C　192.168.21.0　0　E0 |
| C　192.168.12.0　0　E1 | C　192.168.22.0　0　E1 |
| C　192.168.20.0　0　S0 | C　192.168.20.0　0　S1 |
| R　192.168.21.0　1　S0 | R　192.168.11.0　1　S1 |
| R　192.168.22.0　1　S0 | R　192.168.12.0　1　S1 |

- 一共 **5 個 broadcast domains**：11.0、12.0、20.0、21.0、22.0。
- Connected 嘅 hop = **0**；learned（R）嘅 hop = **1**。Learned route 嘅 interface 係向住鄰居嗰個（S0 / S1）。

⚠️ 陷阱：**兩部 router 中間嗰條 serial link（192.168.20.0）都係一個 network / broadcast domain**。

> 🗣️ 教授：「How many broadcast domains? The exam is coming… Five broadcast domains.」（15 Oct）

---

## 12. Metrics：點樣揀 best route？

### 12.1 定義
**When there is redundancy, a router can learn multiple routes to the same network. Routing protocols determine the best route by using a metric, which measures how good each competing route is; only the best route is kept in the routing table.**（slide 65）
- 比喻：成班人去旺角食 lunch，教授嘅 best path 係**最平**，學生嘅 best path 係**最快**。即係 **different routing protocols define "best" differently**，同一個 topology 可以揀唔同條路。

> 🗣️ 教授：「Routing protocol's metric means how to define the best.」（15 Oct）

### 12.2 RIP：hop count，越少越好
**RIP uses only hop count as its metric: the number of routers between a router and the destination subnet. The route with the lowest hop count is the best.**

教授 handout（三角形 R1–R2–R3，network 3.0 接喺 R2，用 RIP）：

| Routing table | Source | Network | Next hop | Distance（hops） |
|---|---|---|---|---|
| R2 | C | 3.0 | — | 0 |
| R3（R2 話俾佢知） | R | 3.0 | R2 | 1 |
| R1（從 R2 收到） | R | 3.0 | R2 | 1 |
| R1（從 R3 收到） | R | 3.0 | R3 | 2 |
| **R1 最後保留** | R | 3.0 | **R2** | **1**（lowest） |
| **R1–R2 斷咗之後** | R | 3.0 | **R3** | **2**（自動換） |

### 12.3 EIGRP：bandwidth，越高越好（睇最慢嗰條 link）
**IGRP and EIGRP can use bandwidth, delay, link loading and link error rate (reliability); by default they use only bandwidth and delay.**（slide 67）教授嘅重點：**EIGRP 揀 bandwidth 最高嗰條 path**。

**A path's bandwidth is the bandwidth of its slowest link (the constraining or bottleneck bandwidth), not the average.**

> 🗣️ 教授：「Strength of the entire chain depends on the strength of the weakest link… not average, lowest.」（15 Oct）

![EIGRP's Use of Constraining Bandwidth：R1 揀經 R3 (slide 68)](../img/slides/M4_eigrp_bandwidth.jpg)

同一個三角形（slide 64、66、68）：R1–R2 係 DS0 **64 kbps**；R1–R3 同 R3–R2 係 T1 **1.536 Mbps**；172.16.3.0 喺 R2 後面。

| Metric | 經 R2（直接去） | 經 R3 | R1 揀嘅 next hop |
|---|---|---|---|
| **RIP**（hop count，越少越好） | **1 hop** | 2 hops | **R2** |
| **EIGRP**（bandwidth，越大越好） | 64 kbps | **1.5 Mbps** | **R3** |

- 例子：Path 1 = 1.5 / 1.6 / 1.7 Mbps，所以係 **1.5**；Path 2 = 1.8 / 1.9 / 1.0 Mbps，所以係 **1.0**。EIGRP 揀 **Path 1**。
- 比喻：高速公路由 5 條線收窄到 3 條、再到 2 條，最快都只可以跟最少線嗰段（bottleneck）。

⚠️ 陷阱：唔好俾 Path 2 有最快嘅 1.9 呃到，亦唔好計平均。**每條 path 只睇最慢嗰條 link，然後揀最大嗰個**。

### 12.4 定期 update + topology change
- 鄰居之間會**定期**「gossip」（RIP 係每 30 秒，教授話個數字唔使記）。
- 如果 R1–R2 條 link 斷咗，R1 就**收唔到 R2 嘅 update**，知道 topology 變咗。佢會刪走經 R2 嘅 route，自動改用經 R3（2 hops）嗰條。呢個就係 **dynamic routing 嘅好處**。

---

## 13. Route Types

| Type | 英文定義 | 重點 |
|---|---|---|
| **Connected (C)** | **Networks directly attached to the router's interfaces.** | 一開始就有；next hop N/A；hop 0 |
| **Static** | **Routes learned when an administrator manually establishes the route. The administrator must manually update the entry whenever the topology changes, such as during a link failure.** | 手動設定；topology 變咗**唔會**自己 update |
| **Dynamic** | **Routes automatically learned after an administrator configures a routing protocol. Route knowledge is automatically updated whenever new topology information is received from other routers.** | 自動，例如 R（RIP）；topology change 時自動 update |
| **Default route** | **A special route used for destinations that are not in the routing table**（教授例子：UST 嘅 router 將所有 UST 以外嘅 destination 送去 ISP；佢叫呢條做 "a special static route"） | 教授：「I will not test this information」 |

> 🗣️ 教授：「Routers do not flood… If the destination address is not in the table, router is going to discard.」（15 Oct）

⚠️ 陷阱：Destination 唔喺 routing table（又冇 default route）嘅話，router 會 **discard**。遇到 unknown destination 會 **flood** 嘅係 switch。

[[trainer:quiz/official?topic=M4|✍️ 官方 Review Q（M4）一次過做]]

---

## 🔥 秒殺重點

1. **DNS：name → IP**（Q20）；**ARP：IP → MAC**；**DHCP：派 IP**（連 mask、gateway、DNS）。
2. 搵 destination：**先 IP（DNS），後 MAC（ARP）**。自己嘅 MAC 嚟自 NIC，IP 嚟自 DHCP。
3. **ARP request = broadcast（FF-FF-FF-FF-FF-FF）**，**ARP reply = unicast**（Q34 = C）。
4. **PCs 同 routers 有 ARP table**；switch 有 switching table；router 另外仲有 routing table。
5. ARP table 由收到 message 嘅 **source IP + source MAC** 學返嚟，request 同 reply 兩邊都會學。
6. **Router 唔 forward broadcast**，所以 ARP 過唔到 router，要靠 default gateway。
7. **Default gateway = host 自己 LAN 嗰個 router interface 嘅 IP**，屬於 **Layer 3**（Q7 = C）。
8. 用 subnet mask 比較 N part：**一樣就 ARP destination；唔同就 dst MAC = gateway MAC，dst IP 不變**。
9. 全部喺同一個 network（例如 hub）就唔使 gateway（Q10 = B）。Ping router 另一邊 interface，ARP 攞到嘅係 **gateway（Fa0/0）嘅 MAC**（Q46 = E）。
10. Host 要 configure：**IP + mask + gateway（+ DNS）**；MAC 唔可以 configure（Q38 = D, E, F）。
11. 檢查次序：**gateway → mask → IP**。Local ping OK、remote 唔得，就係 gateway 錯（Q47 = C）。
12. **IP 由頭到尾唔變**（NAT 嘅 private ↔ public 例外）；**每部 router 都換 source + destination MAC**（Q1 = E）；**change 次數 = router 數目**。
13. Router 送出嗰段：**source MAC = outgoing interface**，**dst IP = 最終目的地**（Q39 = C, E）。
14. Router 點決定：**dst IP 查 routing table（Q3 = A）→ 搵 next-hop IP（directly connected 就用 dst IP）→ 查 ARP table → MAC**。
15. **Router**：L3、IP、分隔 broadcast + collision domains、慢啲、security 強、unknown 就 discard。**Switch**：L2、MAC、只分隔 collision domains、快啲、unknown 就 flood（Q6 = D、Q5 = router、Q4 = 換做 router）。
16. Routing 嘅目的 = **find paths from one network to another**（Q2 = D）。Switch 快啲：one up one down、冇 best-path decision、table 簡單。
17. **Routed protocol（IP）= 被 route 嘅 data**；**routing protocol（RIP…）= routers 之間交換 routing info**。
18. **C = connected**（next hop N/A，hop 0）。**R = learned**：out interface = update 入嚟嗰個 interface，next hop = update 嘅 source IP。
19. **RIP = lowest hop count；EIGRP = highest bandwidth**，path bandwidth = 最慢嗰條 link（「not average, lowest」）。
20. **Static = 手動、唔會自己 update；Dynamic = routing protocol 自動 update**（topology change）。Router 之間嘅 serial link 都係一個 broadcast domain。

---

## ✅ 考前自我檢查

- [ ] 我講得出 6 個 address 點樣攞（NIC / DHCP / dynamic port / DNS / ARP / well-known port），知道 destination 係先 IP 後 MAC
- [ ] 我可以用英文寫出「send data 之前」嘅 8 個步驟（教授話會考）
- [ ] 我識講 DNS 查詢鏈：UST DNS → ISP DNS → root → .com → destination DNS → 原路返
- [ ] 我識填 ARP request / reply 嘅 IP (S, D) 同 MAC (S, D)，知道邊個係 broadcast、邊個係 unicast、雙方各自記低咩
- [ ] 我可以解釋點解 ARP 過唔到 router，同埋 default gateway 點樣解決呢個問題
- [ ] 俾我一幅圖，我識寫每部 PC 嘅 default gateway（自己 LAN 嘅 router interface）
- [ ] 我識用 N part 判斷 ARP 問 destination 定 gateway（Q10、Q34、Q46）
- [ ] 我識用 gateway → mask → IP 嘅次序 debug host configuration（Q38、Q42、Q47）
- [ ] 俾我 PC–R–R–PC，我識填每段 link 嘅 src / dst IP 同 MAC，知道 MAC 換幾多次（Q1、Q39）
- [ ] 我講得出 slide 54 入面 PC1、R1、R2 各自查邊個 table，有 next hop 同冇 next hop 點處理（Q3）
- [ ] 我記得 router vs switch 張表，同 switch 快啲嘅 3 個原因（Q2、Q4、Q5、Q6）
- [ ] 我分得清 routed protocol（IP）同 routing protocol（RIP）
- [ ] 我識由 RIP update 寫出 R entry（out interface + next hop），識數 broadcast domains（slide 70 = 5）
- [ ] 我知道 slide 68 用 RIP 揀 R2、用 EIGRP 揀 R3，同埋 bandwidth 係睇 weakest link
- [ ] 我講得出 static vs dynamic route 喺 topology change 時嘅分別
