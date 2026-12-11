# 📝 官方 Final Exam Review Questions（47 題）詳解

> 教授 24 / 26 Nov 堂上逐題講解嘅思路已經整合入每題解釋。想互動做題（即時對答案、記錄錯題）→ 去 **✍️ 官方 Review Q（互動）**。

## Q1. What header address information does a router change in the information it receives from an attached Ethernet interface before information is transmitted out another interface?

<small>Module 4</small>

- **A.** only the Layer 2 source address
- **B.** only the Layer 2 destination address
- **C.** only the Layer 3 source address
- **D.** only the Layer 3 destination address
- ✅ **E.** **the Layer 2 source and destination address**
- **F.** the Layer 3 source and destination address

**答案：E**

💡 **答案：E** — Router 收到 frame 之後會拆走舊嘅 Layer 2 header，再用新嘅 MAC 重新 encapsulate：source MAC 換成自己 exit interface 嘅 MAC，destination MAC 換成 next hop（或者最終 host）嘅 MAC。考試句：**A router changes both the Layer 2 source and destination addresses at every hop**。

A、B 錯：唔係淨係改一個，source 同 destination MAC 兩個都要改。C、D、F 錯：Layer 3 source / destination IP 由頭到尾都**唔會變**（Q39 同一個原理）。

🗣️ 教授：「Source and destination… depending on number of routers」— 經過幾多個 router 就改幾多次 MAC。

---

## Q2. What is the primary purpose of the routing process?

<small>Module 4</small>

- **A.** to propagate broadcast messages
- **B.** to map IP addresses to MAC addresses
- **C.** to switch traffic to all available interfaces
- ✅ **D.** **to find paths from one network or subnet to another**

**答案：D**

💡 **答案：D** — Routing 嘅主要目的係 **to find paths from one network or subnet to another**：router 睇 destination IP 嘅 N part，再查 routing table 揀出最好嘅路。

A 錯：router 會 reply broadcast，但**唔會 forward** 255.255.255.255（最多 forward directed broadcast）。B 錯：map IP → MAC 係 **ARP** 嘅工作。C 錯：send 去所有 interfaces 一個字講晒，就係 **flooding**（switch 遇到 unknown MAC 先咁做）。

🗣️ 教授：「Router can reply to a broadcast message, but router will never forward it」

---

## Q3. How does a router decide where the contents of a received frame should be forwarded?

<small>Module 4</small>

- ✅ **A.** **by matching destination IP addresses with networks in the routing table**
- **B.** by matching the destination IP address with IP addresses listed in the ARP table
- **C.** by matching the destination MAC address with MAC addresses listed in the CAM table
- **D.** by forwarding the frame to all interfaces except the interface on which the frame was received

**答案：A**

💡 **答案：A** — Router 睇 packet 嘅 **destination IP**，攞佢個 N part 去對 **routing table** 入面嘅 networks，搵出 exit interface 同 next hop。考試句：**A router matches the destination IP address with networks in the routing table**。

B 錯（好多同學中伏）：ARP table 係**之後**先查 — 搵到 next-hop IP 之後，再用 ARP table 攞 next-hop MAC。C 錯：用 MAC 查 CAM table 係 **switch** 嘅做法。D 錯：send 去入口以外所有 interfaces 係 flooding，唔係 router 嘅行為。

🗣️ 教授：「Router look at which table? Routing table, so why you guys pick B?」

---

## Q4. Refer to the exhibit. A student in the Cisco network class has designed a small office network to enable hosts to access the Internet. What recommendation should the teacher provide to the student in regards to the network design?

<small>Module 4</small>

![Q4 exhibit](../img/review/q04.jpg)

- **A.** Replace the Layer 2 switch with a hub.
- ✅ **B.** **Replace the Layer 2 switch with a router.**
- **C.** Replace the Layer 2 switch with a bridge.
- **D.** Replace the Layer 2 switch with a transceiver.

**答案：B**

💡 **答案：B** — 圖入面 4 部 PC 接 hub，hub 再經 Layer 2 switch 出 Internet，成條路都**冇 Layer 3 device**。考試句：**Only a router (Layer 3) can forward traffic to a different network such as the Internet**，所以要將 switch 換做 router。

A、C 錯：hub（Layer 1）同 bridge（Layer 2）一樣唔識 route。D 錯：**transceiver 堂上從來冇教過**，教授用「冇教過就唔會係答案」嚟淘汰。

🗣️ 教授：「I didn't talk about the transceivers… So D cannot be the correct answer」

---

## Q5. Which device would add security to a network by not forwarding broadcasts?

<small>Module 4</small>

- **A.** hub
- ✅ **B.** **router**
- **C.** switch
- **D.** bridge
- **E.** repeater

**答案：B**

💡 **答案：B** — **Routers do not forward broadcasts**，每個 router interface 就係一個 broadcast domain 嘅邊界，broadcast 只會留喺自己個 LAN，唔會散去其他 networks，所以加強咗 security。

A、E 錯：hub、repeater 係 Layer 1，乜嘢 signal 都照轉。C、D 錯：switch、bridge 係 Layer 2，會將 broadcast **flood** 去所有 ports — 佢哋只係分 collision domains，唔分 broadcast domains。

🗣️ 教授：「Router will not forward 255.255.255.255, so remember that」

---

## Q6. What do switches and routers use to make forwarding decisions?

<small>Module 4</small>

- **A.** Switches and routers both use IP addresses.
- **B.** Switches and routers use both MAC and IP addresses.
- **C.** Switches use IP addresses. Routers use MAC addresses.
- ✅ **D.** **Switches use MAC addresses. Routers use IP addresses.**
- **E.** Switches use MAC and IP addresses. Routers use IP addresses.

**答案：D**

💡 **答案：D** — Switch 係 Layer 2 device，用 frame 嘅 **destination MAC** 查 MAC (CAM) table；router 係 Layer 3 device，用 packet 嘅 **destination IP** 查 routing table。考試句：**Switches use MAC addresses; routers use IP addresses**。

