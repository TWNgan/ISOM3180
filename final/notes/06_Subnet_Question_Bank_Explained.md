# 🧮 Subnet Question Bank（7 題）完整詳解

> **來源：** 官方 *SubnetQuestions with ans*（Q1–Q7 答案）＋ 教授 2021 手寫頁 ＋ 課堂講解（29 Oct 做 Q5–Q7；10 Nov board：Q5、Q6；12 Nov board：Q7、Q1 + challenge 版、Q2、Q3、Q4）。
>
> 呢 7 題就係 final short answer 嘅模樣：**diagram → 揀 mask**（Q1）、**min / max bits**（Q2、Q3）、**host 屬於邊個 subnet**（Q4）、**寫 subnet table**（Q5–Q7）。概念同方法 → 睇 `04_M6_Subnetting.md`。

> 🗣️ 教授：「…if you don't know how to do, you'll lose a lot of marks」（10 Nov）

**答題格式（每題照住寫，教授改卷要見到）：**
1. **IP class + layout**（例：130.12.0.0 → Class B → N.N.H.H）
2. **X = 唔郁嘅 N 部分**（例：X = 130.12）
3. **借幾多 bits**（N.N.SSSSSShh.hhhhhhhh 咁標出嚟）
4. **Subnet mask**（dotted + slash）、**# subnets = 2^S**、**# hosts = 2^H − 2**
5. **Table：S.N# | Network address | Host range | Broadcast address**（全部 decimal）

> 🗣️ 教授：「I want to see how many bits to borrow.」（12 Nov）

> 🗣️ 教授：「Entire table would be better.」（12 Nov）

---

## 1. Q1：200.1.1.0 —— Choose a mask that will maximize the number of hosts per subnet

**題目：** Your job is to plan a network. Use network **200.1.1.0**. Choose a mask that will **maximize the number of hosts per subnet**.

**Diagram：** 頂部 router（叫 A）有 1 個 LAN，連住下面 3 個 routers（B、C、D），佢哋各有 1 個 LAN。

> 🗣️ 教授：「How many broadcast domains are there? You have to count.」（12 Nov）

- **Step 1 – Class & layout：** 200 喺 192–223 → **Class C** → N.N.N.H；原本 **8 H bits**；X = 200.1.1。
- **Step 2 – 數 broadcast domains：** 4 LANs + 3 router-to-router links = **7** → **7 subnets needed**。
- **Step 3 – Min bits：** 2^2 = 4 < 7 ✗；**2^3 = 8 ≥ 7 ✓ → Min S = 3**。
- **Step 4 – Max bits：** 題目冇 host 數 → 只受「留 ≥ 2 H bits」限制 → Class C max **6**。
- **Step 5 – Keyword：** **"maximize the number of hosts per subnet" → borrow the minimum = 3 bits**（借得越少，H 越多）。

**✅ Answer：** Subnet mask **255.255.255.224（/27）**；remaining H = 8 − 3 = 5 → **2^5 − 2 = 30 hosts per subnet**；2^3 = 8 subnets（用 7 個，1 個 spare）。

**Subnet table（/27，block size 32）：**

| S.N# | Network address | Host range | Broadcast address |
|---|---|---|---|
| 0 | 200.1.1.0 | 200.1.1.1 – 200.1.1.30 | 200.1.1.31 |
| 1 | 200.1.1.32 | 200.1.1.33 – 200.1.1.62 | 200.1.1.63 |
| 2 | 200.1.1.64 | 200.1.1.65 – 200.1.1.94 | 200.1.1.95 |
| 3 | 200.1.1.96 | 200.1.1.97 – 200.1.1.126 | 200.1.1.127 |
| 4 | 200.1.1.128 | 200.1.1.129 – 200.1.1.158 | 200.1.1.159 |
| 5 | 200.1.1.160 | 200.1.1.161 – 200.1.1.190 | 200.1.1.191 |
| 6 | 200.1.1.192 | 200.1.1.193 – 200.1.1.222 | 200.1.1.223 |
| 7 | 200.1.1.224 | 200.1.1.225 – 200.1.1.254 | 200.1.1.255 |

