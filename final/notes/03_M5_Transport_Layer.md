# 📙 Module 5：Transport Layer（TCP / UDP）

> **Final Study Guide（M5）列明：** The Transport Layer Functions · Connectionless and Connection-Oriented Protocols · Three-way Handshake · Windowing · Window Size · TCP Dynamic Sliding Windows · Acknowledgment · TCP and UDP Port Numbers · Identifying Application Processes Using Port Numbers · **TCP Sequence and Acknowledgement** · TCP · UDP · Comparing TCP and UDP
>
> 🎯 官方 47 題入面同 M5 有關嘅係 **Q16–Q19、Q21–Q25、Q44**（Q20 DNS 屬 M4，但 DNS 行 UDP 都要識）。

---

## 1. 考試提示（先睇）

> 🗣️ 教授：「This is important. Important, put a star, put a star, put a star. Very important for our final exam.」（5 Nov，講緊 slide 29 TCP Sequence and Acknowledgment）

> 🗣️ 教授：「you guys need to be familiar with this.」（17 Nov，講緊 slide 12 handshake 數字）

> 🗣️ 教授：「no need to memorize these numbers for your [final] exam … I don't check your memorization in the exam」（5 Nov，講緊 port numbers）

| 最可能點考 | 去邊節 |
|---|---|
| **Short answer：** slide 29 填格（source / destination port、SEQ、ACK、window size） | §8 |
| **Short answer：** three-way handshake 數字（SEQ=200 / SEQ=1450） | §4 |
| **Short answer：** PC → UST / Facebook 嘅 Port + IP + MAC 表 | §9 |
| **Short answer：** 由 window size 推 ACK、segment 唔見咗點處理 | §5、§6 |
| **MC：** Q16–Q19、Q21–Q25、Q44 | §11 |

> 🗣️ 教授：「Underline the keywords of the questions.」（24 Nov）

- **MC 技巧：** 先 underline 題目 keywords，例如 "connection-oriented"、"without windowing"、"common to both"。
- **刪除法：** 教授冇教過嘅 option 通常唔係答案（Q16 "checksum values"：「I didn't discuss」）。**Q22 D 係例外**（見 §10.2）。

---

## 2. Transport Layer 做咩？（Functions）

### 2.1 最重要：Reliability

**Reliability is the most important job of the transport layer: error detection (acknowledgment to the sender) + error correction (retransmission) + sequence numbers (put segments back in order).**

- Error detection 靠 receiver 回 **acknowledgment（ACK）** 俾 sender；error correction 靠冇 ACK 就 **retransmission**；再加 **sequence numbers**，次序亂咗都可以排返。
- Transport layer 得兩個 protocols：**TCP = reliable**（以上三樣都有）；**UDP = unreliable but fast**（一樣都冇），用喺 **time-sensitive** data（video / audio streaming、VoIP）。

![Transport Layer Role and Services：左 = UDP 要嘅特性、右 = TCP 要嘅特性 (slide 3)](../img/slides/M5_tcp_udp_props.jpg)

- 教授用 slide 3 做 quiz：
  - **左邊 = UDP**：Fast、Low overhead、Does not require acknowledgements、Does not resend lost data、Delivers data as it arrives。例子：IP Telephony、Streaming Video。
  - **右邊 = TCP**：Reliable、Acknowledge data、Resend lost data、Delivers data in order sent。例子：SMTP/POP（email）、HTTP。
- **Application developers choose the appropriate Transport Layer protocol based on the nature of the application.**

### 2.2 Five basic services（slide 5，要識用英文寫）

1. **Segmenting upper-layer application data**：大 data 切細做 segments（slide 4：1 MB file 切做 **1000 segments × 1000 bytes**，PC2 再砌返）
2. **Establishing end-to-end operations**：建立 connection，即 three-way handshake（§4）
3. **Sending segments from one end host to another end host**
4. **Ensuring data reliability provided by sequence numbers and acknowledgments**（§6）
5. **Ensuring flow control provided by sliding windows**（§5）

**Reliable Data Transport（slide 7）**，TCP 會做呢四樣：
- **Ensure that segments delivered will be acknowledged to the sender**
- **Provide for retransmission of any segments that are not acknowledged**
- **Put segments back into their correct sequence at the destination**
- **Provide congestion avoidance and control**

### 2.3 Transport layer 四項工作

| 工作 | English exam sentence | 靠乜做 |
|---|---|---|
| **Tracking individual conversations** | Port numbers keep track of different conversations crossing the network at the same time. | Port numbers（再加 SEQ / ACK） |
| **Segmentation** | TCP divides outgoing messages into segments. | TCP（UDP 唔做） |
| **Reassembly** | TCP reassembles the segments into a complete message at the destination using sequence numbers. | Sequence numbers |
| **Identifying the application（multiplexing）** | Multiplexing allows the receiving host to decide the correct application for which the data is destined, based on the port number. | Destination port number |

> 🎯 **Review Q16**：Transport layer 用邊三樣嘢管理 separate data streams？答案係 **A port numbers、D sequence numbers、F acknowledgment numbers**，即係 slide 29 segment header 入面嘅欄位。B checksum values、C authentication keys、E encryption algorithms 教授全部冇教過，剔走。
>
> 🎯 **Review Q23**：邊層提供 connection-oriented、reliable data transfer？**D Transport**。
>
> 🎯 **Review Q24**：Receiver 唔 ACK，source 就 retransmit，呢個係邊層做？**D transport**（§6.3）。

### 2.4 Sequence numbers：「I miss you」例子

![教授手寫：「I miss you」分三條路去，到達次序亂咗，要靠 sequence numbers 排返 (M5 Supplementary)](../img/slides/M5s_i_miss_you.jpg)

| Sequence #（sender 加） | Segment | 行邊條路 | 速度 | 到達次序 |
|---|---|---|---|---|
| ① | "I" | A → C → D | slow | 第 3 |
| ② | "miss" | A → E → D | average | 第 2 |
| ③ | "you" | A → B → D | fast | **第 1** |

- Data link 同 network layer 照到達次序交上去，所以 receiver 收到 "**you miss I**"。**Transport layer 睇 sequence numbers 排返做 "I miss you"**，先交俾 application。
- **Sequence numbers are used to reassemble segments into their original order.**（slide 6）
- 教授必問：**Who creates the sequence numbers? Sender**（create segments 嗰陣加）。**Useful to whom? Receiver**（用嚟 reorder）。