A、B、E 錯：switch 做 forwarding decision 唔睇 IP。C 錯：啱啱調轉咗。

🗣️ 教授：「Switch uses the MAC address, router uses the IP address」

---

## Q7. At which layer of the OSI model does the device reside that is functioning as the default gateway for hosts on a network?

<small>Module 4</small>

- **A.** Layer 1
- **B.** Layer 2
- ✅ **C.** **Layer 3**
- **D.** Layer 4
- **E.** Layer 5
- **F.** Layer 7

**答案：C**

💡 **答案：C** — Default gateway 就係 host 最近嗰部 **router**（router 喺個 LAN 嗰個 interface），而 router 係 **Network layer（Layer 3）** device。考試句：**The default gateway is a router, which operates at Layer 3**。

A 錯：Layer 1 係 hub / repeater。B 錯：Layer 2 係 switch / bridge，做唔到 gateway。D、E、F 錯：Layer 4、5、7 唔係 forwarding device 所屬嘅 layer。

🗣️ 教授：「That's very easy… default gateway is layer three. Network layer」

---

## Q8. How does subnetting provide some level of security in a network?

<small>Module 6</small>

- **A.** The number of switches must increase.
- **B.** The collisions prevent the copying of data.
- ✅ **C.** **The broadcasts are contained within a subnet.**
- **D.** The number of host IP addresses is increased.

**答案：C**

💡 **答案：C** — Subnetting 將一個大 broadcast domain 拆成幾個細 broadcast domains，每個 subnet 喺 router 唔同 interface 後面：**broadcasts are contained within a subnet**，而跨 subnet 嘅 traffic 一定要經 router（可以加 ACL 保護 server）。

A 錯：subnetting 唔需要加 switch。B 錯：collisions 只會令 data 要重傳，同 security 無關。D 錯：subnetting 其實會**減少** usable host addresses（每個 subnet 都要預留 network 同 broadcast address）。

🗣️ 教授：「I mentioned in the class… we break the broadcast」— 記住 17 Nov 嗰幅 exam server 圖。

---

## Q9. What is the purpose of a subnet mask in a network?

<small>Module 6</small>

- **A.** A subnet mask is not necessary when a default gateway is specified.
- **B.** A subnet mask is required only when bits are borrowed on a network.
- ✅ **C.** **A subnet mask is used to determine in which subnet an IP address belongs.**
- **D.** A subnet mask is used to separate the 48-bit address into the OUI and the vendor serial number.

**答案：C**

💡 **答案：C** — Subnet mask 話你知 IP address 邊啲 bits 係 network / subnet（1）、邊啲係 host（0），IP AND mask 就得出佢屬於邊個 subnet。考試句：**A subnet mask is used to determine which subnet an IP address belongs to**。

A 錯：設咗 default gateway 都一樣要 subnet mask。B 錯：冇 borrow bits 都有 **default subnet mask**（例如 Class C 255.255.255.0）。D 錯：48-bit 係 **MAC address**，subnet mask 同 MAC 完全無關。

🗣️ 教授：「No bits are borrowed… still we have default subnet mask」

---

## Q10. Refer to the exhibit. A newly hired technician is testing the connectivity of all hosts by issuing a ping command. The technician notices that a default gateway is not configured on all the hosts, but all hosts have connectivity between hosts, a fact which seems to confuse the technician. How would you explain the connectivity to the technician?

<small>Module 4</small>

![Q10 exhibit](../img/review/q10.jpg)

- **A.** The hosts are detecting the default gateway configured on the hub.
- ✅ **B.** **The hosts are all in one network, so default gateway information is not needed.**
- **C.** The hosts in the network only require that one host has a gateway configured.
- **D.** The hosts in the network would only need a gateway if a switch replaces the hub.
- **E.** The hosts are using broadcast to reach each other since no gateway is configured.

**答案：B**

💡 **答案：B** — 5 部 PC 全部接同一個 hub、冇 router → 同一個 network、同一個 broadcast domain，大家嘅 **N part 一樣**。Host send 之前會比較 source IP 同 destination IP 嘅 N part：一樣就直接 ARP 對方攞 MAC，**a default gateway is only needed to reach a different network**。

A 錯：hub 係 Layer 1，冇 IP，更加冇 gateway。C 錯：gateway 係每部 host 自己設定，一部有唔幫到其他。D 錯：換咗 switch 都仍然係同一個 network。E 錯：只有 ARP request 係 broadcast，ping 本身係 unicast。

🗣️ 教授：「Before ARP request… I check the source IP and destination IP… the N part is the same or not」

---

## Q11. A company is using a Class B IP addressing scheme and expects to need as many as 100 subnets. What is the correct subnet mask to use with the network configuration?

<small>Module 6</small>

- **A.** 255.255.0.0
- **B.** 255.255.240.0
- ✅ **C.** **255.255.254.0**
- **D.** 255.255.255.0
- **E.** 255.255.255.128
- **F.** 255.255.255.192

**答案：C**

💡 **答案：C** — 問 **subnets** 就數 **S bits（mask 入面嘅 1）**：Class B default 係 N.N.H.H（255.255.0.0），要 100 個 subnets 即係要 2^S ≥ 100。

計法：2, 4, 8, 16, 32, 64, 128 → 2^7 = 128 ≥ 100 → **borrow 7 bits** → /16 + 7 = /23 → 第 3 個 octet 有 7 個 1 = 11111110 = 254 → 255.255.254.0（每個 subnet 仲有 2^9 − 2 = 510 hosts）。

B 錯：255.255.240.0 只係 borrow 4 bits = 16 subnets，唔夠。D、E、F 錯：borrow 8–10 bits，雖然夠 100 個 subnets，但 borrow 多過需要，白白蝕咗 host bits。A 錯：default mask，冇 subnet 過。

🗣️ 教授：「Remember when you go to final exam, first thing is to create that table」

---

## Q12. A company is planning to subnet its network for a maximum of 27 hosts. Which subnet mask would provide the needed hosts and leave the fewest unused addresses in each subnet?

<small>Module 6</small>

