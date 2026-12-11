# 📕 Module 6：Subnetting（Short Answer 大分位）

> **Final Study Guide（Module 6）列明考：** Subnetworks、Introduction to Subnetting、Reasons for Subnetting、Subnet Mask、Creating Eight Subnets、Subnetting Based on Host Requirements、Subnetting To Meet Network Requirements、Subnetting Class A and B Networks、Determining Subnet Mask Size、Calculating the Subnetwork With ANDing、Broadcast Addresses
>
> **Final 兩份 paper：** MC + short answer / scenario。Subnetting 題型：寫 **subnet table（S.N# | Network address | Host range | Broadcast address）**；俾你一個 **diagram + 一個 network**，叫你 subnet 佢再 **"assign addresses everywhere"**；計 **minimum / maximum bits to borrow**。呢章係 **short answer 最大分數來源**。
>
> 🎯 官方 Review Q 入面 M6 相關：**Q8、Q9、Q11–Q15、Q35–Q37、Q40–Q43、Q45、Q47**。Subnet 題庫 7 題逐題詳解 → `06_Subnet_Question_Bank_Explained.md`。

> 🗣️ 教授：「we have one or two questions from subnetting」（22 Oct）

---

## 1. 開考第一件事：默寫 Magic Table（❌ 唔准帶入場）

> 🗣️ 教授：「don't bring it and take it out — zero marks」（22 Oct）

> 🗣️ 教授：「before reading one single question, you have to complete the table」（17 Nov）

- 寫完姓名學號、**未睇第一題**就默寫；教授話成份卷你會 refer 佢「at least 10 times」。
- 自己帶寫好嘅 table 入場 = **0 分** → 一定要識由 1, 2, 4, 8… 自己砌。

### 1.1 Slide 10 原版（必默）

| 2^7 | 2^6 | 2^5 | 2^4 | 2^3 | 2^2 | 2^1 | 2^0 | Mask octet |
|---|---|---|---|---|---|---|---|---|
| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | = 128 |
| 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | = 192 |
| 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | = 224 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | = 240 |
| 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | = 248 |
| 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | = 252 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | = 254 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | = 255 |

**First Octet：** Class A **1–126**（0xxx…）｜Class B **128–191**（10xx…）｜Class C **192–223**（110x…）

![Slide 10：Magic table —— mask octet 值 + Class A/B/C 第一個 octet 範圍（開考即刻默寫）](../img/slides/M6_mask_table.jpg)

**30 秒砌法：**
1. 由右至左寫 1, 2, 4, 8, 16, 32, 64, 128（2^0 … 2^7）。
2. Mask 值 = 由左累加：128 → +64 = 192 → +32 = 224 → +16 = 240 → +8 = 248 → +4 = 252 → +2 = 254 → +1 = 255。
3. 寫埋 Class 範圍同 leading bits（0 / 10 / 110）。

### 1.2 加強版（自己加幾行，考試超好用）

| 1s in the octet | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| **Mask octet value** | 128 | 192 | 224 | 240 | 248 | 252 | 254 | 255 |
| **Block size**（= last 1-bit value = 256 − mask） | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| 0s left in that octet | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| Class C：subnets 2^S | 2 | 4 | 8 | 16 | 32 | 64 | 128 ✗ | 256 ✗ |
| Class C：hosts 2^H − 2 | 126 | 62 | 30 | 14 | 6 | 2 | 0 ✗ | – |

**Class 表（M4 + M6）：**

| Class | First octet | Leading bits | Default layout | Default mask | Slash | Original H bits | Max bits to borrow |
|---|---|---|---|---|---|---|---|
| A | 1–126 | 0xxxxxxx | N.H.H.H | 255.0.0.0 | /8 | 24 | 22 |
| B | 128–191 | 10xxxxxx | N.N.H.H | 255.255.0.0 | /16 | 16 | 14 |
| C | 192–223 | 110xxxxx | N.N.N.H | 255.255.255.0 | /24 | 8 | 6 |

（127.x.x.x = loopback；D 224–239 = multicast；E 240–255 = experimental。）

**Powers of 2（slide 23 底行，Class B / A 好用）：** 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16,384, 32,768（2^1 … 2^15）。

⚠️ 陷阱：**4 個 0 = 240、3 個 0 = 248** —— Review Q13 教授自己都差啲講錯。**Subnet 題數 1s，host 題數 0s**，寫完再對一次 table。

---

## 2. Subnetworks：N + S + H = 32

**Definition（slide 2 / 6）：**
- **Subnetting is the process of segmenting a network into multiple smaller network spaces called subnetworks or subnets.**
- **To create a subnet address, a network administrator borrows bits from the original host portion and designates them as the subnet field.**

**教授框架：**
- IPv4 = 32 bits。未 subnet：**N + H = 32**；subnet 之後：**N + S + H = 32**。
- **N 永遠唔郁**；只係將原本嘅 **H** 切開做 **S（subnet bits）+ H（remaining host bits）**。
- 類比：logical address **HK.UST.ISOM** → subnetting = 加多一層 hierarchy（network → subnet → host）。
- **Subnet Addresses（slide 7）：** Internet 只認識你成個 major network；**subnet field 變成機構內部 routers 用嘅 additional routing bits**，內部 routers 先分得出唔同 location / subnet。

![Slide 3：Network | Subnet | Host —— subnet field 由原本 host octet 借出嚟](../img/slides/M6_net_subnet_host.jpg)

### 2.1 Borrow 一定由左邊開始
- **Host bits must be reassigned (or "borrowed") as network bits. The starting point is always the leftmost host bit.**（slide 4）
- Class C 借 3 → 第 4 個 octet 最左 3 bits（128, 64, 32）。
- Class B 借 10 → 第 3 個 octet 全部 8 bits + 第 4 個 octet 最左 2 bits（教授寫 **"8 + 2"**）。
- Class A 借 12 → 第 2 個 octet 8 bits + 第 3 個 octet 最左 4 bits（**"8 + 4"**）。

| Slide 例子 | Class | Borrow | Subnets | Mask | Hosts / subnet |
|---|---|---|---|---|---|
| 192.168.10.0 | C | 3 | 2^3 = 8 | 255.255.255.224（/27） | 2^5 − 2 = 30 |
| 147.10.0.0 | B | 5 | 2^5 = 32 | 255.255.248.0（/21） | 2^11 − 2 = 2046 |
| 28.0.0.0 | A | 12 | 2^12 = 4096 | 255.255.240.0（/20） | 2^12 − 2 = 4094 |

（Slide 只寫 subnets 數；mask 同 hosts 兩欄係計出嚟。）

![Slide 4：Class C 192.168.10.0 借 3 bits → 2^3 = 8 subnets](../img/slides/M6_borrow_c.jpg)

![Slide 5：Class B 借 5 bits → 32 subnets；Class A 借 12 bits → 4096 subnets](../img/slides/M6_borrow_b_a.jpg)

---

## 3. Reasons for Subnetting（🎯 Q8）