> 🗣️ 教授：「Remember, sequence numbers are TCP only, but not for UDP」（3 Nov）

⚠️ 陷阱：UDP **冇** sequence numbers，所以**唔會 reorder**（"delivers data as it arrives"）。原因係 rearrange 會加 delay，video / audio streaming 頂唔順。

### 2.5 Port、SEQ、ACK 放喺邊？（encapsulation）

| Layer | PDU | Header | 入面有乜 |
|---|---|---|---|
| Transport（L4） | **Segment**（UDP 叫 datagram） | **Segment header** | Source port、destination port、sequence number、acknowledgment number、window size |
| Network（L3） | Packet | Packet header | Source / destination **IP** |
| Data link（L2） | Frame | Frame header | Source / destination **MAC** |

- 教授 drill：「IP address 邊層？**Network**。MAC 邊層？**Data link**。Port numbers 邊層？**Transport**。」

---

## 3. Connection-Oriented vs Connectionless

**Connection-oriented protocol: a protocol that requires an exchange of messages before data transfer begins, or that has a required pre-established correlation between two endpoints.**
傳 data **之前**要先建立 connection（TCP 用 three-way handshake），流程係 establish → communicate → terminate。

**Connectionless protocol: a protocol that does not require an exchange of messages and does not require a pre-established correlation between two endpoints.**
唔使事先建立 connection，直接一路送（UDP）。

| | Connection-oriented | Connectionless |
|---|---|---|
| 教授比喻 | **打電話**：撥號 → 最近嘅 PCCW tower → 一個個 tower 駁去 UK → 講 "hello" = **connection established** → 傾 → 收線 = **terminated** | **寄信**：寫好就放入最近個郵筒，唔會預先通知對方 |
| 知唔知對方收到？ | 知（有 ACK） | Sender 唔知 receiver 喺唔喺度、封信到咗未、睇唔睇得明；receiver 唔知封信幾時到（slide 9） |
| Protocol | **TCP** | **UDP** |
| Reliability | **More reliable** | Unreliable |
| 速度 | 慢啲（overhead 多） | **快** |

> 🗣️ 教授：「Connection-oriented means like making a phone [call].」（3 Nov）

> 🗣️ 教授：「Connection-oriented is more reliable」（3 Nov）

⚠️ 陷阱：教授有兩次口誤。17 Nov 溫習時講咗 "connectionless is something like making a phone call"；5 Nov 又話 connection-oriented "safer, faster"。正確係 **phone call = connection-oriented（TCP）**、**letter = connectionless（UDP）**，而**快嘅係 UDP**。

> 🎯 **Review Q17**："TCP is connection-oriented" 即係乜？答案 **C: TCP negotiates a session for data transfer between hosts**，即 three-way handshake（交換 ISN、port numbers、initial window size）。
> - A "only LAN connections" ✗：TCP 隔好遠都用得
> - B "directly connected" ✗
> - D "reassembles the data streams **in the order that it is received**" ✗：照收到次序交上去係 **UDP** 嘅行為；TCP 係用 sequence numbers 還原 **original order**
>
> 🎯 **Review Q19**：exchanges data **without windowing or flow control**，而且 **must rely on higher layer protocols**。答案 **B: UDP, connectionless**。

---

## 4. Three-way Handshake ⭐⭐

**TCP is connection-oriented, so it requires connection establishment before data transfer begins.**

**For a connection to be established, two hosts must synchronize on each other's initial sequence numbers (ISNs).**
兩邊交換「起始號碼」。SYN 就係 synchronize。

**Initial sequence numbers are actually large random numbers chosen by each host.**
兩邊各自揀，唔使由 0 開始。教授用 10 / 20、200 / 1450 只係為咗易計。

**Connection establishment refers to the process of initializing sequence and acknowledgement fields and agreeing to the port numbers used.**（slide 10）

### 4.1 教授個故事：交換 name card = 交換 ISN

- 喺中環見到個靚女，望住佢、跟住佢、撞到佢、同佢傾偈，全部都**未算 establish connection**。**交換咗 name card** 先算。第一樣交換嘅嘢叫 **initial**，所以叫 **initial sequence numbers**。
- 本來要 **4 個 messages**：我嘅 SEQ → 佢 ACK → 佢嘅 SEQ → 我 ACK。**將 ② 同 ③ 合併**就變 **3 個 = three-way handshake**：

| Msg | 方向 | 內容 | Slide 11 寫法 |
|---|---|---|---|
| ① | Percy → 女朋友 | **SEQ = 10**（我嘅 ISN） | **SYN**（seq = x） |
| ② | 女朋友 → Percy | **ACK = 11**（10 + 1）+ 佢嘅 **SEQ = 20**，仲加埋 "please send me three letters"（= initial window size） | **SYN, ACK**（seq = y，ack = x + 1） |
| ③ | Percy → 女朋友 | **ACK = 21**（20 + 1） | **ACK**（ack = y + 1） |

### 4.2 Slide 12 真實例子：Web browser ↔ Web server（必識）

![TCP Connection Establishment：SEQ=200 → SEQ=1450, ACK=201 → SEQ=201, ACK=1451 (slide 12)](../img/slides/M5_handshake_ports.jpg)

| Step | Flags | 方向 | SPORT → DPORT | SEQ | ACK | 意思 |
|---|---|---|---|---|---|---|
| ① | **SYN** | Browser → Server | 49152 → 80 | **200** | — | 「我嘅 ISN 係 200」 |
| ② | **SYN, ACK** | Server → Browser | 80 → 49152 | **1450** | **201** | 「收到 200，下一個想要 201；我嘅 ISN 係 1450」 |
| ③ | **ACK** | Browser → Server | 49152 → 80 | **201** | **1451** | 「收到 1450，下一個想要 1451」 |

- 規則：**ACK = 對方嘅 SEQ + 1**（200 → 201、1450 → 1451）。③ 嘅 **SEQ = 201**，即係 server 喺 ② 要求嘅號碼（我嘅 SEQ = 對方上一次 ACK 我嘅數）。
- Ports：browser 係 client，用 **dynamic port 49152**；web server 用 **well-known port 80**。方向一轉，SPORT / DPORT 就**對調**。
- 你打 www.ust.hk 或者 www.facebook.com，browser（client）同 web server（software）就係做呢三步。教授：「**First message is three-way, no data yet.**」