- **A.** 255.255.255.0
- **B.** 255.255.255.192
- ✅ **C.** **255.255.255.224**
- **D.** 255.255.255.240
- **E.** 255.255.255.248

**答案：C**

💡 **答案：C** — 問 **hosts** 就數 **H bits（mask 入面嘅 0）**：搵最細嘅 H 令 2^H − 2 ≥ 27。

計法：2^4 − 2 = 14（唔夠）→ 2^5 − 2 = 30 ≥ 27 → **H = 5** → 5 個 0 = 11100000 = 224 → 255.255.255.224（/27），只浪費 30 − 27 = 3 個 addresses。

D、E 錯：.240 得 14 hosts、.248 得 6 hosts，唔夠。A、B 錯：.0（254 hosts）同 .192（62 hosts，浪費 35 個）雖然夠，但唔係 **fewest unused**。

🗣️ 教授：「Host means we look at which part? S or H?」— 答案係 H。

---

## Q13. An IP network address has been subnetted so that every subnetwork has 14 usable host IP addresses. What is the appropriate subnet mask for the newly created subnetworks?

<small>Module 6</small>

- **A.** 255.255.255.128
- **B.** 255.255.255.224
- ✅ **C.** **255.255.255.240**
- **D.** 255.255.255.248
- **E.** 255.255.255.252

**答案：C**

💡 **答案：C** — 14 usable hosts → 2^H − 2 = 14 → 2^4 = 16，16 − 2 = 14 → **H = 4** → 最後一個 octet 有 4 個 0 = 11110000 = 240 → 255.255.255.240（/28）。

B 錯：.224 = 5 個 0 = 30 hosts。D 錯：.248 = 3 個 0 = 6 hosts — **陷阱**：4 個 0 係 240、3 個 0 係 248，教授自己都講錯咗一下，記得 double-check。A 錯：.128 = 126 hosts；E 錯：.252 = 2 hosts。

🗣️ 教授：「2, 4, 8, 16 minus 2 is 14. How many H? 4 H」

---

## Q14. Company XYZ uses a network address of 192.168.4.0. It uses the mask of 255.255.255.224 to create subnets. What is the maximum number of usable hosts in each subnet?

<small>Module 6</small>

- **A.** 6
- **B.** 14
- ✅ **C.** **30**
- **D.** 62

**答案：C**

💡 **答案：C** — 192.168.4.0 係 **Class C**（N.N.N.H），mask 最後一個 octet 224 = 11100000 → 3 個 1（S = 3）同 **5 個 0（H = 5）**。

計法：usable hosts = 2^5 − 2 = 32 − 2 = **30**（順便：subnets = 2^3 = 8）。

A 錯：6 係 .248（H = 3）。B 錯：14 係 .240（H = 4）。D 錯：62 係 .192（H = 6）。

🗣️ 教授：「224, how many zeros? Five zeros… 2 to the power 5 minus 2」

---

## Q15. Given a host with the IP address 172.32.65.13 and a default subnet mask, to which network does the host belong?

<small>Module 6</small>

- **A.** 172.32.65.0
- **B.** 172.32.65.32
- ✅ **C.** **172.32.0.0**
- **D.** 172.32.32.0

**答案：C**

💡 **答案：C** — 172 喺 128–191 → **Class B**，default subnet mask 係 255.255.0.0（N.N.H.H），即係**冇 borrow bits**。將兩個 H octets 變 0：172.32.65.13 → **172.32.0.0**。

A 錯：172.32.65.0 係當咗 Class C（/24）嚟計。B、D 錯：default mask 之下 H octets 一定全部係 0，唔會出現 .32。

🗣️ 教授：「Default subnet mask means no borrowing… N dot N dot H dot H」

---

## Q16. What three pieces of information does the transport layer use to manage the communication of separate data streams between hosts? (Choose three.)

<small>Module 5</small>

- ✅ **A.** **port numbers**
- **B.** checksum values
- **C.** authentication keys
- ✅ **D.** **sequence numbers**
- **E.** encryption algorithms
- ✅ **F.** **acknowledgment numbers**

**答案：A, D, F**

💡 **答案：A, D, F** — Transport layer 用 **port numbers**（分辨唔同 application / conversation）、**sequence numbers**（排返正確次序）同 **acknowledgment numbers**（確認收到，冇 ack 就 retransmit）嚟管理多條 data streams。

B 錯：checksum 只係 error check，唔係用嚟分開 data streams，而且堂上冇講。C、E 錯：authentication keys、encryption algorithms 係 security 嘢，唔係 transport layer 嘅工作，亦冇教過。

🗣️ 教授：「Is it possible B to be the correct answer? No, why not? I didn't discuss」— 冇教過嘅 option 可以直接淘汰。

---

## Q17. TCP is referred to as connection-oriented. What does this mean?

<small>Module 5</small>

- **A.** TCP uses only LAN connections.
- **B.** TCP requires devices to be directly connected.
- ✅ **C.** **TCP negotiates a session for data transfer between hosts.**
- **D.** TCP reassembles the data steams in the order that it is received.

**答案：C**

💡 **答案：C** — Connection-oriented 即係傳 data 之前，雙方先用 **three-way handshake** negotiate 一個 session（initial sequence number、port numbers、initial window size）。考試句：**TCP negotiates a session for data transfer between hosts**。

A、B 錯：TCP 唔限 LAN，亦唔使 directly connected，隔好遠都用得。D 錯（陷阱字眼 in the order that it is received）：TCP 係用 sequence numbers 排返**原本**次序；收到咩次序就咩次序係 UDP。

🗣️ 教授：「That's not TCP, that is UDP」

---

## Q18. FTP provides a reliable, connection-oriented service for transferring of files. Which transport layer protocol is used for data transfer when this service is being used?

<small>Module 5</small>

- **A.** TFTP
- ✅ **B.** **TCP**
- **C.** DNS
- **D.** IP
- **E.** UDP

**答案：B**

💡 **答案：B** — Transport layer 得兩個 protocols：**TCP 同 UDP**。題目寫明 reliable、connection-oriented → **FTP uses TCP**。