**Slide 6（英文答案句）：** **Large networks must be segmented into smaller subnetworks, creating smaller groups of devices and services to:**
- **Control traffic by containing broadcast traffic within each subnetwork**（→ smaller broadcast domains）
- **Reduce overall network traffic and improve network performance**

加埋教授講嘅兩點：
- **Security：** subnet 之間嘅 traffic 一定要經 **router** → router 可以用 **ACL（Access Control List）** allow / deny。
- **Organisation：** 每個 department / location 一個 subnet（slide 21：**"Subnet needed for each department"**）。

**教授 17 Nov 「exam server」例子：**
- 上圖：PC1–PC4、exam server、email server 全部喺 router **同一個 interface** → **1 個 broadcast domain**，個個都直達 exam server。
- 下圖：subnet 192.168.10.0，subnet 0、1、2、3 放喺**唔同 router interfaces** → 幾個細 broadcast domains；要去 exam server 一定經 router 嘅 ACL。
- 結論：**Subnetting breaks up the broadcast domain and enables more secure communication.**

> 🗣️ 教授：「smaller broadcast[s] are contained within the subnet」（24 Nov）

**Communication Between Subnets（slide 6）：**
- **A router is necessary for devices on different networks and subnets to communicate.**
- **Each router interface must have an IPv4 host address that belongs to the network or subnet that the router interface is connected.**
- **Devices on a network and subnet use the router interface attached to their LAN as their default gateway.**

> 🎯 **Review Q8**：How does subnetting provide some level of security? → **C：The broadcasts are contained within a subnet.**
>
> 🎯 **Review Q5**：Which device adds security by not forwarding broadcasts? → **B：Router**

---

## 4. Subnet Mask（🎯 Q9）

### 4.1 Purpose
- **A subnet mask determines which part of an IP address is the network field and which part is the host field.**（slide 8）
- 一部 host 要喺 network 運作要 **4 樣嘢：IP address、subnet mask、default gateway、DNS server**。

> 🎯 **Review Q9 → C：A subnet mask is used to determine in which subnet an IP address belongs.**
> - ✗ A「有 default gateway 就唔使 mask」—— 一樣要。
> - ✗ B「只有 borrow bits 先要 mask」—— 冇 borrow 都有 **default subnet mask**。
> - ✗ D「分 48-bit address 做 OUI / serial」—— 48-bit 係 **MAC address**，同 mask 無關。

> 🗣️ 教授：「we always write IP address together with subnet [mask]. This is a pair.」（29 Oct）

### 4.2 點寫 mask：N → 1，S → 1，H → 0
Slide 8 四步：
1. **Express the subnetwork IP address in binary form.**
2. **Replace the network and subnet portion of the address with all 1s.**
3. **Replace the host portion of the address with all 0s.**
4. **Convert the binary expression back to dotted-decimal notation.**

教授做法：① 睇第一個 octet 認 **class**（IP 其餘數字唔影響 mask）→ ② 寫 layout → ③ 由 H 最左邊借 → ④ N + S 寫 1、H 寫 0 → ⑤ 用 magic table 轉 decimal。

| 22 Oct 堂上練習 | Class | Layout | Borrow | Mask | Slash |
|---|---|---|---|---|---|
| 192.168.10.5 | C | N.N.N.H | 3 | 255.255.255.224 | /27 |
| 192.15.22.36 | C | N.N.N.H | 4 | 255.255.255.240 | /28 |
| 130.12.108.5 | B | N.N.H.H | 6 | 255.255.252.0 | /22 |
| 130.12.5.130 | B | N.N.H.H | 10（8 + 2） | 255.255.255.192 | /26 |

Slide 9：Class B，16 N + 4 S + 12 H → `11111111.11111111.11110000.00000000` = **255.255.240.0（/20）**。

![Slide 9：Class B 借 4 bits → 255.255.240.0](../img/slides/M6_mask_classb.jpg)

### 4.3 淨係俾 mask：借咗幾多 bits？（一定要知 class）
- Mask 數 **0s = H**；數 **1s = N + S** → **S = (N + S) − N**，N 由 class 嚟（睇 IP 第一個 octet）。
- 例：255.255.255.240 = 28 個 1、4 個 0：

| 如果 IP 係 | N | S = 28 − N |
|---|---|---|
| Class C | 24 | **4** |
| Class B | 16 | **12** |
| Class A | 8 | **20** |

![教授手寫：Class layout、N + S + H = 32、4 條 mask 練習；右欄係 255.255.255.248 版本（C = 5、B = 13、A = 21）](../img/slides/M6s_mask_from_bits.jpg)

---

## 5. Slash Notation（/n）

- **The "slash format" is a shorter way of representing the subnet mask**：**/n = mask 入面 1s 嘅數目 = N + S**。
- /27 = 8 + 8 + 8 + 3 → 255.255.255.224；/25 → 255.255.255.128（slide 11）。
- **Borrowed bits = n − default length（A 8 / B 16 / C 24）**：
  - 🎯 Q40：192.168.35.0 **/28** → Class C → 28 − 24 = **4 bits**。
  - 🎯 Q43：172.16.x.x + 255.255.255.248（/29）→ Class B → 29 − 16 = **13 bits**（8 + 5）。

> 🗣️ 教授：「Or I would give you straight away how many bits.」（26 Nov）

| Slash | Mask | Slash | Mask |
|---|---|---|---|
| /17 | 255.255.128.0 | /24 | 255.255.255.0 |
| /18 | 255.255.192.0 | /25 | 255.255.255.128 |
| /19 | 255.255.224.0 | /26 | 255.255.255.192 |
| /20 | 255.255.240.0 | /27 | 255.255.255.224 |
| /21 | 255.255.248.0 | /28 | 255.255.255.240 |
| /22 | 255.255.252.0 | /29 | 255.255.255.248 |
| /23 | 255.255.254.0 | /30 | 255.255.255.252 |

[[trainer:subnet?type=borrow|🧪 練習：Borrow n bits → mask / slash / subnets / hosts]]

---

## 6. 兩條 Formula：Subnets = 2^S（冇 −2）、Hosts = 2^H − 2

### 6.1 Formulas
- **Number of subnets = 2^n（n = number of bits borrowed）**
- **Number of usable hosts per subnet = 2^n − 2（n = number of host bits remaining）**
  - **−2 = the subnetwork ID（network address，H all 0s）and the broadcast address（H all 1s）cannot be used on each subnet.**
- Slide 15 例：192.168.1.0 借 1 bit → 2^1 = 2 subnets；剩 7 host bits → 2^7 = 128 addresses → **126 valid hosts per subnet**。

> 🗣️ 教授：「subnets, we don't do minus two」（29 Oct）

⚠️ 陷阱：有啲舊書用 2^n − 2 計 subnets —— **呢科唔減**（subnet 0 同 all-ones subnet 都用）。但 **hosts 一定要 −2**（教授：「H, don't forget minus」）。

> 🎯 **Review Q40**：192.168.35.0 /28 → **C：16 networks / 14 hosts**（「14 networks / 32 hosts」係錯嘅 −2 計法）。

![Slide 15：Subnetting Formulas —— Subnets = 2^n（bits borrowed）；Hosts = 2^n − 2（host bits remaining）](../img/slides/M6_formulas.jpg)