### 4.3 Handshake 建立咗咩？（3 樣嘢）

**The three-way handshake (1) exchanges the initial sequence numbers (ISNs) of both hosts, (2) agrees on the source and destination port numbers, and (3) sets the initial window size, which is decided by the receiver. No data is sent during the handshake.**

1. **Initial sequence numbers**（兩邊各一個）
2. **Port numbers**（sender's port、receiver's port）
3. **Initial window size**：receiver 喺 message ② 講，好似「please send me three letters」。Slide 10 只寫 ISN + port numbers，第三樣係教授自己加嘅；但佢上堂同溫習都講 "three things"，所以 short answer 三樣都寫。

> 🗣️ 教授：「We have not started sending a data yet, only established」（5 Nov）

✍️ **Short answer 模板：** Before any data is sent, TCP performs a three-way handshake. (1) The client sends a SYN segment with its initial sequence number (SEQ=200). (2) The server replies with SYN-ACK, carrying its own ISN (SEQ=1450) and ACK=201, meaning it expects 201 next. (3) The client sends ACK=1451. The handshake synchronizes both ISNs, agrees the port numbers (49152 and 80) and sets the initial window size. Only then does data transfer begin.

⚠️ 陷阱：ACK 唔係「thank you for 200」，而係「**下一個想要 201**」。

⚠️ 陷阱：Handshake 係 **3 個 messages、冇 data**。Slide 29 嗰種 SEQ/ACK 係 **middle of data communication**，唔係 handshake。

⚠️ 陷阱：問 step ③ 嘅 SEQ，答 **201**（唔係 200，亦唔係 1451）。

- 用完之後 TCP 仲會 **terminate** connection（slide 30 "Connection Establishment and Termination"，好似收線）。Termination 細節教授冇教。

[[trainer:tcp?type=handshake|🤝 練習：Three-way handshake SEQ / ACK]]

---

## 5. Windowing、Window Size、Sliding Windows、Flow Control

### 5.1 定義（slide 13–14）

- **Windowing is a flow-control mechanism requiring that the source device receive an acknowledgment from the destination.**
- **Window size determines the amount of data that can be transmitted at one time before receiving an acknowledgment.** 即係未收到 ACK 之前，最多可以連續送幾多 data。
- **Window field implies the maximum number of unacknowledged bytes allowed outstanding at any instance in time.** 正式單位係 bytes；教授寄信例子就用「封」嚟數。
- **Larger window sizes increase communication efficiency.** 因為唔使送一個就等一次 ACK。
- **TCP uses expectational acknowledgments (Forward Acknowledgment).** **The acknowledgement number is the number of the next expected byte.**

教授個寄信故事：寄信去英國要一個星期，如果每封都等 ACK 先寄下一封，就好慢。所以**喺 handshake 時約定**：「你唔使每封都 ACK，收齊三封先 ACK」，即 **window size = 3**。

### 5.2 教授例子：window 3 → 2 → 4

| 回合 | Window（receiver 定） | Sender 送 | Receiver 回 | 點解咁 |
|---|---|---|---|---|
| 1 | **3**（handshake 時定） | 1、2、3 | **ACK 4**（3 + 1），window **2** | 佢忙（老細俾好多嘢佢做），**slide down** |
| 2 | 2 | 4、5 | **ACK 6**，window **4** | 佢放假得閒，**slide up** |
| 3 | 4 | 6、7、8、9 | **ACK 10** | 再睇佢忙定閒 |

### 5.3 Slide 14：用 bytes 計

![Window Size：window 3000 bytes、每個 segment 1500 bytes → ACK 3001、ACK 6001 (slide 14)](../img/slides/M5_window_size.jpg)

- Window = 3000 bytes，但一個 segment 只放 1500 bytes，所以每次送 2 個先等 ACK：
  - SEQ 1 + SEQ 1501 → **ACK 3001**
  - SEQ 3001 + SEQ 4501 → **ACK 6001**
- 計法：**ACK = 最後收到嘅 byte + 1 = 最後一個 segment 嘅 SEQ + 佢嘅長度**（1501 + 1500 = 3001）。

### 5.4 邊個決定 window size？Receiver ⭐

**The window size is decided by the receiver and is advertised in every acknowledgment: each acknowledgement contains a window advertisement that indicates the number of bytes the receiver can accept.**（slide 20）

- Receiver **忙、buffer 就快滿**，window 就 **slide down**；**得閒**就 **slide up**。
- **TCP window sizes are variable during the lifetime of a connection. The window "slides" up and down based on network performance, so it is called sliding window.**（slide 16）
- 點解要咁做？選科時人人同時入 course registration server，server 忙就要叫你 slow down，唔係 server 會 collapse。教授仲舉咗 TVB 選美投票嘅例：大家同時投票，5 分鐘 server 就冧咗。

> 🗣️ 教授：「window size is always [decided] by the receiver」（3 Nov）

> 🗣️ 教授：「If the receiver is busy, window size sliding down. If the receiver is free, window size sliding up.」（5 Nov）

⚠️ 陷阱：window size **唔係 sender 揀**。每個 ACK 都帶**兩樣嘢**：acknowledgment number **加** expected window size。

### 5.5 TCP Dynamic Sliding Windows（slide 18 / 19）

![TCP Dynamic Sliding Windows：segment 3 lost → ACK 3 window size 2，window 由 3 跌到 2 (slide 18)](../img/slides/M5_sliding_window.jpg)

- **Slide 18（slide down）：** send 1、2、3，其中 **3 lost** → receiver 回 **ACK 3, window size 2** → send 3、4 → ACK 5, window 2 → send 5、6 → ACK 7, window 2。Window 由 **3 變 2**。

![TCP Dynamic Sliding Windows：ACK=1000 Window=3000 → ACK=4000 Window=4000，window 升咗 (slide 19)](../img/slides/M5_sliding_window2.jpg)

- **Slide 19（slide up）：** browser 話 **ACK=1000, Window=3000** → server 送 SEQ 1000、2000、3000（每個 1000 bytes）→ browser 話 **ACK=4000, Window=4000** → server 送 SEQ 4000、5000、6000、7000。Window 由 **3000 變 4000**。
- 留意 slide 19 嘅 segment 由 1000 開始數（1000–1999、2000–2999…），所以 ACK = 3000 + 1000 = **4000**，一樣係 "next expected byte"。

### 5.6 Flow control 同 congestion avoidance