A 錯：TFTP 係 application layer protocol（佢自己用 UDP）。C 錯：DNS 係 application layer。D 錯：IP 係 network layer。E 錯：UDP 係 connectionless、unreliable。

🗣️ 教授：「We have only two protocols, TCP and UDP」

---

## Q19. An application is using a protocol that exchanges data without using windowing or flow control and must rely on higher layer protocols to transmit data. Which protocol and transfer method are being used?

<small>Module 5</small>

- **A.** UDP, connection-oriented
- ✅ **B.** **UDP, connectionless**
- **C.** TCP, connection-oriented
- **D.** TCP, connectionless

**答案：B**

💡 **答案：B** — 冇 windowing、冇 flow control、要靠 higher layer protocols → 一定係 **UDP**，而 UDP 係 **connectionless**（唔使 handshake 就直接 send）。

A 錯：UDP 永遠唔係 connection-oriented。C 錯：TCP 有 windowing 同 flow control。D 錯：TCP 一定係 connection-oriented，冇 connectionless 嘅 TCP。

🗣️ 教授：「What do you underline?」— without using windowing or flow control，一見到就係 UDP。

---

## Q20. Which Application layer protocol is widely used to support resolving host names to IP addresses?

<small>Module 4</small>

- **A.** FTP
- **B.** SMTP
- **C.** SNMP
- ✅ **D.** **DNS**
- **E.** HTTP
- **F.** WWW

**答案：D**

💡 **答案：D** — **DNS resolves host names to IP addresses**（例如 www.ust.hk → IP），host 要 send data 之前通常第一步就係問 DNS server。

A 錯：FTP 傳 files。B 錯：SMTP 送 email。C 錯：SNMP 係 network management。E 錯：HTTP 傳 web pages。F 錯：WWW 唔係 protocol。

🗣️ 教授：「Easy, right? I don't want to even talk about it… straightaway, DNS」

---

## Q21. What is the purpose of TCP/UDP port numbers?

<small>Module 5</small>

- **A.** indicate the beginning of a three-way handshake
- **B.** reassemble the segments into the correct order
- **C.** identify the number of data packets that may be sent without acknowledgment
- ✅ **D.** **track different conversations crossing the network at the same time**

**答案：D**

💡 **答案：D** — 一部電腦同時開好多個 applications，data 返嚟時靠 **destination port number** 決定交俾邊個 application。考試句：**Port numbers track different conversations crossing the network at the same time**。

A 錯：開始 three-way handshake 靠嘅係 **sequence number**（SYN）。B 錯：排返正確次序都係靠 **sequence numbers**。C 錯：唔使 ack 可以 send 幾多係 **window size**。

🗣️ 教授：「When the data comes in, to which application I should go, I look at the destination port」

---

## Q22. What are the features of the User Datagram Protocol (UDP). (Choose three.)

<small>Module 5</small>

- ✅ **A.** **no guaranteed delivery of datagrams**
- **B.** connection-oriented
- **C.** provides reliable full-duplex data transmission
- ✅ **D.** **reliability provided by the application layer**
- ✅ **E.** **connectionless**
- **F.** utilizes sliding windowing techniques

**答案：A, D, E**

💡 **答案：A, D, E** — UDP 係 **connectionless**（E），唔 keep track 送咗啲乜，所以 **no guaranteed delivery**（A）。用 UDP 又想要 reliability，就要喺 application 度自己加：**reliability is provided by the application layer**（D）。

B、C、F 錯：connection-oriented、reliable full-duplex、sliding windows 全部係 **TCP** 嘅特點。

**陷阱**：D 係教授之前冇教過嘅新嘢，所以「冇教過就唔係答案」唔係 100% — 而家佢講咗，可以考。

🗣️ 教授：「If you need reliability… we have to add it to the application itself… that's something new」

---

## Q23. Which layer of the OSI model can provide a connection-oriented, reliable data transfer between two hosts?

<small>Module 5</small>

- **A.** Application
- **B.** Presentation
- **C.** Session
- ✅ **D.** **Transport**

**答案：D**

💡 **答案：D** — **The Transport layer (TCP) provides connection-oriented, reliable data transfer between two hosts**：three-way handshake 建立 connection，再用 sequence / acknowledgment numbers 同 retransmission 保證 reliable。

A 錯：Application layer 係 HTTP、DNS 呢類俾 application 用嘅 protocols。B 錯：Presentation layer 管 data format / encryption。C 錯：Session layer 管 dialogue / session，唔負責 reliable delivery。

🗣️ 教授：「Easy… Transport layer. Very easy」

---

## Q24. When the receiving workstation detects an error in the data it has received, it does not acknowledge receipt of the data. The source workstation retransmits the unacknowledged data. Which layer of the OSI model supports this process of retransmission?

<small>Module 5</small>

- **A.** network
- **B.** application
- **C.** session
- ✅ **D.** **transport**

**答案：D**

💡 **答案：D** — 收方發現 error 就唔 send ACK，發方冇收到 ACK 就 **retransmit the unacknowledged data**：呢套 acknowledgment + retransmission 機制係 **Transport layer**（TCP）提供嘅 reliability。

A 錯：Network layer（IP）係 best effort，唔 ack、唔 retransmit。B、C 錯：application / session layer 唔係 OSI 入面負責 retransmission 嘅 layer。

🗣️ 教授：「Again, this is very easy」— underline OSI model 同 retransmission。

---

## Q25. Why is IP considered a best-effort protocol?

<small>Module 4</small>

- **A.** IP detects lost packets.
- **B.** IP validates the content of the packets.
- ✅ **C.** **IP does not provide acknowledgment of the data delivery.**
- **D.** IP reorders the packet as they arrive at the destination host.

**答案：C**

💡 **答案：C** — IP 只負責搵 best path 送 packet，送唔送到都**唔會 ack**。考試句：**IP is best-effort because it does not provide acknowledgment of data delivery**；reliability 交俾 TCP。

A 錯：detect lost packets / error detection 係 transport layer（TCP）同 data link layer（FCS）做。B 錯：IP 唔會 validate packet 內容。D 錯：reorder packets 係 TCP 用 sequence numbers 做。