### 6.2 Trade-off（Class C）
**More S bits → more subnets，但 H 少咗 → fewer hosts。**

| Borrow S | Mask | Subnets 2^S | H left | Hosts 2^H − 2 |
|---|---|---|---|---|
| 1 | 255.255.255.128（/25） | 2 | 7 | 126 |
| 2 | 255.255.255.192（/26） | 4 | 6 | 62 |
| 3 | 255.255.255.224（/27） | 8 | 5 | 30 |
| 4 | 255.255.255.240（/28） | 16 | 4 | 14 |
| 5 | 255.255.255.248（/29） | 32 | 3 | 6 |
| 6 | 255.255.255.252（/30） | 64 | 2 | 2 |
| 7 ✗ | 255.255.255.254（/31） | 128 | 1 | 0 → 唔得 |

> 🎯 **Review Q14**：192.168.4.0 + 255.255.255.224 → 224 = `111 00000` → 5 個 0 → 2^5 − 2 = **C：30**
>
> 🎯 **Review Q35**：Class C default mask → H = 8 → 2^8 − 2 = **A：254**
>
> 🎯 **Review Q36**：要 254 usable hosts（192.168.32.0）→ H = 8 → **B：255.255.255.0**

### 6.3 最多借幾多？Max：C 6｜B 14｜A 22
- 一定要留 **≥ 2 個 H bits**：
  - 剩 1 個 H bit：得 0（= network）同 1（= broadcast）→ **冇 host range**。
  - 剩 2 個 H bits：00 = network、**01、10 = usable**、11 = broadcast → 2^2 − 2 = 2。
- **Class C：8 − 2 = 6｜Class B：16 − 2 = 14｜Class A：24 − 2 = 22**
- Slide 24：**The available bits for assignment to the subnet field in a Class A address is 22 bits while a Class B address has 14 bits.**

---

## 7. Creating 2、4、8 Subnets（slides 13–19）

### 7.1 借 1 bit → 2 subnets
- 192.168.1.0/24 借 1 bit → mask **255.255.255.128（/25）**，兩個 subnets 用同一個 mask：
  - **Subnet 0：192.168.1.0/25**（network .0、first host .1、last host .126、broadcast .127）
  - **Subnet 1：192.168.1.128/25**（network .128、first .129、last .254、broadcast .255）
- Slide 14：R1 G0/0 接 192.168.1.0/25、G0/1 接 192.168.1.128/25 → 兩個 LAN 各用一個 subnet。

![Slide 13：Borrowing 1 bit → 2 subnets（/25，mask .128）](../img/slides/M6_borrow1.jpg)

![Slide 14：Subnets in Use —— 用 bits 睇 network / first host / last host / broadcast](../img/slides/M6_subnets_in_use.jpg)

### 7.2 借 2 bits → 4 subnets
- Mask **255.255.255.192（/26）**，block size 64：Net 0 = .0/26、Net 1 = .64/26、Net 2 = .128/26、Net 3 = .192/26。

⚠️ 陷阱：Slide 16 有 typo「192.168.192/26」→ 應該係 **192.168.1.192/26**。

![Slide 16：Creating 4 Subnets（借 2 bits，/26）](../img/slides/M6_four_subnets.jpg)

### 7.3 ⭐ 借 3 bits → 8 subnets（Creating Eight Subnets，必識全表）
192.168.1.0，Class C，layout `X.SSS hhhhh`（X = 192.168.1）；mask **255.255.255.224（/27）**；2^3 = **8 subnets**；2^5 − 2 = **30 hosts**；block size **32**。

| S.N# | SSS | Network address | Host range | Broadcast address |
|---|---|---|---|---|
| 0 | 000 | 192.168.1.0 | 192.168.1.1 – 192.168.1.30 | 192.168.1.31 |
| 1 | 001 | 192.168.1.32 | 192.168.1.33 – 192.168.1.62 | 192.168.1.63 |
| 2 | 010 | 192.168.1.64 | 192.168.1.65 – 192.168.1.94 | 192.168.1.95 |
| 3 | 011 | 192.168.1.96 | 192.168.1.97 – 192.168.1.126 | 192.168.1.127 |
| 4 | 100 | 192.168.1.128 | 192.168.1.129 – 192.168.1.158 | 192.168.1.159 |
| 5 | 101 | 192.168.1.160 | 192.168.1.161 – 192.168.1.190 | 192.168.1.191 |
| 6 | 110 | 192.168.1.192 | 192.168.1.193 – 192.168.1.222 | 192.168.1.223 |
| 7 | 111 | 192.168.1.224 | 192.168.1.225 – 192.168.1.254 | 192.168.1.255 |

![Slide 17：Net 0–3 嘅 Network / First / Last / Broadcast（bit pattern）](../img/slides/M6_eight_subnets_a.jpg)

![Slide 18：Net 4–7](../img/slides/M6_eight_subnets_b.jpg)

**Slide 19 Subnet Allocation：**
- R1 G0/0 → **192.168.1.0/27**（R1 = .1，PC1 = .2）
- R1 G0/1 → **192.168.1.32/27**（R1 = .33，PC2 = .34）
- R1 S0/0/0 ↔ R2 S0/0/0（serial link）→ **192.168.1.64/27**（.65 / .66）
- R2 G0/0 → **192.168.1.96/27**（R2 = .97，PC3）
- R2 G0/1 → **192.168.1.128/27**（R2 = .129，PC4 = .130）
- 5 個 broadcast domains 用 subnet 0–4；subnet 5–7 留俾 growth。

⚠️ 陷阱：Slide 19 PC3 寫「192.168.98.2/27」係 typo → 應該係 **192.168.1.98/27**（要同 R2 G0/0 .97 同一個 N part）。

![Slide 19：Subnet Allocation —— 每個 LAN 同 serial link 各用一個 /27 subnet](../img/slides/M6_subnet_allocation.jpg)

---

## 8. ⭐ Subnet Table 方法（教授格式 + Block size 捷徑）

> 🗣️ 教授：「you've got to create about six, seven tables like this」（22 Oct）

### 8.1 Bit-pattern 方法（教授指定格式，亦係 double-check 工具）
1. **認 class、寫 layout**：192.168.10.0 → Class C → N.N.N.H。
2. **唔郁嘅 N 部分寫做 X，並寫明 X 係乜**（X = 192.168.10）。
3. **寫 bits**：`X.SSS hhhhh`，上面標 128 64 32 16 8 4 2 1。
4. **S.N# 由 0 寫到 2^S − 1**（借 3 → 0 至 7）。
5. **每個 S pattern 寫兩次**：**H → all 0s = network address**；**H → all 1s = broadcast address**。
6. **轉做 decimal 寫答案**（教授：「Write in decimal… Not binary」）。
7. **Host range = network + 1 至 broadcast − 1**（"one more, one less"）。

> 🗣️ 教授：「You have to specifically write which one is X」（12 Nov）

（唔寫清楚 X，教授話改卷可能 miss 咗你個答案 → 扣分。）