- **Flow control using windowing is the process that uses window sizes to protect buffer space.**（slide 35）目的係保護 receiver 嘅 buffer，唔好俾佢爆。
- Slide 17（Stop / Go）：
  1. Receiver **buffer full**，回 **"Not ready"**，sender **Stop**
  2. Receiver 處理咗啲 segments，**buffer OK**，回 **"Ready"**，sender **Go**
  3. Sender **resume transmission**
- **Congestion avoidance（slide 15）：If segments are lost because of congestion, the receiver will acknowledge the last received sequential segment and reply with a reduced window size.** 例子見 §6.2。

---

## 6. Acknowledgment、Lost Segment 同 Retransmission

### 6.1 Expectational（forward）acknowledgment

**TCP uses expectational (forward) acknowledgment: the ACK number is the number of the next byte (segment) the receiver expects to receive.**

> 🗣️ 教授：「acknowledgement is not 'thank you very much for number 10'」（3 Nov）

- 教授個「kiss」故事：女朋友唔會話「多謝你嗰一個」，佢會問「can you give me one more?」。所以 **ACK = 期待下一個 = x + 1**。

| 題目點數 | ACK 點計 | 例子 |
|---|---|---|
| 數 segments（slide 29、寄信例子） | 最後收到嘅 # + 1 | 收到 10，**ACK 11** |
| 數 bytes（slide 14 / 15） | 最後收到嘅 byte + 1 = SEQ + length | SEQ 1501（1500 bytes），**ACK 3001** |
| Handshake | 對方 ISN + 1 | SEQ 200，**ACK 201** |
| 有 segment 唔見咗 | **第一個未收到**嘅號碼 | 收到 1、3，唔見 2，**ACK 2** |

### 6.2 Segment 唔見咗點算？

**The receiver acknowledges the first missing segment (byte) and reduces the window size so that only the missing data is retransmitted.**

**教授例子（window 3，segment 2 lost）：**
1. Percy 送 1、2、3，**2 唔見咗**。女朋友手上有 1 同 3。
2. ✗ 如果回 **ACK 4**，sender 就會接住送 4、5、6，**2 永遠補唔返**。
3. ✓ 應該回 **ACK 2 + window 1**：最後連續收到嘅係 1，1 + 1 = 2；佢已經有 3，唔使再送，所以 window 1，**淨係重送 2**。
4. 收齊 1、2、3 之後回 **ACK 4**，新 window 睇佢忙定閒（3、2、4 都得）。

**Slide 18 對比：** 唔見嘅係**最後一個**（3），後面冇嘢收咗，所以回 **ACK 3 + window 2**，sender 送 3、4，冇重複。

**Slide 15（bytes，congestion）：**

![TCP Flow Control – Congestion Avoidance：3001–4500 lost → ACK 3001, window size 1500 (slide 15)](../img/slides/M5_congestion.jpg)

| Step | Sender → Receiver | Receiver → Sender |
|---|---|---|
| 1 | SEQ 1（bytes 1–1500） | |
| 2 | SEQ 1501（bytes 1501–3000） | **ACK 3001** |
| 3 | SEQ 3001（bytes 3001–4500）**✗ lost**（congestion） | |
| 4 | SEQ 4501（bytes 4501–6000）✓ 收到 | **ACK 3001, window 1500** |
| 5 | 重送 SEQ 3001（bytes 3001–4500） | **ACK 6001**（slide 冇畫，跟教授邏輯推出嚟） |

> 🗣️ 教授：「Now we change the window size to be 1,500 because we want to get only this one back.」（3 Nov）

⚠️ 陷阱：唔好 ACK 過咗個窿（即係回 ACK 4 或者 ACK 6001），咁唔見咗嗰個 segment 就永遠補唔返。

### 6.3 Timer + retransmission queue（slide 20）

**Sender keeps a record of each data packet that it sends and expects an acknowledgment. Sender starts a timer when it sends a segment, and it retransmits if the timer expires before an acknowledgment arrives (transmission rate should be slowed).**

1. 送 segment 1 嘅時候，**copy 放入 retransmission queue**，同時 **start timer**。等幾耐由 sender 按距離決定，例如寄香港等幾日、寄英國等一個星期。
2. Timer 倒數到 0 都未有 ACK，叫 **timer expires**：由 queue 攞 copy 出嚟 **retransmit**，再 restart timer。
3. Timer 未到 0 已經收到 ACK：送下一個，一樣 keep copy + start timer。

> 🗣️ 教授：「If timer becomes zero, we call it timer expires」（5 Nov）

✍️ **Short answer 模板：** TCP keeps a copy of every segment it sends in a retransmission queue and starts a timer. If the acknowledgment arrives before the timer expires, the next segment is sent. If the timer expires, the segment is retransmitted. When a segment is lost, the receiver acknowledges the first missing number and may reduce the window size so that only the missing data is resent.

> 🎯 **Review Q24**：Receiver 發現 error 就唔 ACK，source retransmit 未 ACK 嘅 data，係邊層支援？**D transport**。

---

## 7. TCP 同 UDP Port Numbers

### 7.1 點解要 port numbers？

**The internet layer delivers data from one computer to another, but it does not know which application sent the data or which application on the receiving computer needs it. The transport layer uses port numbers to give the data to the correct application.**

- 例：開咗 5 個 browser windows。IP 負責將 data 送到部機，**transport layer 確保每個 browser 收到自己嘅 data**。
- **TCP and UDP use port numbers to pass information to the upper layers.**
- **Port numbers are used to keep track of different conversations crossing the network at the same time; they enable the receiving computer to know which application to give the data to.**
- **By each process having its own port number, a PC can have multiple conversations with other PCs (this is called multiplexing).**
- Port numbers 對 **receiver** 有用：receiver 睇 **destination port**，決定交俾邊個 application。

> 🗣️ 教授：「Port numbers are useful to the sender or the receiver? … receiver」（5 Nov）

![Using Port Numbers to Identify the Correct Application Process：destination port 49153 → Browser2 (slide 23)](../img/slides/M5_port_to_app.jpg)

- Slide 23：Keith 部機有 4 個 applications，Browser1 用 **49152**、Browser2 用 **49153**、E-mail client 用 **49154**、FTP client 用 **49155**。收到 **Dest. Port = 49153** 嘅 TCP segment，TCP software 就交俾 **Browser2**。