🗣️ 教授：「TCP takes care of the reliability, IP is taking care of finding the best path」

---

## Q26. Which IPv4 class of addresses provides the most networks?

<small>Module 4</small>

- **A.** Class A
- **B.** Class B
- ✅ **C.** **Class C**
- **D.** Class D
- **E.** Class E

**答案：C**

💡 **答案：C** — Class C 係 **N.N.N.H**，三個 octets 都係 network bits，network bits 最多 → **Class C provides the most networks**（代價係每個 network 得 254 hosts）。

A 錯：Class A（N.H.H.H）networks 最少。B 錯：Class B（N.N.H.H）喺中間。D、E 錯：Class D 係 multicast、Class E 係 experimental，唔係俾 hosts 用嘅 networks。

🗣️ 教授：「Class C, N dot N dot N. There are three octets for N」

---

## Q27. Which IPv4 class provides the highest number of host addresses per network?

<small>Module 4</small>

- ✅ **A.** **Class A**
- **B.** Class B
- **C.** Class C
- **D.** Class D
- **E.** Class E

**答案：A**

💡 **答案：A** — Class A 係 **N.H.H.H**，有 24 個 host bits → 每個 network 有 2^24 − 2 = 16,777,214 個 usable hosts。考試句：**Class A provides the highest number of host addresses per network**。

B 錯：Class B（N.N.H.H）每個 network 得 2^16 − 2 = 65,534。C 錯：Class C（N.N.N.H）得 2^8 − 2 = 254 — 佢係 networks 最多（Q26），hosts 最少。D、E 錯：multicast / experimental。

🗣️ 教授：「Highest number of hosts, which class, guys?」— 錄音聽唔到佢答，用返 Q26 嘅 N / H 邏輯：H 最多 = Class A。

---

## Q28. Which two statements correctly describe the IP address 127.0.0.1? (Choose two.)

<small>Module 4</small>

- ✅ **A.** **It belongs to the Class A range of addresses.**
- **B.** It belongs to the Class B range of addresses.
- **C.** It belongs to the Class C range of addresses.
- ✅ **D.** **It is reserved for loopback testing.**
- **E.** It is reserved for multicast group testing.
- **F.** It is reserved for unicast testing.

**答案：A, D**

💡 **答案：A, D** — 127 嘅第一個 bit 係 0（0xxxxxxx），屬於 **Class A range**；但成個 127.x.x.x 都預留咗：**127.0.0.1 is reserved for loopback testing**（例如 ping 127.0.0.1 測試自己部機嘅 TCP/IP）。所以 Class A 可用 networks 寫 1–126。

B、C 錯：Class B 係 128–191、Class C 係 192–223。E 錯：multicast 係 Class D（224–239）。F 錯：冇 unicast testing 呢樣嘢。

🗣️ 教授：「Original Class A range… and then that is the loopback」

---

## Q29. Which statement accurately describes public IP addresses?

<small>Module 4</small>

- **A.** Public addresses cannot be used within a private network.
- ✅ **B.** **Public IP addresses must be unique across the entire Internet.**
- **C.** Public addresses can be duplicated only within a local network.
- **D.** Public IP addresses are only required to be unique within the local network.
- **E.** Network administrators are free to select any public addresses to use for network devices that access the Internet.

**答案：B**

💡 **答案：B** — **Public IP addresses must be unique across the entire Internet**，因為 Internet 上嘅 routers 要靠佢搵到獨一無二嗰部機；private addresses（10.x、172.16–31.x、192.168.x）就可以喺唔同 networks 重複用。

A 錯：喺 private network 入面用 public address 冇限制。C、D 錯：同一個 network 入面，無論 public 定 private 都唔可以 duplicate，而 public 更加要成個 Internet unique。E 錯：public addresses 要由 ISP 分配，唔可以自己亂揀。

🗣️ 教授：「That can be duplicated, but public address should be unique」

---

## Q30. Refer to the exhibit. Which devices are recommended to have the IP addresses manually configured?

<small>Module 4</small>

![Q30 exhibit](../img/review/q30.jpg)

- **A.** PC1 and PC2
- ✅ **B.** **all servers**
- **C.** only PC2 Laptop
- **D.** all hosts and all servers

**答案：B**

💡 **答案：B** — 圖入面有 PC1、PC2（laptop）、DHCP Server、Web Server 同 E-mail Server。**Servers should have their IP addresses manually (statically) configured**，因為 clients 要永遠搵得到佢哋；用 DHCP 嘅話，關機再開可能會攞到另一個 IP。

A、C 錯：PC / laptop 用 DHCP 自動攞 IP 就得（laptop 仲成日周圍搬）。D 錯：唔使所有 hosts 都手動設定，淨係 servers。

🗣️ 教授：「Remember, manually configured: all the servers」

---

## Q31. Refer to the exhibit. What is the purpose of the Obtain an IP address automatically option shown in the exhibit?

<small>Module 4</small>

![Q31 exhibit](../img/review/q31.jpg)

- **A.** to configure the computer to use ARP
- ✅ **B.** **to configure the computer to use DHCP**
- **C.** to configure the computer to use a routing protocol
- **D.** to configure the computer with a statically assigned IP address

**答案：B**

💡 **答案：B** — 揀咗 Obtain an IP address automatically，即係叫部電腦用 **DHCP**，由 DHCP server 自動派 IP address、subnet mask、default gateway 同 DNS server。考試句：**Obtain an IP address automatically configures the computer to use DHCP**。

A 錯：ARP 係用嚟搵 MAC address，唔使喺度設定。C 錯：routing protocol 係 router 用嘅。D 錯：statically assigned 係另一個選項 Use the following IP address。

🗣️ 教授：「Answer is very easy… DHCP」

---

## Q32. Refer to the exhibit. Which two statements are correct in reference to the output shown? (Choose two.)

<small>Module 4</small>

![Q32 exhibit](../img/review/q32.jpg)