**Assignment（一個 broadcast domain 一個 subnet；router 用第一個 host IP）：**

| S.N# | Broadcast domain | Router interface(s) | Hosts（gateway） |
|---|---|---|---|
| 0 | A 嘅 LAN | A = 200.1.1.1 | 200.1.1.2 – .30（GW .1） |
| 1 | B 嘅 LAN | B = 200.1.1.33 | 200.1.1.34 – .62（GW .33） |
| 2 | C 嘅 LAN | C = 200.1.1.65 | 200.1.1.66 – .94（GW .65） |
| 3 | D 嘅 LAN | D = 200.1.1.97 | 200.1.1.98 – .126（GW .97） |
| 4 | Link A–B | A = .129，B = .130 | – |
| 5 | Link A–C | A = .161，C = .162 | – |
| 6 | Link A–D | A = .193，D = .194 | – |
| 7 | Spare | – | 留俾 growth |

- 所有 interface 嘅 mask = **255.255.255.224**。
- 分配次序冇硬性規定：教授 2021 手寫頁將 A 嘅 LAN 放 **S.N 4**、三條 link 放 **S.N 5 / 6 / 7**、其餘 LAN 用細號 —— 只要一個 broadcast domain 對一個 subnet、唔重複就得。

**2021 手寫版加咗 PC 數（A 10、B 12、C 15、D 20）：** 最大 = 20 + 1 = **21 IPs** → 2^4 − 2 = 14 ✗、2^5 − 2 = 30 ✓ → Min H = 5 → **Max S = 3** → Min = Max = 3，答案一樣係 /27。