> 🎯 **Review Q21**：TCP/UDP port numbers 有咩用？答案 **D: track different conversations crossing the network at the same time**。其他選項各自對應另一個概念：
> - A "indicate the beginning of a three-way handshake"：係 SYN / ISN 嘅工作
> - B "reassemble the segments into the correct order"：係 **sequence numbers**
> - C "number of data packets that may be sent without acknowledgment"：係 **window size**

### 7.2 三個範圍（IANA）

| Range | 名 | 邊個用 | 例子 |
|---|---|---|---|
| **0–1023** | **Well-known ports** | **Servers** | HTTP 80、Telnet 23 |
| **1024–49151** | **Registered ports** | 用戶自己安裝嘅 applications；冇 server 用嗰陣，client 都可以攞嚟做 source port | Slide 29 client 用 1028 |
| **49152–65535** | **Dynamic / private ports** | **Clients**（動態分配） | Browser 用 49152 或 50,000 |

- **Most TCP/IP applications use a client/server model for communications.**
- **Servers cannot use dynamic port numbers because clients must know ahead of time what port numbers servers use.** 所以 server 用 well-known port。
- **Each client on the same host uses a different port number, but a server uses the same port number for all connections.** 例如 browser 1 用 50,000、browser 2 用 50,001，但 UST 同 Facebook 嘅 web server 都係 80。
- **Well-known port numbers are controlled by IANA (Internet Assigned Numbers Authority).** 冇人可以自己改；每部機嘅 OS（Windows / Linux / Unix）已經內置呢個表，教授話「you don't know but your computer knows」。

> 🗣️ 教授：「no need to memorize these numbers for your [final] exam」（5 Nov）

所以**唔使死背**，但要識認：見到 80、23 就知係 server 嘅 well-known port；見到 49152 或以上就知係 client 嘅 dynamic port。

⚠️ 陷阱：17 Nov 教授一度隨口叫 80 做 "registered / reserved" port。跟 slide，**80 細過 1024，係 well-known**。

⚠️ 陷阱：Slide 29 嘅 client 用 **1028**（registered range）做 source port。Client **唔一定**用 49152 或以上，slide 25 容許咁做。

### 7.3 Popular well-known ports（slide 27）

| Port | Protocol | Application |
|---|---|---|
| 20 | TCP | FTP data |
| 21 | TCP | FTP control |
| 23 | TCP | Telnet |
| 25 | TCP | SMTP（Simple Mail Transfer Protocol） |
| 53 | **TCP, UDP** | DNS（Domain Name System） |
| 69 | **UDP** | TFTP（Trivial FTP） |
| 80 | TCP | **HTTP（WWW）** |
| 110 | TCP | POP3（Post Office Protocol version 3） |
| 161 | **UDP** | SNMP（Simple Network Management Protocol） |

- 記法：呢個表入面只有 **TFTP、SNMP 用 UDP**，DNS 兩樣都用，其餘全部 TCP。
- DHCP 唔喺呢個表。佢用 **UDP**（server 67 / client 68），練習器有機會問到。

### 7.4 Client 連去 web server port 80（slide 26）同 netstat（slide 28）

- Request：**SPORT 49152 → DPORT 80**；Reply：**SPORT 80 → DPORT 49152**。方向一轉就對調。

![netstat 輸出：Proto / Local Address / Foreign Address / State (slide 28)](../img/slides/M5_netstat.jpg)

- **Netstat is used to examine TCP connections that are open and running on a networked host.**
- 四個欄位：
  - **Proto**：TCP
  - **Local Address**：例如 kenpc:3158，即自己部機 + client port
  - **Foreign Address**：例如 207.138.126.152:http，即對方 + port 80
  - **State**：ESTABLISHED
- 教授嘅角度係 cyber security。中咗 malware 之後（佢舉咗假招聘廣告害到 crypto exchange 被 hack 嘅例），黑客要同你部機 establish connection。喺 command prompt 打 `netstat` 就見到所有 established connections，可以搵出可疑嘅。

---

## 8. ⭐⭐⭐ TCP Sequence and Acknowledgment（slide 29）

> 🗣️ 教授：「This is what I'm checking in the exam, by the way」（5 Nov）

> 🗣️ 教授：「when the exam, see the window size … depending on the window size, the acknowledgement number will be different」（5 Nov）

![TCP Sequence and Acknowledgment：1028 ↔ 23（Telnet），Seq 10 / Ack 5 → Seq 5 / Ack 11 → Seq 11 / Ack 6 (slide 29)](../img/slides/M5_seq_ack.jpg)

**考法：** 教授會遮住上面同下面啲格（"put a box on top and box on the bottom"），叫你填 **source port、destination port、SEQ、ACK、window size**（即係 "…" 嗰格）。呢段係 **middle of the data communication，唔係 handshake**。

**點讀：**
- **Sequence number = "this is what we are sending"**，即我而家送緊第幾號
- **Acknowledgment number = "please send me starting from that number"**，即我下一個想你送第幾號
- **"…" = (expected) window size**。以上全部喺 **segment header**（transport layer）

### 8.1 填格四步

1. **Ports：** client → server 方向，SPORT = client port（1028），DPORT = server 嘅 well-known port（23，Telnet）。回程就**對調**。
2. **SEQ：** 每一輪我第一個 SEQ = **對方上一次 ACK 我嘅數**，同一個 window 入面之後嘅就順住 +1。Server 送 #5，因為 client 話 ACK 5；client 送 #11，因為 server 話 ACK 11。
3. **ACK：** = 我**最後收到**對方嘅 # **+ 1**（如果數 bytes，就係 SEQ + length）。
4. **Window：** = 收到 ACK 之前送咗幾多個。冇 lost 嘅話，**window = 對方回嘅 ACK − 我第一個 SEQ**。例如送 SEQ 10、收 ACK 11，window 係 **1**；送 SEQ 10、11、收 ACK 12，window 係 **2**。

### 8.2 Worked table A：Slide 29 原版（window = 1）

| # | 方向 | Source port | Dest port | SEQ | ACK | Window | 意思 |
|---|---|---|---|---|---|---|---|
| 1 | Client → Server | 1028 | 23 | **10** | **5** | **1** | 「I sent #10」；想要你嘅 #5 |
| 2 | Server → Client | 23 | 1028 | **5** | **11** | **1** | 「I received #10, now send #11」；同時送 #5 |
| 3 | Client → Server | 1028 | 23 | **11** | **6** | 1（之後 receiver 可以改） | 送 #11；收到 #5，想要 #6 |