- **A.** The LAN segment is subnetted to allow 254 subnets.
- **B.** The DNS server for this host is on the same network as the host.
- ✅ **C.** **The host automatically obtained the IP addresses 192.168.1.100.**
- ✅ **D.** **The host received the IP address from the router on the local LAN segment.**
- **E.** The host is assigned an address of 00-50-8D-F1-EA-8D by the administrator.

**答案：C, D**

💡 **答案：C, D** — C：Dhcp Enabled: Yes → 192.168.1.100 係 **automatically obtained**（DHCP）。D：**DHCP Server 同 Default Gateway 都係 192.168.1.1** → 派 IP 俾佢嘅就係 local LAN 上嗰部 router。

A 錯：192.168 係 Class C，mask 255.255.255.0 係 **default mask**，即係根本冇 subnet 過。B 錯：DNS server 68.87.64.196 係 **Class A**，host 係 Class C，唔可能同一個 network。E 錯：00-50-8D-… 係 **MAC address**，MAC 由 NIC 嚟，administrator 唔可以 assign。

🗣️ 教授：「Default gateway and the DHCP server are exactly the same」

---

## Q33. What is the purpose of a DHCP server on a network?

<small>Module 4</small>

- **A.** to resolve MAC addresses to IP addresses
- **B.** to resolve IP addresses to MAC addresses
- **C.** to resolve host names to IP addresses
- ✅ **D.** **to assign IP addresses dynamically to hosts**
- **E.** to assign a MAC address to a host

**答案：D**

💡 **答案：D** — **A DHCP server assigns IP addresses dynamically to hosts**（連埋 subnet mask、default gateway、DNS server 四樣設定），流程係 Discover → Offer → Request → Ack。

A 錯：MAC → IP 唔係 DHCP 嘅工作。B 錯：IP → MAC 係 **ARP**。C 錯：host name → IP 係 **DNS**。E 錯：MAC address 由 NIC 嚟，冇人 assign。

🗣️ 教授：「Very easy… assign the IP address dynamically」

---

## Q34. When a host has an empty ARP cache, what is the next step the host will take to find the destination MAC address?

<small>Module 4</small>

- **A.** sends an ARP request as a unicast to the server
- **B.** sends an ARP request as a unicast to the destination
- ✅ **C.** **sends an ARP request as a broadcast to all hosts in the local network**
- **D.** sends an ARP request as a unicast to the default gateway

**答案：C**

💡 **答案：C** — ARP cache 空 = 唔知 destination MAC，所以 host 要 send **ARP request**；未知對方 MAC，只可以用 broadcast（destination MAC = FF-FF-FF-FF-FF-FF）。考試句：**An ARP request is sent as a broadcast to all hosts in the local network**，只有 IP 啱嗰部先會 unicast 一個 ARP reply 返嚟。

A、B、D 錯：唔知 MAC 根本冇辦法 unicast — ARP request 永遠係 broadcast，ARP reply 先係 unicast。

🗣️ 教授：「ARP request is what kind of message? Broadcast」

---

## Q35. How many usable hosts are available given a Class C IP address with the default subnet mask?

<small>Module 4</small>

- ✅ **A.** **254**
- **B.** 255
- **C.** 256
- **D.** 510
- **E.** 511
- **F.** 512

**答案：A**

💡 **答案：A** — Class C default mask 255.255.255.0 = N.N.N.H，**冇 borrow bits**，H = 8 bits。

計法：usable hosts = 2^8 − 2 = 256 − 2 = **254**（要減 2：H 全 0 係 network address、H 全 1 係 broadcast address，都唔可以俾 host 用）。

B、C 錯：255、256 冇減走 network / broadcast address。D、E、F 錯：510–512 係 9 個 H bits 先有嘅數。

🗣️ 教授：「Default subnet mask means no borrowing… 2 to the power 8 minus 2」

---

## Q36. Which subnet mask would be assigned to the network address of 192.168.32.0 to provide 254 useable host addresses per subnetwork?

<small>Module 6</small>

- **A.** 255.255.0.0
- ✅ **B.** **255.255.255.0**
- **C.** 255.255.254.0
- **D.** 255.255.248.0

**答案：B**

💡 **答案：B** — 同 Q35 一樣，只係倒轉問：254 usable hosts → 2^H − 2 = 254 → 2^8 = 256 → **H = 8**（最後一個 octet 全部係 0）→ 255.255.255.0，即係 Class C（192.168.32.0）嘅 default mask。

A 錯：255.255.0.0 有 16 個 H bits（65,534 hosts）。C 錯：255.255.254.0 有 9 個 H（510 hosts）。D 錯：255.255.248.0 有 11 個 H（2,046 hosts）。

🗣️ 教授：「The same question asking differently… 254 means 8 bits for H」

---

## Q37. What is the network broadcast address for a Class C address of 192.168.32.0 with the default subnet mask?

<small>Module 4</small>

- **A.** 192.168.0.0
- **B.** 192.168.0.255
- **C.** 192.168.32.0
- **D.** 192.168.32.254
- ✅ **E.** **192.168.32.255**

**答案：E**

💡 **答案：E** — Broadcast address = **將所有 H bits 變 1**。Class C default mask = N.N.N.H，H 係最後 8 bits → **192.168.32.255**。考試句：**The broadcast address has all host bits set to 1**。

A、B 錯：192.168.0.x 改咗 N part（第 3 個 octet 嘅 32 唔可以變）。C 錯：192.168.32.0 係 H 全 0 = **network address**。D 錯：.254 係最後一個 usable host。

🗣️ 教授：「It's very easy… convert all H to one」

---

## Q38. Refer to the exhibit. What must be configured on Host B to allow it to communicate with the file server? (Choose three.)

<small>Module 4</small>

![Q38 exhibit](../img/review/q38.jpg)

- **A.** the MAC address of the file server
- **B.** the MAC address of the PADI router interface connected to Switch A
- **C.** the IP address of Switch A
- ✅ **D.** **a unique host IP address**
- ✅ **E.** **the subnet mask for the LAN**
- ✅ **F.** **the default gateway address**

**答案：D, E, F**