![教授手寫：192.168.10.0 借 3 bits 完整 table（X.SSS hhhhh；H → 0s = network、H → 1s = broadcast；2^5 − 2 = 30）](../img/slides/M6s_table_borrow3.jpg)

### 8.2 Block size 捷徑（"keep adding"）
1. 計 **subnet 0**（X.0）同 **subnet 1**（最後一個 S bit = 1）。
2. **Block size = subnet 1 嘅值 = 最後一個 borrowed bit 嘅 value = 256 − mask octet**（借 3 → 32；借 4 → 16；借 2 → 64）。
3. Network **keep adding block size**：0, 32, 64, 96, 128, 160, 192, 224。
4. **Broadcast = 下一個 network − 1**；最後一個 broadcast = all 1s（.255）。
5. Host range：one more, one less。

**Interesting octet** = mask 入面**唔係 255 又唔係 0** 嗰個 octet（最後一個 S bit 所在）。Network 只喺呢個 octet 跳 block size；佢右邊嘅 octets：network 全 0、broadcast 全 255。

| Mask | Interesting octet | Block size | Networks |
|---|---|---|---|
| 255.255.255.224 | 4th | 32 | X.0, X.32, X.64 … X.224 |
| 255.255.255.240 | 4th | 16 | X.0, X.16, X.32 … X.240 |
| 255.255.255.192 | 4th | 64 | X.0, X.64, X.128, X.192 |
| 255.255.252.0 | 3rd | 4 | X.0.0, X.4.0, X.8.0 … X.252.0 |
| 255.255.254.0 | 3rd | 2 | X.0.0, X.2.0, X.4.0 … X.254.0 |
| 255.255.255.0（Class B 借 8） | 3rd（S bits 啱啱填滿） | 1 | X.0.0, X.1.0, X.2.0 … X.255.0 |

⚠️ 陷阱：教授做 Q5–Q7 時講「Don't go for shortcut, not yet」—— 捷徑要識，但**跨 octet 或者唔肯定，一定返 bit level 再 check**。

> 🗣️ 教授：「always go to the bit patterns」（10 Nov）

### 8.3 Class C 借 4 bits（192.15.22.0）快速版
Mask **255.255.255.240（/28）**；16 subnets × 14 hosts；block size 16 → X.0（.1–.14，bcast .15）、X.16（.17–.30，.31）、X.32（.33–.46，.47）、X.48（.49–.62，.63）……（完整 16 行 → 題庫 Q5）

![教授手寫：192.15.22.0 借 4 bits（X.SSSS hhhh，block size 16）](../img/slides/M6s_table_borrow4.jpg)