- 點知 window = 1？SEQ 10 換嚟 ACK 11，即係只送咗 #10。ACK 5 之後 server 只送 #5，client 就回 ACK 6。

> 🗣️ 教授：「This is number one for sure, we know that. But this one could be changed.」（5 Nov，講第 3 行嘅 window）

### 8.3 Worked table B：如果 window = 2（教授嘅 what-if）

| # | 方向 | Source port | Dest port | SEQ | ACK | Window |
|---|---|---|---|---|---|---|
| 1 | Client → Server | 1028 | 23 | **10** | 5 | 2 |
| 2 | Client → Server | 1028 | 23 | **11** | 5 | 2 |
| 3 | Server → Client | 23 | 1028 | **5** | **12** | 2 |
| 4 | Server → Client | 23 | 1028 | **6** | **12** | 2 |
| 5 | Client → Server | 1028 | 23 | **12** | **7** | 2 |

- Client 連送 10、11，所以 server 回 **ACK 12**（11 + 1）。Server 連送 5、6，所以 client 回 **ACK 7**。
- 教授口訣：「ACK 5」= 由 5 開始送。
  - Window 1：送 5，下一個 ACK 係 **6**
  - Window 2：送 5、6，下一個 ACK 係 **7**
  - Window 3：送 5、6、7，下一個 ACK 係 **8**

### 8.4 Worked table C：數 bytes + 有 segment 唔見（slide 15 數字，加埋 ports）

情境：Web server（port 80）送網頁俾 browser（port 49152），window = 3000 bytes，每個 segment 1500 bytes。Ports 係我加上去嘅，等你連 port 欄都練埋。

| # | 方向 | Source port | Dest port | SEQ | Data（bytes） | ACK | Window |
|---|---|---|---|---|---|---|---|
| 1 | Server → Browser | 80 | 49152 | 1 | 1–1500 | — | — |
| 2 | Server → Browser | 80 | 49152 | 1501 | 1501–3000 | — | — |
| 3 | Browser → Server | 49152 | 80 | — | — | **3001** | 3000 |
| 4 | Server → Browser | 80 | 49152 | 3001 | 3001–4500 ✗ lost | — | — |
| 5 | Server → Browser | 80 | 49152 | 4501 | 4501–6000 ✓ | — | — |
| 6 | Browser → Server | 49152 | 80 | — | — | **3001** | **1500** |
| 7 | Server → Browser | 80 | 49152 | 3001 | 3001–4500（retransmit） | — | — |
| 8 | Browser → Server | 49152 | 80 | — | — | **6001** | receiver 決定 |

（「—」即係呢題唔考嗰格。）

### 8.5 反推 window size 速查

| 你見到 | Window size |
|---|---|
| 送 SEQ 10，對方回 ACK 11 | **1** |
| 送 SEQ 10、11，對方回 ACK 12 | **2** |
| 對方話 ACK 5，我送 5、6、7，對方回 ACK 8 | **3** |
| 送 SEQ 1、1501（各 1500 bytes），對方回 ACK 3001 | **3000 bytes** |

⚠️ 陷阱：計 ACK 之前**先睇 window size**。Window 2 嘅話，ACK 唔係 11，而係 12。

⚠️ 陷阱：成條 connection 嘅 port numbers 都唔變（1028 同 23），只係**按方向對調**。

[[trainer:tcp?type=ack|🔢 練習：ACK number 計算（SEQ + bytes）]]

---

## 9. 補充練習：PC → UST / Facebook（Port + IP + MAC 表）

![教授手寫：PC 兩個 browsers 分別連 UST web server 同 FB server，四個 communications 嘅 Port / IP / MAC (M5 Supplementary)](../img/slides/M5s_ports_ip_mac.jpg)

**設定：**
- **PC（client）：** IP-1、MAC-1。Browser ① 用 port **50,000**（去 UST），browser ② 用 port **50,001**（去 FB）
- **UST web server：** IP-2、MAC-2、port **80**
- **Facebook server：** IP-3、MAC-3、port **80**

| Communication | Port（S, D） | IP（S, D） | MAC（S, D） |
|---|---|---|---|
| PC → UST | (50,000, 80) | (IP-1, IP-2) | (MAC-1, MAC-2) |
| PC → FB | (50,001, 80) | (IP-1, IP-3) | (MAC-1, MAC-3) |
| UST → PC | (80, **50,000**) | (IP-2, **IP-1**) | (MAC-2, **MAC-1**) |
| FB → PC | (80, **50,001**) | (IP-3, **IP-1**) | (MAC-3, **MAC-1**) |

- 兩個 replies 都經**同一張 NIC** 入嚟。佢哋嘅 **destination IP 一樣（IP-1）**，**destination MAC 都一樣（MAC-1）**，所以分唔到。**淨係 destination port（50,000 vs 50,001）分得到**應該交俾邊個 browser。
- **De-encapsulation 次序：**
  1. 睇 destination **MAC**（frame header）：係咪俾我部機？
  2. 睇 destination **IP**（packet header）
  3. 睇 destination **port**（segment header），交俾 browser ① 或者 ②

✍️ **Short answer 模板：** Both replies reach the PC through the same NIC with the same destination MAC address (MAC-1) and the same destination IP address (IP-1), so MAC and IP cannot tell the two browsers apart. The transport layer reads the destination port number (50,000 vs 50,001) to deliver each reply to the correct browser. Port numbers keep track of different conversations crossing the network at the same time.

⚠️ 陷阱（連 M4）：教授張圖將三部機畫喺**同一條線上（同一個 LAN）**，所以 destination MAC 就係 server 嘅 MAC。如果中間有 router（真實 internet 就係咁），PC 送出去嘅 frame **destination MAC 係 default gateway（router）嘅 MAC**，每過一個 router MAC 都會換；**IP 同 port 就由頭到尾唔變**（唔計 NAT）。

[[trainer:tcp?type=reply|↩️ 練習：Reply 嘅 source / destination port]]

### 9.1 送 data 之前要做齊乜？（教授：「I am going to test」，17 Nov）

| Address | 我（sender） | 對方（receiver） |
|---|---|---|
| MAC（data link） | 自己張 NIC | ARP：同一個 network（N part 一樣）就攞對方 MAC，唔同就攞 **default gateway** 嘅 MAC |
| IP（network） | DHCP | **DNS**（最先搵） |
| Port（transport） | Dynamic（例如 49152 或 50,000） | Server 嘅 well-known port（例如 80） |