💡 **答案：D, E, F** — File server 喺 router PADI 另一邊（Switch B），同 Host B 唔同 network，所以 Host B 要設定 **a unique IP address, the subnet mask and the default gateway**（即係 PADI 接 Switch A 嗰個 interface）先出得去。

A、B 錯：**MAC address 唔可以 configure** — MAC 係 NIC 自帶，對方嘅 MAC 由 ARP 自動搵。C 錯：switch 唔一定要有 IP，只有想 remote access 去管理 switch 先需要，host 完全唔使知。

🗣️ 教授：「To operate in the network environment, how many things do we need? 4」— IP、subnet mask、default gateway、DNS server。

---

## Q39. Refer to the exhibit. Host A pings Host B. What can be concluded about the source and destination addresses contained in the communication sent by Router R5 when it forwards the ping out the Ethernet interface to Host B? (Choose two.)

<small>Module 4</small>

![Q39 exhibit](../img/review/q39.jpg)

- **A.** source IP address: 192.168.10.129
- **B.** source MAC address: BBBB.3333.5677
- ✅ **C.** **source MAC address: 5555.AAAA.6666**
- **D.** destination IP address: 192.168.10.33
- ✅ **E.** **destination IP address: 192.168.10.134**
- **F.** destination MAC address: 9999.DADC.1234

**答案：C, E**

💡 **答案：C, E** — **IP addresses never change end to end, but MAC addresses are rewritten by every router**。R5 由自己 LAN interface send 俾 Host B：source MAC = R5 LAN interface 5555.AAAA.6666（C），destination IP 仍然係 Host B 192.168.10.134（E）；source IP 仍然係 Host A .34，destination MAC 係 Host B 嘅 DDDD.4444.1357。

A 錯：.129 係 R5 自己嘅 IP，source IP 唔會變。B、F 錯：BBBB… 係 Host A、9999… 係 R4，兩個 MAC 都只喺第一段（Host A → R4）出現。D 錯：.33 係 R4（Host A 嘅 gateway），從來唔會喺 IP header 出現。

🗣️ 教授：「Source IP, destination IP… change it? No. But MAC address will be changed by every router」

---

## Q40. What is the correct number of usable subnetworks and hosts for the IP network address 192.168.35.0 subnetted with a /28 mask?

<small>Module 6</small>

- **A.** 6 networks / 64 hosts
- **B.** 14 networks / 32 hosts
- ✅ **C.** **16 networks / 14 hosts**
- **D.** 30 networks / 64 hosts

**答案：C**

💡 **答案：C** — 192.168.35.0 係 **Class C**，default 係 /24（8 + 8 + 8），所以 /28 = **borrow 4 bits**，剩返 H = 8 − 4 = 4。

計法：subnets = 2^4 = **16**（subnets 唔使 −2）；usable hosts = 2^4 − 2 = **14**（hosts 先要 −2）→ 16 networks / 14 hosts。

A、B、D 錯：同 /28 嘅計法對唔上 — 記住 subnets 唔減 2、hosts 先減 2。

🗣️ 教授：「Networks? 2, 4, 8, 16. Host? 2, 4, 8, 16, minus 2 is 14」

---

## Q41. Refer to the exhibit. The network administrator wants to create a subnet for the point-to-point connection between the two routers. Which subnetwork mask would provide enough addresses for the point-to-point link with the least number of wasted addresses?

<small>Module 6</small>

![Q41 exhibit](../img/review/q41.jpg)

- **A.** 255.255.255.192
- **B.** 255.255.255.224
- **C.** 255.255.255.240
- **D.** 255.255.255.248
- ✅ **E.** **255.255.255.252**

**答案：E**

💡 **答案：E** — Point-to-point link 得兩部 router，即係只需要 **2 個 host IP addresses**。

計法：2^H − 2 ≥ 2 → 2^2 − 2 = 2 → **H = 2** → 最後一個 octet 得 2 個 0 = 11111100 = 252 → 255.255.255.252（/30），一個 address 都唔浪費。

D 錯：.248 = 6 hosts，浪費 4 個。A、B、C 錯：.192 = 62、.224 = 30、.240 = 14 hosts，浪費更多。

🗣️ 教授：「How many IP addresses needed? Two… Two bits for H」

---

## Q42. Refer to the exhibit. A network technician is trying to determine the correct IP address configuration for Host A. What is a valid configuration for Host A?

<small>Module 6</small>

![Q42 exhibit](../img/review/q42.jpg)

- **A.** IP address: 192.168.100.19; Subnet Mask: 255.255.255.248; Default Gateway: 192.16.1.2
- ✅ **B.** **IP address: 192.168.100.20; Subnet Mask: 255.255.255.240; Default Gateway: 192.168.100.17**
- **C.** IP address: 192.168.100.21; Subnet Mask: 255.255.255.248; Default Gateway: 192.168.100.18
- **D.** IP address: 192.168.100.22; Subnet Mask: 255.255.255.240; Default Gateway: 10.1.1.5
- **E.** IP address: 192.168.100.30; Subnet Mask: 255.255.255.240; Default Gateway: 192.168.1.1
- **F.** IP address: 192.168.100.31; Subnet Mask: 255.255.255.240; Default Gateway: 192.168.100.18

**答案：B**

💡 **答案：B** — 用教授嘅三步法：**default gateway first, then subnet mask, then IP address**。

① Gateway：Host A 嘅 gateway 一定係 Router1 LAN interface **192.168.100.17**（圖已經俾咗），淨係 B 啱 — A（192.16.1.2）、D（10.1.1.5，R2–ISP）、E（192.168.1.1，Router1 serial）都唔喺 Host A 個 LAN；C、F 嘅 .18 係 switch 嘅 management IP，switch 唔係 gateway。

② Mask：/28 = 24 + borrow 4 → 4 個 1 = 240 → 255.255.255.240，所以 A、C 嘅 .248 都錯。

③ IP：.17 = 0001 0001，H（後 4 bits）變 0 → N part = .16；.20 = 0001 0100 → 都係 .16，同 gateway 同一個 N part。F 嘅 .31 = 0001 1111 仲係呢個 subnet 嘅 broadcast address，唔係 valid host。