![教授 2021 手寫：Q1 —— # of subnets needed = 7 → borrow 3 → 2^5 − 2 = 30；下半係 challenge 版（B 嘅 32 PCs 拆做 16 + 16）](../img/slides/M6s_q1.jpg)

### 1.1 Q1 Challenge 版（12 Nov 堂上加難度，"think out of the box"）
**改動：** 同一個 200.1.1.0；A LAN **20 PCs**、B LAN **32 PCs**、C LAN **20 PCs**、D LAN **15 PCs**。
- 原圖 7 個 broadcast domains → Min S = 3 → 每個 subnet 只有 30 hosts；但 B 要 32 + 1 = **33** ✗。
- 想 B 夠 IP：H ≥ 6（62）→ Max S = 2 → 得 4 個 subnets < 7 ✗ → **原設計做唔到**。
- **Creative 解法：** B 用**兩個 router interfaces**，每邊 16 PCs → broadcast domains = 5 LANs + 3 links = **8** → 借 3 bits 啱啱好（2^3 = 8）→ /27。
- IPs：A 21、B-1 17、B-2 17、C 21、D 16 → 全部 ≤ 30 ✓。

> 🗣️ 教授：「If a given subnet doesn't have enough IP addresses, we can have more subnet[s].」（12 Nov）

| S.N# | Network | Broadcast domain | Addresses |
|---|---|---|---|
| 0 | 200.1.1.0/27 | A LAN（20 PCs → 21 IPs） | A = .1，PCs .2 – .21 |
| 1 | 200.1.1.32/27 | B LAN-1（16 PCs → 17） | B = .33，PCs .34 – .49 |
| 2 | 200.1.1.64/27 | B LAN-2（16 PCs → 17） | B = .65，PCs .66 – .81 |
| 3 | 200.1.1.96/27 | C LAN（20 PCs → 21） | C = .97，PCs .98 – .117 |
| 4 | 200.1.1.128/27 | D LAN（15 PCs → 16） | D = .129，PCs .130 – .144 |
| 5 | 200.1.1.160/27 | Link A–B | A = .161，B = .162 |
| 6 | 200.1.1.192/27 | Link A–C | A = .193，C = .194 |
| 7 | 200.1.1.224/27 | Link A–D | A = .225，D = .226 |

（IP 數 21 / 17 / 17 / 21 / 16 係教授堂上計；subnet 分配次序係示範。）

⚠️ 陷阱：教授特登強調 **router interface 都要 IP**：20 PCs → **21**，唔係 20。

---

## 2. Q2：172.16.0.0 —— At most 100 subnets、200 hosts per subnet

**題目重點：** might grow to need **at most 100 subnets**，with **200 hosts per subnet maximum**；**same subnet mask for all subnets**；**determine all subnet masks that meet the criteria**；**choose a mask and pick enough subnets for this topology**。

**Diagram：** 3 個 routers 用 serial links 連成三角形，每個 router 各有 1 個 LAN。

- **Step 1：** 172 → Class B → N.N.H.H → **16 H bits**；X = 172.16。
- **Step 2 – Min S（100 subnets）：** 2, 4, 8, 16, 32, 64 ✗、**128 ✓** → **Min S = 7**。
- **Step 3 – Min H（200 hosts）：** 2^7 − 2 = 126 ✗；**2^8 − 2 = 254 ✓** → Min H = 8 → **Max S = 16 − 8 = 8**。
- **Step 4 – 逐個 bit 試（教授 12 Nov board 做法）：**

| Borrow S | Subnets 2^S | ≥ 100? | H = 16 − S | Hosts 2^H − 2 | ≥ 200? | Mask | 結果 |
|---|---|---|---|---|---|---|---|
| 6 | 64 | ✗ | 10 | 1022 | ✓ | 255.255.252.0 | ✗ |
| **7** | 128 | ✓ | 9 | 510 | ✓ | **255.255.254.0（/23）** | ✓ Min |
| **8** | 256 | ✓ | 8 | 254 | ✓ | **255.255.255.0（/24）** | ✓ Max |
| 9 | 512 | ✓ | 7 | 126 | ✗ | 255.255.255.128 | ✗ |

**✅ Answer：** All masks that meet the criteria = **255.255.254.0（/23）** and **255.255.255.0（/24）** → borrow **7 or 8** bits。

> 🗣️ 教授：「Options are 7 or 8.」（12 Nov）

![教授 2021 手寫：Q2 —— 借 7（128 subnets、510 hosts ✓）、借 8（256、254 ✓）、借 9（512、126 ✗）；紅字 79 / 220 = 同一方法套落 Q3](../img/slides/M6s_q2.jpg)

### 2.1 Choose a mask and pick enough subnets（官方答案冇做，補返）
- Topology：3 LANs + 3 serial links = **6 broadcast domains → 用 6 個 subnets**。
- 揀 **255.255.255.0（/24）**（最易讀：3rd octet 就係 subnet number）：

| S.N# | Network address | Host range | Broadcast address | 用喺 |
|---|---|---|---|---|
| 0 | 172.16.0.0 | 172.16.0.1 – 172.16.0.254 | 172.16.0.255 | LAN 1 |
| 1 | 172.16.1.0 | 172.16.1.1 – 172.16.1.254 | 172.16.1.255 | LAN 2 |
| 2 | 172.16.2.0 | 172.16.2.1 – 172.16.2.254 | 172.16.2.255 | LAN 3 |
| 3 | 172.16.3.0 | 172.16.3.1 – 172.16.3.254 | 172.16.3.255 | Serial link 1 |
| 4 | 172.16.4.0 | 172.16.4.1 – 172.16.4.254 | 172.16.4.255 | Serial link 2 |
| 5 | 172.16.5.0 | 172.16.5.1 – 172.16.5.254 | 172.16.5.255 | Serial link 3 |

- 如果揀 **/23（255.255.254.0）**：block size 2（3rd octet）→ 172.16.0.0、172.16.2.0、172.16.4.0、172.16.6.0、172.16.8.0、172.16.10.0；例：subnet 0 = 172.16.0.1 – 172.16.1.254，broadcast 172.16.1.255。

⚠️ 陷阱：教授話學生最大問題係「understanding the question」—— **"at most 100 subnets" 同 "200 hosts" 要同時滿足**，答案係**一個範圍（7–8 bits）**，唔係一個數。

> 🎯 **Review Q11**（Class B、100 subnets → **255.255.254.0**）就係 Q2 嘅 Min S 部分。

---

## 3. Q3：178.13.0.0 —— 40 + 24 + 15 subnets（ONE scenario）

**題目：** Your school acquired a class B address, **178.13.0.0**：
- 40 subnets with each subnet 220 hosts
- 24 subnets with each subnet 90 hosts
- 15 subnets with each subnet 80 hosts

What is the **minimum and maximum number of bits** can be borrowed?

> 🗣️ 教授：「This is not three different scenarios. This is one single scenario.」（12 Nov）

- **Step 1：** 178 → Class B → N.N.H.H → **16 H bits**。
- **Step 2 – Subnets 加埋：** 40 + 24 + 15 = **79 subnets**（同一間學校三個部門）。
- **Step 3 – Hosts 用最大：** 同一個 mask → 每個 subnet 一樣大 → 用 **220**（滿足 220，90 同 80 自動滿足）。即係 slide 22 bullet 1：**Balance the required number of subnets and hosts for the largest subnet.**
- **Step 4 – Min S：** 2^6 = 64 < 79 ✗；**2^7 = 128 ≥ 79 ✓ → Minimum = 7**（H = 9 → 510 ≥ 220 ✓）。
- **Step 5 – Max S：** 2^7 − 2 = 126 < 220 ✗；**2^8 − 2 = 254 ≥ 220 ✓** → Min H = 8 → **Maximum = 16 − 8 = 8**（2^8 = 256 ≥ 79 ✓）。

| Borrow S | Subnets | ≥ 79? | H | Hosts | ≥ 220? | Mask | 結果 |
|---|---|---|---|---|---|---|---|
| 6 | 64 | ✗ | 10 | 1022 | ✓ | 255.255.252.0 | ✗ |
| **7** | 128 | ✓ | 9 | 510 | ✓ | **255.255.254.0** | ✓ **Minimum** |
| **8** | 256 | ✓ | 8 | 254 | ✓ | **255.255.255.0** | ✓ **Maximum** |
| 9 | 512 | ✓ | 7 | 126 | ✗ | 255.255.255.128 | ✗ |

**✅ Answer：Minimum = 7 bits（255.255.254.0）；Maximum = 8 bits（255.255.255.0）。**

⚠️ 陷阱：
- ✗ 分開三個 scenario 計（40 → 6 bits、24 → 5 bits、15 → 4 bits）。
- ✗ 將 hosts 加埋（220 + 90 + 80）—— **subnets 加埋、hosts 睇最大**。
- 淨係寫「7、8」唔夠 → 寫埋上面個試位 table。

![教授 2021 手寫：Q3 —— 40 + 24 + 15 = 79 subnets、最大 220 hosts；Q4 —— 135 = 100 00111，H → 0 → 192.5.12.128](../img/slides/M6s_q3_q4.jpg)

---

## 4. Q4：192.5.12.135 /27 屬於邊個 subnet？

**題目：** In a class C network **192.5.12.0** with subnet mask **255.255.255.224**, to which subnet would host **192.5.12.135** belong?

> 🗣️ 教授：「we convert H to zero to find the network」（12 Nov）

- **Step 1：** Class C → N.N.N.H；mask .224 = `111 00000` → **借 3 bits**（S = 3，H = 5）。
- **Step 2：** 只轉 host octet：135 = 128 + 4 + 2 + 1 = `100 00111`（SSS hhhhh）。
- **Step 3 – ANDing（= H → 0）：**

| | 4th octet（SSS hhhhh） | Decimal |
|---|---|---|
| Host 192.5.12.135 | 100 00111 | 135 |
| Mask 255.255.255.224 | 111 00000 | 224 |
| **AND → Network** | **100 00000** | **128** |
| H → 1s → Broadcast | 100 11111 | 159 |

**✅ Answer：192.5.12.128**（subnet #4，SSS = 100）；host range 192.5.12.129 – 192.5.12.158；broadcast 192.5.12.159。

**Cross-check：**
- **Block size：** 256 − 224 = 32；135 ÷ 32 = 4 餘 7 → 4 × 32 = **128** ✓。
- **Table lookup：** /27 table 第 4 行（.129 – .158）包住 .135 ✓。

同類題：slide 25（197.15.22.131 /27 → .128）、🎯 **Review Q43**（172.16.192.166 + .248 → **172.16.192.160**）。

[[trainer:subnet?type=which|🧪 練習：Host 屬於邊個 subnet（binary / ANDing）]]

---

## 5. Q5：192.15.22.0，borrow 4 bits —— Write all the subnets

- **IP class：C**；layout N.N.N.H；**X = 192.15.22**；4th octet `SSSS hhhh`。
- **Mask bits 4 → 255.255.255.240（/28）**；2^4 = **16 subnets**；2^4 − 2 = **14 hosts**；**block size 16**。
- Major net 192.15.22.0；major net broadcast 192.15.22.255。
- Bit check：subnet 1 = `0001 0000` = 16；subnet 0 broadcast = `0000 1111` = 15。

| S.N# | Network address | Host range | Broadcast address |
|---|---|---|---|
| 0 | 192.15.22.0 | 192.15.22.1 – 192.15.22.14 | 192.15.22.15 |
| 1 | 192.15.22.16 | 192.15.22.17 – 192.15.22.30 | 192.15.22.31 |
| 2 | 192.15.22.32 | 192.15.22.33 – 192.15.22.46 | 192.15.22.47 |
| 3 | 192.15.22.48 | 192.15.22.49 – 192.15.22.62 | 192.15.22.63 |
| 4 | 192.15.22.64 | 192.15.22.65 – 192.15.22.78 | 192.15.22.79 |
| 5 | 192.15.22.80 | 192.15.22.81 – 192.15.22.94 | 192.15.22.95 |
| 6 | 192.15.22.96 | 192.15.22.97 – 192.15.22.110 | 192.15.22.111 |
| 7 | 192.15.22.112 | 192.15.22.113 – 192.15.22.126 | 192.15.22.127 |
| 8 | 192.15.22.128 | 192.15.22.129 – 192.15.22.142 | 192.15.22.143 |
| 9 | 192.15.22.144 | 192.15.22.145 – 192.15.22.158 | 192.15.22.159 |
| 10 | 192.15.22.160 | 192.15.22.161 – 192.15.22.174 | 192.15.22.175 |
| 11 | 192.15.22.176 | 192.15.22.177 – 192.15.22.190 | 192.15.22.191 |
| 12 | 192.15.22.192 | 192.15.22.193 – 192.15.22.206 | 192.15.22.207 |
| 13 | 192.15.22.208 | 192.15.22.209 – 192.15.22.222 | 192.15.22.223 |
| 14 | 192.15.22.224 | 192.15.22.225 – 192.15.22.238 | 192.15.22.239 |
| 15 | 192.15.22.240 | 192.15.22.241 – 192.15.22.254 | 192.15.22.255 |

- 官方答案同手寫頁都只列 **0–5**；題目寫 "write all the subnets"，所以上面補齊 16 行（教授 29 Oct 話寫 0–5 就得）。
- 教授 10 Nov board：「keep adding 16」；broadcast = 下一個 network 減 1（16 → 15、32 → 31、48 → 47）。

![教授手寫：Q5 192.15.22.0 借 4 bits —— X.SSSS hhhh；X.0 / X.16 / X.32 …；broadcast X.15 / X.31 / X.47 …](../img/slides/M6s_table_borrow4.jpg)

---

## 6. Q6：130.12.0.0，borrow 6 bits —— Write subnet number 0 to 5

- **IP class：B**（130 喺 128–191）；layout N.N.H.H；**X = 130.12**。
- 6 bits 全部喺 **3rd octet**：`X . SSSSSS hh . hhhhhhhh`（S = 6，H = 2 + 8 = 10）。
- **Mask：255.255.252.0（/22）**（3rd octet 6 個 1 = 252）；2^6 = **64 subnets**；2^10 − 2 = **1022 hosts**；block size **4（3rd octet）**。
- Major net 130.12.0.0；major net broadcast 130.12.255.255。

| S.N# | 3rd octet（SSSSSS hh） | Network address | Host range | Broadcast address |
|---|---|---|---|---|
| 0 | 000000 00 | 130.12.0.0 | 130.12.0.1 – 130.12.3.254 | 130.12.3.255 |
| 1 | 000001 00 | 130.12.4.0 | 130.12.4.1 – 130.12.7.254 | 130.12.7.255 |
| 2 | 000010 00 | 130.12.8.0 | 130.12.8.1 – 130.12.11.254 | 130.12.11.255 |
| 3 | 000011 00 | 130.12.12.0 | 130.12.12.1 – 130.12.15.254 | 130.12.15.255 |
| 4 | 000100 00 | 130.12.16.0 | 130.12.16.1 – 130.12.19.254 | 130.12.19.255 |
| 5 | 000101 00 | 130.12.20.0 | 130.12.20.1 – 130.12.23.254 | 130.12.23.255 |
| 63 | 111111 00 | 130.12.252.0 | 130.12.252.1 – 130.12.255.254 | 130.12.255.255 |

**Broadcast 點計（教授 10 Nov board）：**
- Broadcast = **H → all 1s**：3rd octet `000000 11` = 2 + 1 = **3**；4th octet `11111111` = **255** → **130.12.3.255**。
- 規律：下一個 network 嘅 3rd octet − 1、4th octet = 255（4.0 → 3.255；8.0 → 7.255）。

> 🗣️ 教授：「Students made a mistake of the broadcast address」（10 Nov）

⚠️ 陷阱：
- ✗ 寫 130.12.4.255 或者 130.12.3.0 做 broadcast。
- ✗ 以為 130.12.1.255、130.12.2.0 唔係 host —— 喺 /22 入面佢哋係 **valid hosts**。

![教授手寫：Q6 130.12.0.0 借 6 bits —— X.0.0 / X.4.0 / X.8.0 …；broadcast X.3.255 / X.7.255 …](../img/slides/M6s_table_borrow6.jpg)

---

## 7. Q7：130.12.0.0，borrow 10 bits —— Write subnet number 0 to 5

- **IP class：B**；**X = 130.12**；10 = **8 + 2**：3rd octet 全部 S + 4th octet 頭 2 bits S → `X . SSSSSSSS . SS hhhhhh`（H = 6）。
- **Mask：255.255.255.192（/26）**；2^10 = **1024 subnets**；2^6 − 2 = **62 hosts**；block size **64（4th octet）**。
- Major net 130.12.0.0；major net broadcast 130.12.255.255。

| S.N# | S bits（3rd . 4th 頭 2） | Network address | Host range | Broadcast address |
|---|---|---|---|---|
| 0 | 00000000 . 00 | 130.12.0.0 | 130.12.0.1 – 130.12.0.62 | 130.12.0.63 |
| 1 | 00000000 . 01 | 130.12.0.64 | 130.12.0.65 – 130.12.0.126 | 130.12.0.127 |
| 2 | 00000000 . 10 | 130.12.0.128 | 130.12.0.129 – 130.12.0.190 | 130.12.0.191 |
| 3 | 00000000 . 11 | 130.12.0.192 | 130.12.0.193 – 130.12.0.254 | 130.12.0.255 |
| 4 | 00000001 . 00 | 130.12.1.0 | 130.12.1.1 – 130.12.1.62 | 130.12.1.63 |
| 5 | 00000001 . 01 | 130.12.1.64 | 130.12.1.65 – 130.12.1.126 | 130.12.1.127 |
| 1023 | 11111111 . 11 | 130.12.255.192 | 130.12.255.193 – 130.12.255.254 | 130.12.255.255 |

**教授 12 Nov 特登示範嘅陷阱：** keep adding 64 → 0、64、128、192、**256 ✗**、**320 ✗**
- 一個 octet 最細 0（全 0）、最大 255（全 1），**冇 256**。
- 返 bit pattern：subnet 4 = `00000001 . 00` → 3rd octet 變 1、4th octet 返 0 → **130.12.1.0**；subnet 5 = `00000001 . 01` → **130.12.1.64**。
- 快速 check：subnet # = 3rd octet × 4 + 4th octet ÷ 64（130.12.1.64 → 1 × 4 + 1 = 5）。

> 🗣️ 教授：「always try to go to the bit pattern. Then you will not make mistakes.」（12 Nov）

![教授手寫：Q7 130.12.0.0 借 10 bits（8 + 2）—— X.0.0 / X.0.64 / X.0.128 / X.0.192 → X.1.0 / X.1.64](../img/slides/M6s_table_borrow10.jpg)

---

## 8. 官方答案核對（Inconsistencies）

| # | 位置 | 問題 | 正確做法 |
|---|---|---|---|
| 1 | Q2 官方答案 | 寫「For 200 host, by using the formula (2^m)」—— **漏咗 −2** | Hosts 要用 **2^m − 2 ≥ 200** → m = 8（254 ≥ 200）。結果一樣係 8；Q3 官方答案就有寫 2^m − 2。 |
| 2 | Q2 官方答案 | 「maximum 100 subnets **or** maximum 200 hosts」 | 應該係 **and**：兩個條件同時滿足。 |
| 3 | Q2 官方答案 | 冇明確列出第二個 mask，亦冇做 "choose a mask and pick enough subnets for this topology" | Valid masks = **255.255.254.0（/23）同 255.255.255.0（/24）**；topology 要 6 個 subnets（3 LANs + 3 serial links）→ 見 §2.1。 |
| 4 | Q5 | 題目寫 "write all the subnets"，官方只列 0–5 | 教授話 0–5 就得；全 16 行見 §5。 |
| 5 | Q1 官方答案 | 只寫「7 subnets are needed」，冇解釋點數，亦冇 assignment | 7 = 4 LANs + 3 router-to-router links；assignment 見 §1。 |
| 6 | Q2 手寫頁 | 「100 subnets」、「200 hosts」旁邊有紅字「79」、「220」 | 係同一頁方法套落 Q3（79 subnets、220 hosts），唔係 Q2 嘅數。 |

其餘所有數字（Q1 /27、30 hosts；Q2 7 或 8；Q3 min 7、max 8；Q4 .128；Q5–Q7 每一行 network / host range / broadcast）逐個 bit 核對過，**全部正確**。

---

## 9. 7 題一頁總結

| Q | 類型 | Key steps | Answer |
|---|---|---|---|
| 1 | Diagram → mask | 4 LANs + 3 links = 7 → Min S 3；maximize hosts → 用 Min | 255.255.255.224（/27），30 hosts |
| 2 | Min / max（Class B） | 100 subnets → Min 7；200 hosts → H ≥ 8 → Max 8 | 255.255.254.0 或 255.255.255.0（7 或 8 bits） |
| 3 | Min / max（一個 scenario） | 40 + 24 + 15 = 79 → Min 7；最大 220 → Max 8 | Min 7、Max 8 |
| 4 | Which subnet | 135 = 100 00111 → H → 0 = 100 00000 | 192.5.12.128 |
| 5 | Table（Class C 借 4） | /28，block 16 | .0、.16、.32、.48、.64、.80 … .240 |
| 6 | Table（Class B 借 6） | /22，block 4（3rd octet） | 130.12.0.0 – 130.12.3.255、130.12.4.0 … |
| 7 | Table（Class B 借 10） | /26，block 64（4th octet） | 130.12.0.0、.0.64、.0.128、.0.192、.1.0、.1.64 |

[[trainer:calc|🧮 Subnet calculator（做完自己對答案）]]