步驟：
1. 執齊自己三個 address
2. 用 **DNS** 搵對方 IP
3. 用 **ARP** 搵 MAC（或者 default gateway 嘅 MAC）
4. 做 **three-way handshake**
5. 教授：「Now only we can send」，即係到呢步先開始送 data

詳細見 M4 筆記。

---

## 10. TCP vs UDP

### 10.1 TCP（slides 30–31、35）

- **Connection establishment and termination**（connection-oriented）
- **Reliable (error recovery – consumes more bandwidth and uses more processing cycles)**
- **Divides outgoing messages into segments**
- **Reassembles messages at the destination station using sequence numbers. TCP must recover data that is damaged, lost or delivered out of order.**
- **Flow control using sliding windows**
- **Multiplexing using port numbers**
- **TCP relies on IP for end-to-end delivery of data**：搵 best path 係 IP 嘅工作

| Function（slide 35） | Description |
|---|---|
| **Multiplexing** | Function that allows receiving hosts to decide the correct application for which the data is destined, based on the port number |
| **Error recovery（reliability）** | Process of numbering and acknowledging data with Sequence and Acknowledgment header fields |
| **Flow control using windowing** | Process that uses window sizes to protect buffer space |

- 教授：TCP 多出嚟嘅 features 全部都係 **overhead**，包括 sequence numbers + reorder、retransmission queue + timer、retransmission、sliding windows、每個 ACK 帶 window size。佢哋**加 delay，又食多 bandwidth 同 CPU**；連 **receiver 回嘅 ACK message 本身都食 bandwidth**。所以 streaming 唔用 TCP。

### 10.2 UDP（slides 32–34）

- **Connectionless**
- **Unreliable (no error recovery – uses less bandwidth and fewer processing cycles)**
- **Does not reassemble incoming messages**
- **Uses no acknowledgments**
- **Provides no flow control**
- **Less overhead than TCP**

![UDP: Connectionless and Unreliable：datagrams 行唔同路，亂序唔會排返，唔見咗唔會重送 (slide 33)](../img/slides/M5_udp_datagrams.jpg)

- Slide 33：**Out of order datagrams are not re-ordered. Lost datagrams are not re-sent.**

> 🗣️ 教授：「We don't do anything else, just keep sending, keep sending … to make communication fast.」（5 Nov）

> 🎯 **Review Q22**：UDP features（choose 3）答案係 **A no guaranteed delivery of datagrams、D reliability provided by the application layer、E connectionless**。B connection-oriented、C reliable full-duplex、F sliding windowing 全部係 **TCP** 嘅特性。

> 🗣️ 教授：「If you need reliability … we have to add [it] to the application itself」（24 Nov）

- 教授承認 D 係「I didn't mention」嘅新嘢，但佢係 **official answer**，而家當已經教咗。意思係 UDP 本身唔 reliable，要 reliable 就要 **application layer 自己做**，例如 DHCP / DNS 冇 reply 就再 request 一次。

⚠️ 陷阱：教授口講「UDP 冇 error detection 同 error correction」，slide 就寫 **"no error recovery"**。考試寫 **no error recovery、no acknowledgment、no guaranteed delivery** 最穩陣。（UDP header 其實有 checksum，但課程冇教，Q16 嘅 "checksum values" 都係干擾項。）

### 10.3 Comparing TCP and UDP（slide 36）

![Comparing TCP and UDP：只有 "Identifying applications using port numbers" 兩邊都係 Yes (slide 36)](../img/slides/M5_tcp_vs_udp.jpg)

| Feature | TCP | UDP |
|---|---|---|
| Connection | **Connection-oriented**（three-way handshake） | **Connectionless** |
| Reliability / error recovery | ACK + retransmission | 冇；no guaranteed delivery |
| Segmentation and reassembly | Yes | No |
| In-order delivery | Yes（sequence numbers） | No（delivers as it arrives） |
| Flow control and windowing | Yes（sliding windows） | No |
| Identifying applications using port numbers | **Yes** | **Yes**（共通） |
| Layer | Transport（L4） | Transport（L4）（共通） |
| Overhead / 速度 | Overhead 大，慢啲 | Less overhead，**快** |
| 比喻 | 打電話 | 寄信 |

> 🗣️ 教授：「One and only thing common between TCP and UDP is the [port numbers]」（5 Nov）

> 🎯 **Review Q44**：兩者共通嘅特性（choose 2）答案係 **C uses port numbers** 同 **F classified as a transport layer protocol**。教授口講「只有 port numbers 共通」，但 **official answer 要揀埋 F**，跟 official。Windowing、reliability、acknowledges receipt 係 TCP 先有；connectionless 係 UDP 先係。

### 10.4 邊啲 applications 用 TCP / UDP（slides 37–38）

| | Applications | 點解 |
|---|---|---|
| **TCP** | HTTP（80）、FTP（20 / 21）、SMTP（25）、Telnet（23）、POP3（110） | Data 一定要完整到達，要 reliable |
| **UDP：time-sensitive** | VoIP、IPTV（streaming） | Reorder 同 retransmit 會加 delay |
| **UDP：request / reply** | DHCP、DNS（53） | 冇 reply 就再 request，「So no need to have acknowledgement」 |
| **UDP：其他** | TFTP（69）、SNMP（161） | Slide 38 列咗 |

- DHCP / DNS 嘅 reliability 由 application 自己做，連返 Q22 D 同 Q19。
- DNS：slide 27 寫 **TCP, UDP**（port 53），slide 38 就放喺 UDP 嗰邊。

> 🎯 **Review Q18**：FTP 提供 reliable、connection-oriented 嘅 file transfer，用邊個 transport protocol？答案 **B TCP**。TFTP 同 DNS 係 application layer protocols，IP 係 network layer，UDP 係 connectionless。

⚠️ 陷阱：**FTP 用 TCP（20 / 21）**，**TFTP 用 UDP（69）**，一個 T 之差。

> 🎯 **Review Q25**：點解 IP 叫 best-effort？答案 **C: IP does not provide acknowledgment of the data delivery**。
> - A "IP detects lost packets" ✗：error detection 係 transport layer（TCP）同 data link（FCS）做
> - B "validates the content" ✗
> - D "reorders the packets" ✗：reorder 係 TCP 用 sequence numbers 做