🗣️ 教授：「Which one is the easiest to check? The easiest one is to check the default gateway」

---

## Q43. A router interface has been assigned an IP address of 172.16.192.166 with a mask of 255.255.255.248. To which subnet does the IP address belong?

<small>Module 6</small>

- **A.** 172.16.0.0
- **B.** 172.16.192.0
- **C.** 172.16.192.128
- ✅ **D.** **172.16.192.160**
- **E.** 172.16.192.168
- **F.** 172.16.192.176

**答案：D**

💡 **答案：D** — IP + mask 搵 subnet：將 IP **AND** mask，即係 H bits 全部變 0；只有最後一個 octet 唔係 255，所以淨係計佢。

計法：166 = 10100 110，248 = 11111 000（5 個 S、3 個 H）→ .166 AND .248 = 10100 000 = 128 + 32 = **160** → 172.16.192.160（/29，range .160–.167，.166 係最後一個 usable host）。

A 錯：172.16.0.0 係 Class B 嘅 classful network。B 錯：172.16.192.0 係當 /24 計。C 錯：.128 要 mask 短好多（/25、/26）先會得出。E、F 錯：.168、.176 係之後嘅 /29 blocks（block size 8）。

🗣️ 教授：「Write down the fourth octet in binary, and then separate five and three」

---

## Q44. Which characteristics are common to both UDP and TCP? (Choose two.)

<small>Module 5</small>

- **A.** provides windowing
- **B.** provides reliability
- ✅ **C.** **uses port numbers**
- **D.** acknowledges receipt of data
- **E.** classified as a connectionless protocol
- ✅ **F.** **classified as a transport layer protocol**

**答案：C, F**

💡 **答案：C, F** — TCP 同 UDP 都係 **transport layer protocols**（F），兩個都用 **port numbers**（C）分辨唔同 applications / conversations。

A、B、D 錯：windowing、reliability、acknowledgment 淨係 **TCP** 有。E 錯：connectionless 淨係 **UDP**。

🗣️ 教授：「Which one's common? Use port numbers and the transport layer」

---

## Q45. Which subnet masks could be used when subnetting a Class B IP address? (Choose two.)

<small>Module 6</small>

- ✅ **A.** **255.255.255.240**
- ✅ **B.** **255.255.192.0**
- **C.** 255.255.0.0
- **D.** 255.192.0.0
- **E.** 240.0.0.0
- **F.** 255.0.0.0

**答案：A, B**

💡 **答案：A, B** — Class B default mask 係 255.255.0.0（/16，N.N.H.H）。Subnetting = 由 H portion borrow bits，所以 **a subnet mask for a Class B network must be longer than the default 255.255.0.0**（network part 要 extend）。

A（/28，borrow 12 bits）同 B（/18，borrow 2 bits）都長過 /16，所以啱。C 錯：255.255.0.0 就係 default，冇 subnet。D、E、F 錯：/10、/4、/8 仲短過 default，唔係 subnetting Class B。

🗣️ 教授：「If you are subnetting, it should be more than the default subnet mask」

---

## Q46. Refer to the exhibit. Workstation 1 pings the Fa0/1 interface of Router 1. Which MAC address will workstation 1 obtain during the ARP request for this communication?

<small>Module 4</small>

![Q46 exhibit](../img/review/q46.jpg)

- **A.** 00-06-5B-88-DF-C3
- **B.** 00-B0-D0-7F-F7-46
- **C.** 00-0F-24-85-75-C0
- **D.** 00-0B-E5-64-BD-44
- ✅ **E.** **00-08-A3-B6-CE-02**
- **F.** 00-08-A3-B6-CE-03

**答案：E**

💡 **答案：E** — Fa0/1 同 Workstation 1 唔同 network，所以 WS1 會 ARP 自己嘅 **default gateway**，即係 Router 1 **Fa0/0**（00-08-A3-B6-CE-02）。而且 **ARP requests are broadcasts, and routers do not forward broadcasts**，個 ARP 最遠只去到 Fa0/0。

**陷阱**：ping 嘅目標係 Fa0/1，但 WS1 永遠攞唔到 Fa0/1 嘅 MAC（F，…CE-03）。A 錯：PC1（即 WS1 自己）嘅 MAC。B 錯：PC2 唔係目標。C、D 錯：switch 唔係 gateway，Switch2 仲喺 router 另一邊。

🗣️ 教授：「ARP request is a broadcast message… Router will not forward it」

---

## Q47. A technician is testing connectivity between the devices using the ping command. Pings between Host B and Host A were successful. The technician could not ping the R3 address 172.16.3.2 from Host A. The technician issued ipconfig from Host A and saw the information displayed in the exhibit. What is the most likely problem?

<small>Module 4</small>

![Q47 exhibit](../img/review/q47.jpg)

- **A.** The IP address of Host A is incorrect.
- **B.** The subnet mask of Host A is incorrect.
- ✅ **C.** **The default gateway of Host A is incorrect.**
- **D.** Host A is properly configured. Some other problem exists in the internetwork.

**答案：C**

💡 **答案：C** — Host A ping 到同一個 LAN 嘅 Host B（同 network 唔使 gateway），但 ping 唔到另一個 network 嘅 R3 → 先懷疑 **default gateway**。用教授三步法 **gateway first, then mask, then IP**：① Gateway 應該係 R1 喺 172.16.1.0/24 嘅 interface 172.16.1.1，但 Host A 設咗 **172.16.3.1**（R2 對住 R3 嗰邊，唔喺 A 個 LAN）→ 錯。② Mask 255.255.255.0 = /24，冇問題。③ IP 172.16.1.2 嘅 N part 係 172.16.1，同 R1 一樣，冇問題。

A、B 錯：IP 同 mask 都 check 過冇問題（而且 A ping 得到 B）。D 錯：問題正正就喺 Host A 嘅 gateway。

🗣️ 教授：「First check the default gateway, and next check the subnet mask, and then check the IP address」— 佢話呢題 very important。

---