[[trainer:subnet?type=table|🧪 練習：寫 Subnet Table（S.N# / Network / Host range / Broadcast）]]

---

## 9. Class B Subnet Table：Rows 點樣跨 octet

### 9.1 Class B 借 6 bits（130.12.0.0）
- Layout `X . SSSSSS hh . hhhhhhhh`（X = 130.12）；mask **255.255.252.0（/22）**。
- 2^6 = **64 subnets**；H = 2 + 8 = 10 → 2^10 − 2 = **1022 hosts**；block size **4（3rd octet）**。

| S.N# | Network address | Host range | Broadcast address |
|---|---|---|---|
| 0 | 130.12.0.0 | 130.12.0.1 – 130.12.3.254 | 130.12.3.255 |
| 1 | 130.12.4.0 | 130.12.4.1 – 130.12.7.254 | 130.12.7.255 |
| 2 | 130.12.8.0 | 130.12.8.1 – 130.12.11.254 | 130.12.11.255 |
| … | … | … | … |
| 63 | 130.12.252.0 | 130.12.252.1 – 130.12.255.254 | 130.12.255.255 |

- **Broadcast 用 bit level 計：** subnet 0 = `000000 11 . 11111111` → 3rd octet = 2 + 1 = **3**、4th = **255** → **130.12.3.255**（唔係 .4.255、唔係 .3.0）。
- 一個 subnet 包住 3rd octet 4 個值（0、1、2、3）。

⚠️ 陷阱：130.12.1.255、130.12.2.0 喺 /22 subnet 0 入面係 **valid hosts**（H bits 唔係全 0 / 全 1）—— 唔好一見 .255 / .0 就當 broadcast / network。

![教授手寫：130.12.0.0 借 6 bits —— broadcast 用 H → 1s 計出 X.3.255、X.7.255 …](../img/slides/M6s_table_borrow6.jpg)

### 9.2 Class B 借 10 bits（130.12.0.0）
- 10 = **8 + 2**：3rd octet 全部 S + 4th octet 頭 2 bits S → `X . SSSSSSSS . SS hhhhhh`。
- Mask **255.255.255.192（/26）**；2^10 = **1024 subnets**；H = 6 → **62 hosts**；block size **64（4th octet）**。

| S.N# | Network address | Host range | Broadcast address |
|---|---|---|---|
| 0 | 130.12.0.0 | 130.12.0.1 – 130.12.0.62 | 130.12.0.63 |
| 1 | 130.12.0.64 | 130.12.0.65 – 130.12.0.126 | 130.12.0.127 |
| 2 | 130.12.0.128 | 130.12.0.129 – 130.12.0.190 | 130.12.0.191 |
| 3 | 130.12.0.192 | 130.12.0.193 – 130.12.0.254 | 130.12.0.255 |
| 4 | 130.12.1.0 | 130.12.1.1 – 130.12.1.62 | 130.12.1.63 |
| … | … | … | … |
| 1023 | 130.12.255.192 | 130.12.255.193 – 130.12.255.254 | 130.12.255.255 |

⚠️ 陷阱：**192 + 64 = 256 唔存在**！一個 octet 最大 255。S bits `00000000.11` 下一個係 `00000001.00` → **130.12.1.0**（4th octet 返 0、3rd octet +1）。

> 🗣️ 教授：「Is it possible 256? I see some students did this.」（12 Nov）

![教授手寫：130.12.0.0 借 10 bits（8 + 2）—— .0 / .64 / .128 / .192 之後跳去 X.1.0](../img/slides/M6s_table_borrow10.jpg)

---

## 10. Subnetting Based on Host Requirements（🎯 Q12、Q13、Q14、Q41）

**Slide 20：Two considerations when planning subnets: number of subnets required; number of host addresses required.**

### 10.1 要幾多個 IP？（⚠️ 頭號常見錯誤）
- **一個 LAN 要嘅 IP = PCs + 1（router interface = default gateway）**。
- **Router-to-router（point-to-point）link = 2 個 IP**。
- 題目直接寫「N hosts」→ 照用（Q12、Q3 教授冇再 +1，+1 都唔影響答案）；**diagram 上數 PCs → 一定 +1**。

> 🗣️ 教授：「10 PCs require 10 IP addresses and one more to the router」（29 Oct）

### 10.2 Min H = 最細嘅 H 令 2^H − 2 ≥ IPs needed

| IPs needed | 試 | Min H | Mask（Class C） |
|---|---|---|---|
| 2（point-to-point） | 2^2 − 2 = 2 ✓ | 2 | 255.255.255.252（/30） |
| 3（2 PCs + router） | 2^2 − 2 = 2 ✗；2^3 − 2 = 6 ✓ | 3 | 255.255.255.248（/29） |
| 11（10 PCs + router） | 2^3 − 2 = 6 ✗；2^4 − 2 = 14 ✓ | 4 | 255.255.255.240（/28） |
| 17（16 PCs + router） | 14 ✗；2^5 − 2 = 30 ✓ | 5 | 255.255.255.224（/27） |
| 31 | 2^5 − 2 = 30 ✗；2^6 − 2 = 62 ✓ | **6** | 255.255.255.192（/26） |

⚠️ 陷阱：31 個 IP **唔係 5 bits**（32 − 2 = 30 < 31）。

### 10.3 Mask = 右邊 H 個 0

> 🎯 **Review Q12**：max 27 hosts、fewest unused → 2^4 − 2 = 14 ✗、2^5 − 2 = 30 ✓ → H = 5 → 5 個 0 → **C：255.255.255.224**（浪費 3；.192 會浪費 35；.240 唔夠）
>
> 🎯 **Review Q13**：14 usable hosts → 2^4 − 2 = 14 → H = 4 → 4 個 0 → **C：255.255.255.240**
>
> 🎯 **Review Q14**：.224 → 5 個 0 → **C：30**
>
> 🎯 **Review Q41**：兩個 router 之間 point-to-point link → 2 個 IP → H = 2 → 2 個 0 → **E：255.255.255.252**（冇浪費）

---

## 11. Subnetting To Meet Network Requirements（🎯 Q11）

**Slide 21：Calculate the number of subnets: 2^n（where n is the number of bits borrowed）；subnet needed for each department.**

### 11.1 數 broadcast domains = 要幾多個 subnets
- **每個 broadcast domain 要一個 subnet**：
  - 每個 router interface 接住嘅 LAN（switch / hub + PCs）= 1 個
  - 每條 **router-to-router link** = 1 個（⚠️ 好多人漏數）
- **同一個 broadcast domain 入面所有 device N part 一樣；唔同 broadcast domain = 唔同 N part（唔同 subnet）。**
- **Min S = 最細嘅 S 令 2^S ≥ broadcast domains**（教授用手指數：2, 4, 8, 16, 32, 64, 128）。

| Subnets needed | 2^S | Min S |
|---|---|---|
| 7 | 8 | 3 |
| 8 | 8 | 3 |
| 20 | 32 | 5 |
| 60 | 64 | 6 |
| 79 | 128 | 7 |
| 100 | 128 | 7 |

> 🎯 **Review Q11**：Class B，as many as 100 subnets → 2^7 = 128 ≥ 100 → 借 7 → 3rd octet 7 個 1 = 254 → **C：255.255.254.0**（H = 9 → 510 hosts）

⚠️ 陷阱：Q11 嘅 255.255.255.0 / .128 / .192 都有 ≥ 100 個 subnets，但教授做法係揀 **2^S ≥ 100 嘅最細 S（= 7）**。

### 11.2 Slide 22：Balance（"extremely important"）
- **Balance the required number of subnets and hosts for the largest subnet.**
- **Design the addressing scheme to accommodate the maximum number of hosts for each subnet.**
- **Allow for growth in each subnet.**
- 呢科**所有 subnets 用同一個 mask** → 每個 subnet 一樣大 → **用最大嗰個 subnet 計 H**（細嘅自動 OK）。Slide 圖最大係 Engineering 40 hosts → 2^6 − 2 = 62 → H ≥ 6。

> 🗣️ 教授：「This point is extremely important.」（12 Nov）

![Slide 22：Subnetting To Meet Network Requirements —— balance subnets 同最大 subnet 嘅 hosts](../img/slides/M6_requirements.jpg)

---

## 12. ⭐⭐ Minimum vs Maximum Bits to Borrow（step by step）

> 🗣️ 教授：「One of the biggest challenge… in the final exam is how many to borrow」（22 Oct）

**Recipe（29 Oct / 10 Nov / 12 Nov）：**
1. 默寫 magic table。
2. 認 class → 原本 H bits（**C 8｜B 16｜A 24**）。
3. **Subnets needed** = 數 broadcast domains（LANs + router-to-router links）；或者題目列嘅 subnets **加埋**（Q3：40 + 24 + 15 = 79）。
4. **Min S** = 最細嘅 S 令 **2^S ≥ subnets needed**。
5. **最大 subnet 要幾多 IP**（PCs + 1；link = 2；題目俾 hosts 就照用）。
6. **Min H** = 最細嘅 H 令 **2^H − 2 ≥ IPs needed**。
7. **Max S = 原本 H bits − Min H**（亦唔可以超過 C 6 / B 14 / A 22）。
8. **Min S ≤ S ≤ Max S 全部 valid** → 睇 keyword：
   - **"maximize the number of hosts per subnet" → 揀 Min S**
   - **"maximize the number of subnets" → 揀 Max S**
9. **Min S > Max S** → 呢個 network 做唔到 → 要 creative（將大 LAN 拆去兩個 router interfaces，見題庫 Q1 challenge）或者用更大嘅 class。
10. 揀定 S → 寫 table → 每個 broadcast domain 分一個 subnet。

> 🗣️ 教授：「maximize the host… that means we should minimize the S」（12 Nov）

**教授 29 Oct 例子（A–B–C–D diagram，192.168.10.0，8 個 broadcast domains → Min S = 3）：**

| 情境 | 最大 LAN 要幾多 IP | Min H | Max S | Valid S |
|---|---|---|---|---|
| 每個 LAN 2 PCs | 2 + 1 = 3 | 3（6 ≥ 3） | 8 − 3 = 5 | 3、4、5 |
| Router A LAN 有 10 PCs | 10 + 1 = 11 | 4（14 ≥ 11） | 4 | 3、4 |
| 16 PCs | 16 + 1 = 17 | 5（30 ≥ 17） | 3 | **淨係 3** |
| 32 PCs（推論） | 33 | 6（62 ≥ 33） | 2 | ✗ Max 2 < Min 3 → 做唔到 |

（未加 host 要求之前，教授先講 "minimum three, maximum six" —— 因為 Class C 最多借 6。）

**Slide 23 Four Practice Problems**（教授話呢張 slide「very, very important」）：

| Problem | Required subnets | Required hosts | Min subnet bits | Min host bits |
|---|---|---|---|---|
| 1 | 200 | 200 | 8（2^8 = 256） | 8（254） |
| 2 | 5 | 15 | 3（8） | 5（30；4 bits 得 14 ✗） |
| 3 | 12 | 3000 | 4（16） | 12（4094；11 bits 得 2046 ✗） |
| 4 | 100 | 100 | 7（128） | 7（126） |

- **Subnets → 計 S（mask 數 1s）；hosts → 計 H（mask 數 0s）。**

![Slide 23：Four Practice Problems + 2^0 … 2^15 對照](../img/slides/M6_practice_bits.jpg)

[[trainer:subnet?type=minmax|🧪 練習：Minimum / Maximum bits to borrow]]

---

## 13. Subnetting Class A and B Networks（🎯 Q45）

- Class B 原本 16 H bits → 最多借 **14**；Class A 24 H bits → 最多借 **22**。
- Slide 24 例：Class B 147.10.0.0 借 **12 bits**（3rd octet 8 + 4th octet 4）→ /28；Class A 28.0.0.0 借 **20 bits**（8 + 8 + 4）→ /28。兩個 mask 都係 255.255.255.240。

**Class B 常見 mask：**

| Borrow | Mask | Slash | Subnets | Hosts |
|---|---|---|---|---|
| 2 | 255.255.192.0 | /18 | 4 | 16,382 |
| 4 | 255.255.240.0 | /20 | 16 | 4094 |
| 6 | 255.255.252.0 | /22 | 64 | 1022 |
| 7 | 255.255.254.0 | /23 | 128 | 510 |
| 8 | 255.255.255.0 | /24 | 256 | 254 |
| 10 | 255.255.255.192 | /26 | 1024 | 62 |
| 12 | 255.255.255.240 | /28 | 4096 | 14 |
| 14 | 255.255.255.252 | /30 | 16,384 | 2 |

**Class A 一樣做法：** 28.0.0.0 借 12 → 255.255.240.0（/20）；interesting octet = 3rd、block size 16 → 28.0.0.0、28.0.16.0 … 28.0.240.0、28.1.0.0 …；subnet 0 broadcast = 28.0.15.255；hosts 2^12 − 2 = 4094。

> 🎯 **Review Q45**：Which masks could be used when subnetting a Class B address? → **A：255.255.255.240、B：255.255.192.0**
> - 規則：subnet mask 一定要**長過 default mask（/16）**（network part extended、H 減少），最多去到 /30。
> - ✗ 255.255.0.0 = default（冇 subnet）；✗ 255.192.0.0、240.0.0.0、255.0.0.0 都短過 default。

> 🗣️ 教授：「If you are subnetting, it should be more than the default subnet mask」（26 Nov）

![Slide 24：Class B 有 14 bits、Class A 有 22 bits 可以借](../img/slides/M6_class_ab.jpg)

⚠️ 陷阱：Slide 24 Class B 第一行 binary「11001011」係 typo，147 應該係 **10010011**（第二行先啱）。

---

## 14. Determining Subnet Mask Size：Host 屬於邊個 subnet？（slide 25）

例：**Class C 197.15.22.131，mask 255.255.255.224（3 bits borrowed）**
- 只需要將**最後一個 octet** 轉 binary：131 = `100 00011`（SSS hhhhh）。
- **H → 0s**：`100 00000` = 128 → **network = 197.15.22.128**（subnet #4）。
- **H → 1s**：`100 11111` = 159 → broadcast 197.15.22.159；host range .129 – .158。
- **The address 197.15.22.131 would be on the subnet 197.15.22.128.**

**三個方法（教授）：**
1. **Table lookup**：睇邊行 host range 包住佢（192.168.10.195 /27 → .193 – .222 → subnet 6，network .192，broadcast .223）。
2. **Binary + H → 0**：唔使寫成個 table。
3. **ANDing**（下一節）。
- 快速 check：block size 32，131 ÷ 32 = 4 餘 3 → 4 × 32 = **128** ✓。

![Slide 25：197.15.22.131 /27 → Network Field | SN 100 | Host 00011 → subnet 197.15.22.128](../img/slides/M6_which_subnet.jpg)

---

## 15. Calculating the Subnetwork With ANDing（🎯 Q15、Q43）

- **ANDing is a binary process by which the router calculates the subnetwork ID for an incoming packet.**
- **1 AND 1 = 1；1 AND 0 = 0；0 AND 0 = 0**（兩個都係 1 先得 1）。
- **The router then uses that information to forward the packet across the correct interface.**
- Host 都用：**送 ARP 之前**比較自己同 destination 嘅 N part → 一樣 → 直接 ARP destination；唔同 → 送去 **default gateway**（🎯 Q10：同一個 network 就唔使 default gateway）。

**Slide 26：**

| | Dotted decimal | Last octet（SSS hhhhh） |
|---|---|---|
| Packet address | 192.168.10.65 | 010 00001 |
| Subnet mask | 255.255.255.224 | 111 00000 |
| AND → Subnetwork | **192.168.10.64** | 010 00000 |

![Slide 26：ANDing —— 192.168.10.65 AND 255.255.255.224 = 192.168.10.64](../img/slides/M6_anding.jpg)

**Slide 27：** 172.16.2.120 AND 255.255.255.0（/24）→ **172.16.2.0**；host range 172.16.2.1 – 172.16.2.254；broadcast 172.16.2.255（Class B 借 8 bits："Eight bits of subnetting"）。

![Slide 27：Class B 172.16.2.120 /24 —— Network | Subnet | Host 逐段 AND](../img/slides/M6_anding_example.jpg)

> 🎯 **Review Q15**：172.32.65.13 + **default mask** → 172 = Class B → 255.255.0.0（N.N.H.H）→ H 全 0 → **C：172.32.0.0**
>
> 🎯 **Review Q43**：172.16.192.166，mask 255.255.255.248 → Class B，借 8 + 5 = 13 bits；166 = `10100 110`、248 = `11111 000` → AND = `10100 000` = 160 → **D：172.16.192.160**（broadcast .167；usable .161 – .166；block size 8）

（Subnet 題庫 Q4：192.5.12.135 /27 → 192.5.12.128，詳解見 06 file。）

---

## 16. Broadcast Addresses

### 16.1 每個 subnet 兩個 reserved address
- **Network address = H bits all 0s；Broadcast address = H bits all 1s** → **唔可以 assign 俾任何 PC / router interface**。
- Subnet 嘅 network **唔一定以 0 結尾**（.32、.64），broadcast **唔一定以 255 結尾**（.31、.63）。

> 🗣️ 教授：「Don't assign it to any interface.」（17 Nov）

### 16.2 三種 broadcast（slide 28；sender 喺 172.16.1.0）

| Address | Type | Router forward？ |
|---|---|---|
| **255.255.255.255** | **Local（flooded）network broadcast** | ✗ **Not propagated by Layer 3 internetworking devices**（router block 住） |
| **172.16.3.255** | **Directed broadcast**（172.16.3.0 subnet 所有 hosts，H 全 1） | **Forwarded by a Layer 3 device if configured** |
| **172.16.255.255** | **All-subnets broadcast**（172.16.0.0 所有 subnets） | 要 router 設定先會過 |

- **In Cisco IOS Release 12.0 and later, routers by default do not forward all-subnets or directed broadcasts.**（slide 29）

> 🗣️ 教授：「router will not forward 255.255.255.255, so remember that」（17 Nov）

> 🎯 **Review Q37**：192.168.32.0 + default mask → H（8 bits）全 1 → **E：192.168.32.255**

![Slide 28：Directed（172.16.3.255）vs Local（255.255.255.255，router ✗）vs All-subnets（172.16.255.255）](../img/slides/M6_broadcast_types.jpg)

---

## 17. Valid Host Configuration（🎯 Q42、Q47，簡要）

> 🗣️ 教授：「I might ask you which IP addresses are the valid [ones]」（26 Nov）

**Check 次序：① Default gateway → ② Subnet mask → ③ IP address**
1. **Default gateway** = host 自己 LAN 上 router interface 嘅 IP（最易 check，好多時一步就搞掂）。
2. **Subnet mask**：/n 用 magic table 轉（/28 → 借 4 → 240）。
3. **IP address**：同 gateway **N part 一樣**（interesting octet 轉 binary、H → 0 比較），而且**唔係 network / broadcast**。

> 🎯 **Review Q42**：Router1 LAN = 192.168.100.17/28 → gateway 一定係 .17 → 淨係 **B**（IP .20、mask 255.255.255.240、GW .17）。Check：/28 → .240 ✓；20 = `0001 0100` → H → 0 = `0001 0000` = 16 = .17 嘅 N part ✓（.31 = `0001 1111` = broadcast ✗）
>
> 🎯 **Review Q47**：Host A 172.16.1.2 /24，gateway 寫咗 172.16.3.1 → 應該係 R1 嘅 172.16.1.1 → **C：default gateway incorrect**（A ping 到 B = 同一 network 唔使 gateway；ping 唔到 R3 = 要 gateway）

[[trainer:subnet?type=validHost|🧪 練習：Valid host configuration（Gateway → Mask → IP）]]

---

## 18. ⭐ Exam-style 完整例題

### 例 1（Class C diagram，"assign addresses everywhere"）—— 教授 22 / 29 Oct 原題
**題目：** Network **192.168.10.0**。Router A–B–C–D 串連；A 有兩個 LAN（PC1, PC2）同（PC3, PC4）；B（PC5, PC6）、C（PC7, PC8）、D（PC9, PC10）各一個 LAN。Subnet 呢個 network，assign 所有 address。

1. **Class：** 192 → Class C → N.N.N.H，8 H bits；X = 192.168.10。
2. **Broadcast domains：** 5 LANs + 3 links（A–B、B–C、C–D）= **8** → 2^3 = 8 → **Min S = 3**。
3. **IPs：** 每個 LAN = 2 PCs + 1 router = 3 → **Min H = 3**（2^3 − 2 = 6）→ **Max S = 5**。
4. **揀：** 3、4、5 都得；教授用 **Min = 3** → **255.255.255.224（/27）**，8 subnets × 30 hosts。
5. **Table：** 同 §7.3（X.0、X.32、X.64 … X.224）。
6. **Assign（教授手寫答案；gateway 一欄按 M4 規則補充）：**

| S.N# | Network | Broadcast domain | Router interface(s) | PCs | PC gateway |
|---|---|---|---|---|---|
| 0 | 192.168.10.0/27 | LAN A-1 | A = .1 | PC1 = .2，PC2 = .3 | .1 |
| 1 | 192.168.10.32/27 | LAN A-2 | A = .33 | PC3 = .34，PC4 = .35 | .33 |
| 2 | 192.168.10.64/27 | Link A–B | A = .65，B = .66 | – | – |
| 3 | 192.168.10.96/27 | LAN B | B = .97 | PC5 = .98，PC6 = .99 | .97 |
| 4 | 192.168.10.128/27 | Link B–C | B = .129，C = .130 | – | – |
| 5 | 192.168.10.160/27 | LAN C | C = .161 | PC7、PC8：.162 – .190 任揀（手寫頁用 .167、.168） | .161 |
| 6 | 192.168.10.192/27 | Link C–D | C = .193，D = .194 | – | – |
| 7 | 192.168.10.224/27 | LAN D | D = .225 | PC9 = .226，PC10 = .227 | .225 |

- 所有 interface 同 PC 嘅 mask = **255.255.255.224**。
- Router 用每個 subnet **第一個 host address**（教授：good practice，唔係硬性）。
- 下一個 broadcast domain **跳去下一個 subnet**（唔係 X.4 接落去）。
- Subnet 0 同 subnet 7 都用咗 → subnets 唔減 2。

![教授手寫：A–B–C–D diagram，8 個 broadcast domains，借 3 bits 後 assign addresses everywhere](../img/slides/M6s_assign_diagram.jpg)

[[trainer:assign?mode=subnet|🧪 練習：Diagram 分配 IP（Subnet 一個 network）]]

### 例 2（Class C + PC 數 + keyword）—— 自製練習
**題目：** Network **200.10.5.0**；R1–R2–R3 串連；R1 LAN 12 PCs、R2 LAN 8 PCs、R3 LAN 5 PCs；all subnets use the same mask；**maximize the number of subnets**。寫 mask、table、assign addresses。

1. **Class：** 200 → Class C，N.N.N.H，8 H bits；X = 200.10.5。
2. **Broadcast domains：** 3 LANs + 2 links = **5** → 2^2 = 4 ✗、2^3 = 8 ✓ → **Min S = 3**。
3. **最大 LAN：** R1 = 12 + 1 = **13 IPs** → 2^3 − 2 = 6 ✗、2^4 − 2 = 14 ✓ → **Min H = 4** → **Max S = 4**。
4. **Keyword "maximize the number of subnets" → Max S = 4** → **255.255.255.240（/28）**；16 subnets × 14 hosts；block size 16。

| S.N# | Network address | Host range | Broadcast address | 用喺 |
|---|---|---|---|---|
| 0 | 200.10.5.0 | 200.10.5.1 – 200.10.5.14 | 200.10.5.15 | R1 LAN：R1 = .1，PCs .2 – .13 |
| 1 | 200.10.5.16 | 200.10.5.17 – 200.10.5.30 | 200.10.5.31 | Link R1–R2：R1 = .17，R2 = .18 |
| 2 | 200.10.5.32 | 200.10.5.33 – 200.10.5.46 | 200.10.5.47 | R2 LAN：R2 = .33，PCs .34 – .41 |
| 3 | 200.10.5.48 | 200.10.5.49 – 200.10.5.62 | 200.10.5.63 | Link R2–R3：R2 = .49，R3 = .50 |
| 4 | 200.10.5.64 | 200.10.5.65 – 200.10.5.78 | 200.10.5.79 | R3 LAN：R3 = .65，PCs .66 – .70 |
| 5 – 15 | 200.10.5.80 … 200.10.5.240 | … | … 200.10.5.255 | Spare（growth） |

- PC gateways：R1 LAN → 200.10.5.1；R2 LAN → 200.10.5.33；R3 LAN → 200.10.5.65；mask 全部 255.255.255.240。
- 如果 keyword 係 **"maximize hosts per subnet"** → Min S = 3 → /27，30 hosts。
- 如果 R1 有 14 PCs → 15 IPs > 14 → Min H = 5 → Max S = 3 → 淨係借到 3。

### 例 3（Class B：min/max + 跨 octet table + which subnet）—— 自製練習
**題目：** Class B **150.20.0.0**；需要 **50 subnets**；最大 subnet **500 hosts**；同一個 mask。(a) Min / max bits？(b) 用 max bits 寫 subnet 0–3 同最後一個。(c) 150.20.37.200 屬於邊個 subnet？

**(a)**
1. 150 → Class B → N.N.H.H，**16 H bits**；X = 150.20。
2. 50 subnets：2^5 = 32 ✗、2^6 = 64 ✓ → **Min S = 6**（255.255.252.0，H = 10 → 1022 ✓）。
3. 500 hosts：2^8 − 2 = 254 ✗、2^9 − 2 = 510 ✓ → **Min H = 9** → **Max S = 7**（255.255.254.0，128 subnets ✓）。
4. 試 8：H = 8 → 254 < 500 ✗ → **Min 6、Max 7**。

**(b)** S = 7 → **255.255.254.0（/23）**；`X . SSSSSSS h . hhhhhhhh`；block size **2（3rd octet）**。

| S.N# | Network address | Host range | Broadcast address |
|---|---|---|---|
| 0 | 150.20.0.0 | 150.20.0.1 – 150.20.1.254 | 150.20.1.255 |
| 1 | 150.20.2.0 | 150.20.2.1 – 150.20.3.254 | 150.20.3.255 |
| 2 | 150.20.4.0 | 150.20.4.1 – 150.20.5.254 | 150.20.5.255 |
| 3 | 150.20.6.0 | 150.20.6.1 – 150.20.7.254 | 150.20.7.255 |
| … | … | … | … |
| 127 | 150.20.254.0 | 150.20.254.1 – 150.20.255.254 | 150.20.255.255 |

- Bit check：subnet 0 broadcast = `0000000 1 . 11111111` = **1.255** ✓。

**(c)** 3rd octet 37 = `0010010 1`（SSSSSSS h）→ H → 0：`0010010 0` = **36** → network **150.20.36.0**（S = 0010010 = subnet #18）；broadcast `0010010 1 . 11111111` = **150.20.37.255**；host range 150.20.36.1 – 150.20.37.254（4th octet .200 全部係 H，唔影響 network）。

---

## 19. ⚠️ 常見錯誤（教授反覆提）
1. **漏咗 router interface 個 IP**（10 PCs = 11 IPs）。
2. **Subnets 減 2**（錯！subnets = 2^S）。
3. **Hosts 唔減 2**（31 IPs 要 H = 6，唔係 5）。
4. **將 network / broadcast address assign 俾 PC 或 router interface**（教授話講咗 "101 times" 都仲有人犯）。
5. **Keep adding 加過 255**（192 + 64 ≠ 256 → 下一個 octet +1，X.1.0）。
6. **Class B broadcast 計錯**（X.4.0 前一個係 **X.3.255**）→ 返 bit level。
7. **由右邊 borrow**（一定由 leftmost host bit 開始）。
8. **240 / 248 撈亂**（數清楚幾多個 1 / 0）。
9. **淨係睇 mask 就話借咗幾多 bits**（要先知 class）。
10. **漏數 router-to-router links** 做 broadcast domain。
11. **Q3 類題當咗 3 個 scenario**（subnets 加埋、hosts 用最大）。
12. **冇寫 X 係乜、冇寫 N/S/H layout、冇寫借幾多 bits** → 改卷睇唔明扣分。
13. **答案寫 binary**（要 decimal）。
14. **Class C 借 7 bits**（得 1 個 H bit → 0 hosts；max 6）。
15. **同一個 broadcast domain 用咗唔同 subnet 嘅 IP**（N part 一定要一樣）。
16. **自己帶 magic table 入場**（= 0 分）。

[[trainer:quiz/official?topic=M6|📝 官方 Review Q（M6）MC 練習]]

---

## 🔥 秒殺重點
1. 開考第一件事：默寫 magic table（128 … 1；128 / 192 / 224 / 240 / 248 / 252 / 254 / 255；A 1–126 0xxx、B 128–191 10xx、C 192–223 110x）。唔准帶入場。
2. **N + S + H = 32**；N 唔郁，由 H **最左邊**借。
3. **Mask：N、S → 1；H → 0**；**/n = 1s 數目**；borrowed bits = n − 8 / 16 / 24。
4. **Subnets = 2^S（冇 −2）**；**Hosts = 2^H − 2**。
5. Max borrow：**C 6｜B 14｜A 22**（留 ≥ 2 H bits）。
6. **Subnets needed = broadcast domains = LANs + router-to-router links**。
7. **IPs per LAN = PCs + 1（router）**；point-to-point = 2 → **/30（.252）**。
8. **Min S：2^S ≥ subnets；Min H：2^H − 2 ≥ largest subnet；Max S = 原本 H − Min H**。
9. Keyword：**maximize hosts → Min S；maximize subnets → Max S**。
10. 多個 department（Q3）：**subnets 加埋、hosts 睇最大**（同一個 mask）。
11. Table：**S.N# | Network（H → 0s）| Host range（+1 / −1）| Broadcast（H → 1s）**；寫 decimal、寫明 X。
12. **Block size = 256 − mask octet = 最後一個 S bit 嘅值**；broadcast = 下一個 network − 1。
13. **跨 octet**：/22 → X.0.0 – X.3.255；/26 → .0、.64、.128、.192 → X.1.0（冇 256）。
14. **Which subnet：interesting octet 轉 binary、H → 0（= ANDing）**。
15. **ANDing：1 AND 1 = 1，其餘 = 0**；router 用嚟計 subnetwork ID。
16. **255.255.255.255 = local broadcast，router 唔 forward；directed broadcast = 目標 subnet H 全 1。**
17. **Q9：mask determines in which subnet an IP address belongs；Q8：broadcasts are contained within a subnet。**
18. Class B valid subnet mask **一定長過 /16**（Q45：255.255.255.240、255.255.192.0）。
19. Valid host config：**Gateway → Mask → IP（同 N part、唔係 network / broadcast）**。

## ✅ 考前自我檢查
- [ ] 30 秒內默寫到 magic table 同 Class 範圍 / leading bits
- [ ] 俾任何 IP + 借 n bits，寫到 mask（dotted + slash）、subnets、hosts
- [ ] 記得 subnets 唔減 2、hosts 一定減 2
- [ ] 俾 diagram，數到 broadcast domains（包括 router-to-router links）
- [ ] 由 PC 數（+1 router）計到 Min H，再計 Max S
- [ ] 識用 keyword（maximize hosts / subnets）揀 bits
- [ ] 寫到 Class C 借 3 / 4 bits 嘅完整 subnet table
- [ ] 寫到 Class B 借 6 bits（X.0.0 – X.3.255）同借 10 bits（.0 / .64 / .128 / .192 → X.1.0）嘅 table
- [ ] 用 binary / ANDing 搵到 host 屬於邊個 subnet（Q4、Q43、slide 25）
- [ ] 識將 subnet 分俾每個 broadcast domain，router 用第一個 host IP，PC gateway 寫啱
- [ ] 分到 255.255.255.255、directed broadcast、all-subnets broadcast
- [ ] 識用 Gateway → Mask → IP 次序 check valid configuration（Q42、Q47）
- [ ] 答題一定寫：class、layout（N.N.N.H）、X = 乜、借幾多 bits、mask