> 🗣️ 教授：「TCP take[s] care of the reliability, IP is taking care of finding the best path」（24 Nov）

---

## 11. 官方 Review 題速查（M5）

| Q | 問乜 | 答案 | 一句記住 |
|---|---|---|---|
| 16 | Transport layer 管理 data streams 用邊三樣 | **A, D, F** | Port、sequence、acknowledgment numbers |
| 17 | TCP connection-oriented 即係乜 | **C** | Negotiates a session（handshake） |
| 18 | FTP 用邊個 transport protocol | **B** TCP | Reliable + connection-oriented 即係 TCP |
| 19 | 冇 windowing / flow control、靠 higher layer | **B** | UDP, connectionless |
| 20 | Host name 轉 IP（M4） | **D** DNS | DNS 用 port 53，slide 38 歸 UDP |
| 21 | Port numbers 有咩用 | **D** | Track different conversations at the same time |
| 22 | UDP features（揀 3 個） | **A, D, E** | No guaranteed delivery、reliability by application layer、connectionless |
| 23 | 邊層提供 connection-oriented reliable transfer | **D** Transport | Reliable end-to-end 係 transport layer |
| 24 | Retransmission 喺邊層做 | **D** transport | Timer + retransmission queue |
| 25 | IP 點解係 best-effort | **C** | IP 冇 acknowledgment |
| 44 | TCP 同 UDP 共通（揀 2 個） | **C, F** | Port numbers + transport layer protocol |

[[trainer:quiz/official?topic=M5|📝 做官方 Review MC（M5）]]

---

## 🔥 秒殺重點

1. **Transport layer 最重要係 reliability**：ACK（error detection）+ retransmission（error correction）+ sequence numbers（reorder）。三樣全部係 **TCP** 先有；UDP 一樣都冇，但**快**。
2. **Sequence numbers 由 sender create，receiver 用嚟 reorder**。UDP 冇 sequence numbers（delivers data as it arrives）。
3. **Connection-oriented = 打電話（TCP）**，**connectionless = 寄信（UDP）**。Q17：TCP "negotiates a session"。
4. **Three-way handshake = SYN → SYN-ACK → ACK**：3 個 messages、**冇 data**。
5. Slide 12：**SEQ=200 → SEQ=1450, ACK=201 → SEQ=201, ACK=1451**，ports 係 49152 ↔ 80。
6. Handshake 建立 **3 樣嘢**：initial sequence numbers、port numbers、initial window size。
7. **ACK = next expected**（expectational / forward），唔係「thank you for 10」。數 segments 就 +1，數 bytes 就 SEQ + length。
8. **Window size = 未收到 ACK 之前可以送幾多 data**。Larger window = more efficient。
9. **Window size 由 receiver 決定**，**每個 ACK 都帶**。忙就 slide down，得閒就 slide up，呢個就係 **sliding window / flow control**。
10. **Segment 唔見咗**：receiver ACK 第一個唔見嘅號碼，再縮細 window，sender 淨係重送唔見嗰個（例：ACK 2 window 1；ACK 3001 window 1500）。
11. **Timer + retransmission queue**：每送一個就 keep copy + start timer，timer expires 就 retransmit（Q24：transport layer）。
12. **Port numbers keep track of different conversations at the same time**（Q21）。佢哋對 **receiver** 有用：destination port 決定交俾邊個 application，即 multiplexing。
13. **Well-known 0–1023 俾 servers 用**；registered 1024–49151；**dynamic 49152–65535 俾 clients 用**。Server 所有 connections 用同一個 port，client 每個 app 用唔同 port。
14. 常見 ports：HTTP 80、Telnet 23、FTP 20 / 21、SMTP 25、DNS 53（TCP / UDP）、TFTP 69（UDP）、POP3 110、SNMP 161（UDP）。唔使死背，識認就得。
15. **Slide 29**：SEQ = 我送緊乜；ACK = 請由呢個號碼開始送；**每輪我第一個 SEQ = 對方上次嘅 ACK**；ports 按方向對調；"…" = window size。
16. **送 SEQ 10 收 ACK 11，window 係 1；收 ACK 12，window 係 2**。計 ACK 之前先睇 window。
17. **兩個 replies 嘅 destination IP 同 MAC 都一樣，淨係 destination port 唔同**，所以靠 port 決定交俾邊個 browser。
18. Port / SEQ / ACK / window 喺 **segment header（L4）**；IP 喺 packet header（L3）；MAC 喺 frame header（L2）。
19. **UDP（Q22）**：no guaranteed delivery、**reliability provided by the application layer**、connectionless。用喺 VoIP、IPTV、DHCP、DNS、TFTP、SNMP。
20. **TCP 同 UDP 共通（Q44）= port numbers + transport layer protocol**。FTP 用 TCP（Q18）；IP 係 best-effort，因為冇 acknowledgment（Q25）。

## ✅ 考前自我檢查

- [ ] 我可以用英文寫出 transport layer 嘅 5 basic services
- [ ] 我答得出：sequence numbers 邊個 create？對邊個有用？UDP 有冇？
- [ ] 我可以用打電話 / 寄信解釋 connection-oriented vs connectionless，並寫出英文定義
- [ ] 我可以默畫 slide 12 handshake（SYN / SYN-ACK / ACK、SEQ、ACK、SPORT、DPORT）
- [ ] 我講得出 handshake 建立嘅 3 樣嘢，同埋 window size 由邊個、喺第幾個 message 定
- [ ] 我可以由 window size 推 ACK，亦可以由 SEQ / ACK 反推 window size
- [ ] 我識處理 lost segment：ACK 邊個號碼？window 改做幾多？（window 3 唔見 2；slide 15 唔見 3001）
- [ ] 我可以講出 timer + retransmission queue 嘅流程
- [ ] 我可以填晒 slide 29 三格（1028 / 23、10 / 5、5 / 11、11 / 6、window 1），亦識做 window 2 版本
- [ ] 我可以填 PC → UST / FB 四行 Port / IP / MAC 表，並解釋點解要 port number
- [ ] 我分得清 well-known / registered / dynamic 三個範圍，同埋邊個用邊個
- [ ] 我知 `netstat` 用嚟做乜
- [ ] 我可以默寫 TCP vs UDP 比較表，知道共通係 port numbers + transport layer（Q44）
- [ ] 我記得 Q16–Q25、Q44 嘅答案，同埋點樣剔走干擾項
