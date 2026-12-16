# Rong · Từ trang web đầu tiên đến một hợp đồng thuê xe hoàn tất

**Lập trình Web · Đề tài 19 · Tài liệu thực hành cho nhóm**

Hãy bắt đầu với một câu hỏi mà cả ba thành viên đều phải trả lời được. Khách A và khách B cùng thấy chiếc Honda Vision còn trống, cùng nhấn xác nhận, nhưng cửa hàng chỉ có một chiếc mang biển số đó. Dòng code nào quyết định ai đặt được? Chúng ta sẽ lần từ nút bấm đến bản ghi trong MySQL, rồi theo chiếc xe suốt quá trình bàn giao, nhận trả và tính doanh thu.

## Cách dùng tài liệu

- **Học từ đầu.** Đọc theo số chương. Gõ phần minh họa trong thư mục thực hành riêng. Khi gặp một chức năng dùng dữ liệu, dựng bảng và API tương ứng rồi mới nối nút bấm. Mở bản nguồn hoàn chỉnh bên cạnh để đối chiếu.
- **Đọc lại project.** Chạy theo chương 03 và 08. Chọn một thao tác, mở thẻ Network trong DevTools, tìm URL trong phụ lục API và đặt điểm dừng ở hàm xử lý. Mỗi chương có một kết quả quan sát được.
- **Ôn bảo vệ.** Mỗi người kể lại một luồng mà không nhìn code. Người thứ hai thay một điều kiện đầu vào. Người thứ ba kiểm tra kết quả trong giao diện, Network và MySQL. Đổi vai sau mỗi luồng.

Các khối ngắn trong bài giải thích từng ý. Các mục **Mở mã nguồn** chứa bản đầy đủ của file JS, JSX hoặc SQL ở lần xuất tài liệu này. Chúng ta chỉ cần tạo mỗi file một lần. App, router và các file dịch vụ tập hợp nhiều chức năng nên có thể tham chiếu phần học sau. Khi tự dựng dần, chỉ thêm import và route khi file được import đã tồn tại. Khi muốn chạy trọn bộ ngay, dùng bản clone có sẵn ảnh, CSS và các file khóa phiên bản. CSS trong tài liệu chỉ trích những quy tắc cần hiểu. Đường dẫn tính từ thư mục chứa cả `client`, `server` và `database`.

## Mục lục

- [01. Đọc đề bài bằng một ca thuê xe](#bai-01)
- [02. Chọn công nghệ và phân chia trách nhiệm](#bai-02)
- [03. Chuẩn bị môi trường và chạy bản của nhóm](#bai-03)
- [04. Tạo frontend từ thư mục trống](#bai-04)
- [05. Đọc React qua một thẻ xe](#bai-05)
- [06. Đặt nền CSS và chia bố cục](#bai-06)
- [07. Dựng header, footer và điều hướng](#bai-07)
- [08. Thiết kế MySQL trước khi đổ xe lên trang chủ](#bai-08)
- [09. Khởi tạo Express và kết nối MySQL](#bai-09)
- [10. Đưa xe từ MySQL ra API](#bai-10)
- [11. Ghép trang chủ, danh mục và thanh tìm kiếm](#bai-11)
- [12. Đăng ký, băm mật khẩu và tạo phiên](#bai-12)
- [13. Phục hồi tài khoản, điều hướng và phân quyền](#bai-13)
- [14. Sửa hồ sơ, giấy phép và mật khẩu](#bai-14)
- [15. Tìm xe, lọc nhiều lựa chọn và sắp xếp](#bai-15)
- [16. Trang chi tiết, ảnh xe và lịch 12 ngày](#bai-16)
- [17. Từ form xác nhận đến hợp đồng API](#bai-17)
- [18. Transaction đặt xe và chống trùng lịch](#bai-18)
- [19. Hiển thị kết quả đặt và giữ được khi F5](#bai-19)
- [20. Lịch sử thuê, xem nhanh, hủy và đồng bộ hồ sơ](#bai-20)
- [21. Dựng khu quản lý và nạp dữ liệu cho nhân viên](#bai-21)
- [22. Quản lý loại xe, đội xe và trạng thái bảo dưỡng](#bai-22)
- [23. Thêm xe, sửa thông tin và xử lý ảnh](#bai-23)
- [24. Quản lý hợp đồng toàn cửa hàng](#bai-24)
- [25. Bàn giao xe cho khách](#bai-25)
- [26. Nhận trả xe và đối chiếu hợp đồng](#bai-26)
- [27. Tổng quan và báo cáo doanh thu](#bai-27)
- [28. Kiểm thử từ đầu đến cuối](#bai-28)
- [29. Hoàn thiện và kiểm tra bản bàn giao](#bai-29)
- [30. GitHub và cách làm việc của ba thành viên](#bai-30)
- [A. Tra cứu API theo thao tác](#bai-A)
- [B. 50 câu hỏi tự ôn và gợi ý trả lời](#bai-B)

<a id="bai-01"></a>

## 01. Đọc đề bài bằng một ca thuê xe

Khách muốn thuê Honda Vision trong hai ngày. Nếu lưu mỗi tên “Vision” thì không biết giao chiếc nào, kiểm tra biển số nào hay cộng km vào đâu. Ta cần tách **mẫu xe** có giá và dung tích, **chiếc xe** có biển số và công tơ mét, **lượt thuê** có người thuê cùng khoảng thời gian, và **biên bản** có nhân viên chịu trách nhiệm.

| Người dùng | Việc cần làm | Kết quả có thể kiểm tra |
|---|---|---|
| Người chưa đăng nhập | Chọn lịch, lọc xe, xem chi tiết | Tìm được xe phù hợp, được điều hướng đăng nhập khi xác nhận |
| Khách hàng | Quản lý hồ sơ, đặt, xem và hủy lượt thuê | Chỉ truy cập đơn của mình, F5 vẫn còn dữ liệu |
| Nhân viên | Quản lý xe, kiểm tra xe lúc giao và trả, xem báo cáo | Truy được ai ghi nhận, khi nào, số km và tình trạng |

**Ví dụ xuyên suốt.** Trong `seed_30.sql`, XE-001 là Honda Vision 110, giá 130.000 đồng/ngày. Chọn một ngày D ở tương lai, nhận 08:00, trả 08:00 ngày D+2. Giá kỳ vọng là 260.000 đồng. Nếu trả theo lịch đặt lúc 08:01 ngày D+2 thì lúc lập đơn, số ngày tính tiền là 3 và giá là 390.000 đồng. Nếu thực tế trả muộn khác lịch, phiên bản này vẫn báo cáo theo giá trị hợp đồng ban đầu.

```mermaid
stateDiagram-v2
    [*] --> pending : Khách đặt thành công
    pending --> cancelled : Chủ đơn hủy trước giờ nhận
    pending --> active : Nhân viên bàn giao
    active --> completed : Nhân viên nhận trả
    cancelled --> [*]
    completed --> [*]
```

**Tự kiểm tra.** Một xe `ready` có chắc trống từ 8 giờ đến 10 giờ không? Chưa thể kết luận. `ready` chỉ mô tả khả năng khai thác, còn phải đối chiếu những lượt thuê giao nhau.

<a id="bai-02"></a>

## 02. Chọn công nghệ và phân chia trách nhiệm

HTML mô tả các thành phần, CSS điều khiển trình bày, JavaScript xử lý sự kiện. React cho phép viết một `VehicleCard` rồi truyền dữ liệu khác nhau vào từng thẻ. Vite khởi động máy chủ phát triển và đóng gói mã khi build. Node.js chạy JavaScript phía máy chủ. Express ghép phương thức HTTP với hàm xử lý. MySQL giữ dữ liệu và thực thi ràng buộc ngay cả khi có nhiều người cùng thao tác.

```mermaid
flowchart LR
    U[Trình duyệt] --> C[React và React Router]
    C --> F[client/src/services]
    F -->|/api| V[Proxy Vite khi phát triển]
    V --> E[Express]
    E --> A[Session và middleware]
    A --> R[Route và controller]
    R --> S[Service]
    S -->|mysql2| D[(MySQL)]
    S --> I[Thư mục ảnh]
```

| Tầng | Câu hỏi cần trả lời | Ví dụ |
|---|---|---|
| Component | Hiện gì, khi bấm thì làm gì? | `Booking.jsx` |
| Dịch vụ phía React | Gửi đến đâu, đọc JSON thế nào? | `rentalApi.js` |
| Route | Phương thức nào, ai được gọi? | `rentalRoutes.js` |
| Controller | Dữ liệu có hợp lệ, trả mã HTTP nào? | `bookVehicle` |
| Service | Đọc ghi bảng nào, khóa gì, tính tiền ra sao? | `createRental` |

Khi sửa giá hiển thị, chúng ta tìm hàm định dạng tiền. Khi đổi giá thuê gốc, chúng ta sửa loại xe. Khi thay quy tắc làm tròn ngày, phải sửa cả dự toán trên React lẫn cách chốt giá trong service. Ba thay đổi nhìn giống nhau trên màn hình nhưng có phạm vi khác nhau.

<a id="bai-03"></a>

## 03. Chuẩn bị môi trường và chạy bản của nhóm

Cần Git, Node.js 24 kèm npm, MySQL 8, công cụ chạy SQL như Workbench và VS Code. Máy phát triển dùng PowerShell. Trước khi cài, kiểm tra `node -v`, `npm -v`, `git --version`. Trong MySQL chạy `SELECT VERSION(), @@port, @@session.time_zone;` để biết đang dùng máy chủ nào.

**Cách nhanh để có bản tham chiếu.** Chạy từ nơi muốn lưu repository. Nếu đã có source thì mở thẳng thư mục gốc.

```powershell
git clone https://github.com/dinhtrung070-hash/Webdatxemaycuoiki.git
Set-Location Webdatxemaycuoiki
Set-Location server
npm ci
if (!(Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Dán chuỗi vừa sinh vào `SESSION_SECRET` trong `server/.env` trên máy của mình. Điền đúng tài khoản MySQL. Không gửi file này lên Git. Các biến cần có được minh họa dưới đây.

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=rong_app
DB_PASSWORD=
DB_NAME=rong
SESSION_SECRET=
```

`rong_app` là tên ví dụ, hãy thay bằng tài khoản MySQL được cấp quyền trên schema của nhóm. Làm bước tạo bảng và nhập xe ở chương 08 trước khi chạy server. Mở hai terminal tại thư mục gốc.

```powershell
# Terminal A
Set-Location server
npm run dev
```

```powershell
# Terminal B
Set-Location client
npm ci
npm run dev
```

Mở [trang chủ](http://localhost:5173/) và [thông báo của Express](http://localhost:5000/). Trang Express trả thông báo khởi động. Để kiểm tra cả truy vấn MySQL và proxy, mở [danh sách xe](http://localhost:5173/api/vehicles). Dùng cùng hostname localhost trong suốt buổi học. Lệnh `npm ci` cài theo lockfile. Trong thư mục đã có dự án, không chạy lệnh khởi tạo Vite lần nữa.

<a id="bai-04"></a>

## 04. Tạo frontend từ thư mục trống

Nếu tự dựng lại, tạo một thư mục học riêng. Các lệnh này thay cho bước clone, không chạy chồng lên bản nhóm.

```powershell
New-Item -ItemType Directory RongThucHanh
Set-Location RongThucHanh
npm create vite@latest client -- --template react
Set-Location client
npm install
npm install react-router lucide-react @fontsource/be-vietnam-pro
npm run dev
```

Template mới có thể khác phiên bản của nhóm. Muốn khớp chính xác, sao chép `client/package.json` và `client/package-lock.json` từ bản nhóm rồi chạy `npm ci`. Chép `client/src/assets/images` và `client/public/vehiclesdatabase` để có cùng ảnh. Thư mục `src` dùng import để Vite xử lý tài nguyên. File trong `public` được truy cập từ gốc URL, chẳng hạn `/vehiclesdatabase/Honda Vision 110.jpg`. Không đặt tài liệu nội bộ ở đây.

**Từ trang HTML đến React.** Trình duyệt tải `index.html`, tìm phần tử có id `root` rồi chạy module `main.jsx`. `createRoot` quản lý cây giao diện trong phần tử đó. `BrowserRouter` cung cấp vị trí và lịch sử cho các component con. `StrictMode` giúp phát hiện việc dùng effect thiếu dọn dẹp trong môi trường phát triển.

**[client/index.html](client/index.html)**

<details>
<summary>Mở mã nguồn · index.html</summary>

```html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Rong - Thuê xe máy</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

</details>

**[client/src/main.jsx](client/src/main.jsx)**

<details>
<summary>Mở mã nguồn · main.jsx</summary>

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
)
```

</details>

**[client/vite.config.js](client/vite.config.js)**

<details>
<summary>Mở mã nguồn · vite.config.js</summary>

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    plugins: [react()],

    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:5000',
                changeOrigin: true
            }
        }
    }
})
```

</details>

Khi bắt đầu, có thể dùng phiên bản tối thiểu sau trong `client/src/App.jsx`. Đây là bước dựng khung thật. Ta sẽ thay nội dung bằng các trang khi chúng sẵn sàng.

```jsx
import './App.css'

export default function App() {
    return <main className="container"><h1>Rong.</h1></main>
}
```

**Mốc hoàn thành.** Đổi tiêu đề rồi lưu. Vite cập nhật nội dung trong trình duyệt. Kiểm tra tab Elements để tìm `#root > main`.

<a id="bai-05"></a>

## 05. Đọc React qua một thẻ xe

Mở `VehicleCard.jsx`. Chúng ta đã biết HTML nên hãy bắt đầu từ nét quen thuộc nhất là nút bấm.

```jsx
const [open, setOpen] = useState(false)
```

`useState` trả một cặp. `open` là giá trị ở lần render hiện tại, `setOpen` yêu cầu React cập nhật giá trị cho lần sau. Mỗi thẻ có trạng thái riêng. Đặt khai báo này ở đầu component, trước bất kỳ nhánh return sớm nào.

```jsx
<button type="button" onClick={() => setOpen(prev => !prev)}>
    {open ? 'Thu gọn' : 'Xem xe'}
</button>
```

- `className` tương ứng thuộc tính HTML `class`. Dấu ngoặc nhọn chuyển vào biểu thức JavaScript. `onClick` nhận một hàm để React gọi khi người dùng bấm.
- `{ vehicle, days }` tách hai thuộc tính từ props. Component cha chọn xe và số ngày. Thẻ con chỉ đọc chúng. Khi `days > 0`, thẻ hiển thị tổng dự tính và link chi tiết.
- `open && (...)` chỉ render phần mô tả khi mở. Dấu `?.` cho phép đọc thuộc tính có thể thiếu và `??` chọn giá trị dự phòng khi gặp null hoặc undefined.
- Khi cha chạy `visible.map(vehicle => <VehicleCard key={vehicle.code} vehicle={vehicle} />)`, mã xe giúp React giữ đúng trạng thái sau sắp xếp. Dùng vị trí trong mảng có thể khiến thẻ khác nhận trạng thái đang mở.

**[client/src/components/VehicleCard/VehicleCard.jsx](client/src/components/VehicleCard/VehicleCard.jsx)**

<details>
<summary>Mở mã nguồn · VehicleCard.jsx</summary>

```jsx
import { useState } from 'react'
import './VehicleCard.css'
import { Link, useLocation } from 'react-router'

function VehicleCard({ vehicle, days }) {
    const [open, setOpen] = useState(false)
    const isResult = days > 0

    const { search } = useLocation()

    return (
        <article
            className={isResult
                ? 'vehicle-card result-card'
                : 'vehicle-card'
            }
        >

            {/* Hình ảnh xe */}
            <img
                src={vehicle.image}
                alt={vehicle.name}
                loading="lazy"
            />

            {/* Thông tin xe */}
            <div className="vehicle-info">

                {/* Tên xe */}
                <h3>{vehicle.name}</h3>

                {/* Thông số xe */}
                <p>
                    {vehicle.type} · {vehicle.cc} cc
                    {isResult && ` · ${vehicle.code}`}
                </p>

                {/* Mã xe và biển số trên trang chủ */}
                {!isResult && (
                    <p>
                        {vehicle.code} · {vehicle.plate}
                    </p>
                )}

                {/* Giá thuê */}
                <div className="vehicle-price">

                    <div>

                        <strong>
                            {vehicle.dailyPrice.toLocaleString('vi-VN')} đ/ngày
                        </strong>

                        {/* Tổng tiền thuê */}
                        {isResult && (
                            <p>
                                {(vehicle.dailyPrice * days).toLocaleString('vi-VN')} đ
                                {' / '}
                                {days} ngày
                            </p>
                        )}

                    </div>

                    {/* Biển số trên trang kết quả */}
                    {isResult && (
                        <div className="vehicle-plate">

                            <span>Biển số</span>

                            <b>{vehicle.plate}</b>

                        </div>
                    )}

                    {/* Nút xem chi tiết */}
                    {isResult ? (

                        <Link
                            className="card-action"
                            to={`/xe/${vehicle.code}${search}`}
                        >
                            Xem chi tiết
                        </Link>

                    ) : (

                        <button
                            className="card-action"
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpen(prev => !prev)}
                        >
                            {open ? 'Thu gọn' : 'Xem xe'}
                        </button>

                    )}

                </div>
                {/* Thông tin mở rộng */}
                {open && (
                    <div className="vehicle-extra">

                        <p>{vehicle.description}</p>

                        <p>
                            Đã đi {vehicle.km.toLocaleString('vi-VN')} km
                        </p>

                    </div>
                )}

            </div>

        </article>
    )
}

export default VehicleCard
```

</details>

**Đọc từ cuối lên.** Tìm đoạn hiển thị `vehicle.description`, lần ngược đến `open`, rồi đến nút cập nhật. Cuối cùng tìm trong `Home.jsx` nơi truyền `vehicle`. Đây là cách lần ra nguồn một chi tiết trên giao diện.

<a id="bai-06"></a>

## 06. Đặt nền CSS và chia bố cục

Tạo `client/src/index.css` để dùng chung font, biến màu, kích thước và reset. `App.css` xử lý bố cục toàn trang. CSS riêng đặt cạnh component, ví dụ `Header.jsx` import `./Header.css`. Đây là CSS thông thường nên selector quá rộng có thể tác động sang trang khác.

[client/src/index.css](client/src/index.css)

```css
:root {
    --color-primary: #C9562B;
    --color-primary-hover: #AD4520;
    --color-secondary: #24473B;

    --color-background: #FAF9F7;
    --color-white: #FFFFFF;

    --color-text: #171717;
    --color-text-light: #666666;

    --color-border: #E8E5E0;

    --container-width: 1200px;
    --border-radius: 12px;
}

.container {
    width: 100%;
    max-width: var(--container-width);
    margin: 0 auto;
    padding: 0 24px;
}
```
[client/src/App.css](client/src/App.css)

```css
#root {
    min-height: 100vh;
    min-height: 100dvh;

    display: flex;
    flex-direction: column;
}

#root > .site-footer {
    margin-top: auto;
}
```
[client/src/pages/Home/Home.css](client/src/pages/Home/Home.css)

```css
.hero {
    position: relative;
    background: var(--color-secondary);
    color: var(--color-white);
}

.hero h1 {
    margin: 8px 0 14px;

    font-size: clamp(28px, 3.1vw, 46px);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.04em;
}
```
[client/src/pages/SearchResults/SearchResults.css](client/src/pages/SearchResults/SearchResults.css)

```css
.results-layout {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 22px;

    align-items: start;

    margin-top: 22px;
}

.search-results .vehicle-grid {
    grid-template-columns: repeat(
        auto-fill,
        minmax(min(100%, 265px), 1fr)
    );
}
```

`box-sizing: border-box` tính cả padding và viền trong chiều rộng. `max-width` và margin tự động căn giữa nội dung. `100dvh` lấy chiều cao vùng nhìn hiện tại. Khi danh sách xe trống, flex theo cột và `margin-top: auto` dồn phần trống lên trên footer. Khi danh sách dài, footer đi theo cuối tài liệu. `clamp` đặt cỡ chữ tối thiểu, linh hoạt và tối đa. Grid chia các cột lớn, Flexbox căn các nút trên một hàng.

**Thử ngay.** Trong DevTools đổi chiều rộng từ 1366 xuống 390 px. Kiểm tra lề hai bên, nút đăng nhập, phần ngày giờ và bảng nhân viên. Chỉ xem bảng có cuộn trong vùng riêng hay toàn bộ trang bị kéo ngang.

<a id="bai-07"></a>

## 07. Dựng header, footer và điều hướng

Tạo Header và Footer trước. Khi thêm React Router, dùng `Link` cho liên kết trong ứng dụng, `useNavigate` sau một hành động thành công và `Navigate` để diễn đạt chuyển hướng ngay trong JSX. Ví dụ rút gọn khi đã tạo trang chủ và chi tiết xe:

```jsx
<Routes>
    <Route path="/" element={<Home vehicles={vehicles} />} />
    <Route path="/xe/:code" element={<VehicleDetail account={renter} />} />
</Routes>
```

Trong `/xe/XE-001?pickup=...`, `useParams()` trả mã xe từ phần đường dẫn. `useSearchParams()` đọc điều kiện người dùng có thể thay đổi. Phần `#` trên trang chủ đánh dấu khu vực cần cuộn tới. Đổi thứ tự ngày giờ sẽ không thay đổi danh tính chiếc xe.

**[client/src/components/Header/Header.jsx](client/src/components/Header/Header.jsx)**

<details>
<summary>Mở mã nguồn · Header.jsx</summary>

```jsx
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router'
import AccountMenu from './AccountMenu'
import './Header.css'

function Header({ account, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false)
    function closeMenu() {
        setMenuOpen(false)
    }
    return (
        <header className="header">
            <div className="container header-container">

                {/* Logo */}
                <Link to="/" className="header-logo" onClick={closeMenu}>
                    Rong<span>.</span>
                </Link>

                {/* Menu điều hướng */}
                <nav
                    id="main-menu"
                    className={`header-nav ${menuOpen ? 'active' : ''}`}
                >
                    <Link to="/#thue-xe" onClick={closeMenu}>
                        Thuê xe
                    </Link>
                    <Link to="/#bang-gia" onClick={closeMenu}>
                        Bảng giá
                    </Link>
                    <Link to="/#cach-thue" onClick={closeMenu}>
                        Cách thuê
                    </Link>
                    <Link to="/#cua-hang" onClick={closeMenu}>
                        Cửa hàng
                    </Link>
                    <Link to="/#hoi-dap" onClick={closeMenu}>
                        Hỏi đáp
                    </Link>
                </nav>

                {/* Khu vực tài khoản */}
                <div className="header-actions">

                    {account ? (

                        <AccountMenu
                            account={account}
                            onLogout={onLogout}
                            closeMenu={closeMenu}
                        />

                    ) : (

                        <>

                            <Link
                                to="/dang-nhap"
                                className="login-btn"
                                onClick={closeMenu}
                            >
                                Đăng nhập
                            </Link>

                            <Link
                                to="/dang-ky"
                                className="register-btn"
                                onClick={closeMenu}
                            >
                                Đăng ký
                            </Link>

                        </>

                    )}

                </div>

                {/* Menu trên điện thoại */}
                <button
                    type="button"
                    className="menu-toggle"
                    aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
                    aria-expanded={menuOpen}
                    aria-controls="main-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>
        </header>
    )
}

export default Header
```

</details>

**[client/src/components/Header/AccountMenu.jsx](client/src/components/Header/AccountMenu.jsx)**

<details>
<summary>Mở mã nguồn · AccountMenu.jsx</summary>

```jsx
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import {
    ChevronDown,
    UserRound,
    CalendarDays,
    LogOut
} from 'lucide-react'

export default function AccountMenu({ account, closeMenu, onLogout }) {

    // Trạng thái dropdown
    const [open, setOpen] = useState(false)

    // Tham chiếu đến vùng menu và nút avatar
    const box = useRef(null)

    const trigger = useRef(null)

    // Mở hoặc đóng dropdown
    function toggle() {

        closeMenu()

        setOpen(prev => !prev)
    }

    // Đóng dropdown
    function close() {

        setOpen(false)
    }

    // Xử lý khi nhấn ra ngoài và nhấn Esc
    useEffect(() => {

        if (!open) return

        function outside(e) {

            if (!box.current?.contains(e.target)) {
                setOpen(false)
            }
        }

        function escape(e) {

            if (e.key === 'Escape') {

                setOpen(false)

                trigger.current?.focus()
            }
        }

        document.addEventListener('pointerdown', outside)
        document.addEventListener('focusin', outside)
        document.addEventListener('keydown', escape)

        return () => {

            document.removeEventListener('pointerdown', outside)
            document.removeEventListener('focusin', outside)
            document.removeEventListener('keydown', escape)

        }

    }, [open])

    return (
        <div className="account-menu" ref={box}>

            {/* Nút tài khoản */}
            <button
                ref={trigger}
                type="button"
                className="header-account"
                aria-label={`Tài khoản của ${account.name}`}
                aria-expanded={open}
                onClick={toggle}
            >

                <span className="account-avatar">
                    {account.initials}
                </span>

                <span className="account-name">
                    {account.name}
                </span>

                <ChevronDown
                    size={18}
                    aria-hidden="true"
                />

            </button>

            {/* Dropdown */}
            {open && (

                <nav
                    className="account-dropdown"
                    aria-label="Menu tài khoản"
                >

                    {account.role === 'staff' ? (
                        <Link to="/nhan-vien" onClick={close}>Quản lý cửa hàng</Link>
                    ) : (
                        <>
                            <Link to="/ho-so" onClick={close}>
                                <UserRound size={18} /> Hồ sơ cá nhân
                            </Link>
                            <Link to="/luot-thue" onClick={close}>
                                <CalendarDays size={18} /> Lượt thuê của tôi
                            </Link>
                        </>
                    )}
                    <button type="button" className="logout-btn" onClick={onLogout}>
                        <LogOut size={18} /> Đăng xuất
                    </button>
                </nav>

            )}

        </div>
    )
}
```

</details>

**[client/src/components/Footer/Footer.jsx](client/src/components/Footer/Footer.jsx)**

<details>
<summary>Mở mã nguồn · Footer.jsx</summary>

```jsx
import './Footer.css'
import { Link } from 'react-router'
const currentYear = new Date().getFullYear()
export default function Footer() {
    return (
        <footer className="site-footer">

            <div className="container">

                <div className="footer-grid">

                    {/* Logo */}
                    <div>
                        <Link to="/" className="footer-logo">
                            Rong<span>.</span>
                        </Link>
                        <p>Thuê xe rõ ràng. Đi lại chủ động.</p>
                    </div>

                    {/* Khám phá */}
                    <nav aria-label="Khám phá">
                        <h3>Khám phá</h3>

                        <Link to="#thue-xe">Thuê xe</Link>
                        <Link to="#bang-gia">Bảng giá</Link>
                        <Link to="#cua-hang">Cửa hàng</Link>
                    </nav>

                    {/* Hướng dẫn */}
                    <nav aria-label="Hướng dẫn">
                        <h3>Hướng dẫn</h3>

                        <Link to="#cach-thue">Cách thuê</Link>
                        <Link to="#hoi-dap">Hỏi đáp</Link>
                    </nav>

                    {/* Tài khoản */}
                    <nav aria-label="Tài khoản">
                        <h3>Tài khoản</h3>

                        <Link to="/dang-nhap">Đăng nhập</Link>
                        <Link to="/dang-ky">Đăng ký</Link>

                        <Link to="/luot-thue"> Lượt thuê của tôi </Link>
                    </nav>

                </div>

                {/* Bản quyền */}
                <div className="footer-bottom">
                    <span>© {currentYear} Rong.</span>

                    <span>Điều khoản sử dụng</span>
                </div>

            </div>

        </footer>
    )
}
```

</details>

Menu tài khoản dùng `useRef` để tham chiếu phần tử thật. Khi mở menu, đọc cách effect gắn sự kiện và gỡ nó khi đóng. Hãy mở bằng bàn phím, nhấn Escape, kiểm tra điểm focus. Chưa đăng nhập thì hiển thị liên kết đăng nhập và đăng ký. Khi nhận tài khoản, header hiển thị tên và gọi callback đăng xuất do App truyền xuống.

**Mốc thực hành.** Vẽ khung trang chủ trước, giữ thanh điều hướng ở ngoài `Routes` để không chép header vào nhiều trang. Khu nhân viên có layout riêng. File App hoàn chỉnh nằm ở chương 13, sau khi chúng ta hiểu cách lấy xe và xác thực.

<a id="bai-08"></a>

## 08. Thiết kế MySQL trước khi đổ xe lên trang chủ

Mở MySQL Workbench bằng kết nối dành cho học tập. Trên máy mới, chạy toàn bộ `database/schema.sql` trước, sau đó chạy toàn bộ `database/seed_30.sql` **trong cùng một phiên cho các câu lệnh của file seed**. Hai file dùng schema `rong`. Nếu máy đang có dữ liệu cần giữ, dùng máy chủ riêng hoặc đổi tên database ở cả hai file và `DB_NAME` của bản thực hành. Không xóa bảng đang dùng để làm lại bài.

```mermaid
erDiagram
    vehicle_types ||--o{ vehicles : phan_loai
    vehicles ||--o{ vehicle_images : co_anh
    vehicles ||--o{ rentals : duoc_dat
    users ||--o{ rentals : khach_dat
    rentals ||--o{ rental_inspections : ghi_nhan
    users ||--o{ rental_inspections : nhan_vien_lap
```

| Bảng | Một dòng đại diện cho | Điều cần hiểu |
|---|---|---|
| `users` | Một tài khoản | Điện thoại là chuỗi để giữ số 0 đầu. UNIQUE ngăn đăng ký trùng. Vai trò quyết định nghiệp vụ. |
| `vehicle_types` | Một mẫu xe | Tên, hãng, loại, cc, giá hiện hành và mô tả dùng chung cho nhiều chiếc. |
| `vehicles` | Một chiếc cụ thể | `type_id` liên kết mẫu. Mã xe, biển số, số km và trạng thái thuộc chiếc xe. |
| `vehicle_images` | Một ảnh của một xe | `sort_order=1` là bìa. Một xe có tối đa năm vị trí, mỗi vị trí chỉ xuất hiện một lần. |
| `rentals` | Một lần đặt | Lưu giá mỗi ngày và số ngày lúc chốt để giữ lịch sử khi cửa hàng thay giá. |
| `rental_inspections` | Một biên bản của một nhân viên | UNIQUE trên cặp lượt thuê và loại biên bản giới hạn mỗi lượt tối đa một lần giao và một lần trả. |
| `sessions` | Một phiên đăng nhập | Kho phiên MySQL tự tạo lúc server khởi động. Kiểm tra cấu hình ở chương 12. |

**Cách đọc lược đồ.** PRIMARY KEY giúp định danh duy nhất. FOREIGN KEY bảo đảm xe tham chiếu một loại xe có thật. CHECK chặn ngày trả không sau ngày nhận và tổng tiền trái công thức. Chỉ mục `idx_vehicle_schedule` hỗ trợ tra lịch theo xe và trạng thái. Chỉ mục này không tự phát hiện hai khoảng thời gian giao nhau.

**[database/schema.sql](database/schema.sql)**

<details>
<summary>Mở mã nguồn · schema.sql</summary>

```sql
CREATE DATABASE IF NOT EXISTS rong CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rong;
SET NAMES utf8mb4;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('customer','staff') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'customer',
  `license_number` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `license_class` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `license_date` date DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicle_types` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(70) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brand` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('Xe số','Xe tay ga','Xe côn tay') COLLATE utf8mb4_unicode_ci NOT NULL,
  `cc` smallint unsigned NOT NULL,
  `daily_price` int unsigned NOT NULL,
  `description` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  CONSTRAINT `vehicle_types_chk_1` CHECK ((`cc` between 1 and 9999)),
  CONSTRAINT `vehicle_types_chk_2` CHECK ((`daily_price` between 1 and 99999999))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicles` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `plate` varchar(18) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_id` int unsigned NOT NULL,
  `km` int unsigned NOT NULL DEFAULT '0',
  `status` enum('ready','service') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ready',
  `note` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  UNIQUE KEY `plate` (`plate`),
  KEY `fk_vehicles_type` (`type_id`),
  CONSTRAINT `fk_vehicles_type` FOREIGN KEY (`type_id`) REFERENCES `vehicle_types` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicle_images` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `vehicle_id` int unsigned NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` tinyint unsigned NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `vehicle_id` (`vehicle_id`,`sort_order`),
  CONSTRAINT `fk_images_vehicle` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `vehicle_images_chk_1` CHECK ((`sort_order` between 1 and 5))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rentals` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `rental_code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_id` int unsigned NOT NULL,
  `vehicle_id` int unsigned NOT NULL,
  `pickup_time` datetime NOT NULL,
  `dropoff_time` datetime NOT NULL,
  `pickup_location` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` varchar(300) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `daily_price` int unsigned NOT NULL,
  `rental_days` int unsigned NOT NULL,
  `total_amount` bigint unsigned NOT NULL,
  `status` enum('pending','active','completed','cancelled') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `cancelled_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `rental_code` (`rental_code`),
  KEY `fk_rentals_customer` (`customer_id`),
  KEY `idx_vehicle_schedule` (`vehicle_id`,`status`,`pickup_time`,`dropoff_time`),
  CONSTRAINT `fk_rentals_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_rentals_vehicle` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `rentals_chk_1` CHECK ((`dropoff_time` > `pickup_time`)),
  CONSTRAINT `rentals_chk_2` CHECK ((`daily_price` > 0)),
  CONSTRAINT `rentals_chk_3` CHECK ((`rental_days` > 0)),
  CONSTRAINT `rentals_chk_4` CHECK ((`total_amount` = (`rental_days` * `daily_price`)))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rental_inspections` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `rental_id` int unsigned NOT NULL,
  `staff_id` int unsigned NOT NULL,
  `inspection_type` enum('handover','return') COLLATE utf8mb4_unicode_ci NOT NULL,
  `inspection_time` datetime NOT NULL,
  `km` int unsigned NOT NULL,
  `vehicle_condition` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `needs_maintenance` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `rental_id` (`rental_id`,`inspection_type`),
  KEY `fk_inspections_staff` (`staff_id`),
  CONSTRAINT `fk_inspections_rental` FOREIGN KEY (`rental_id`) REFERENCES `rentals` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_inspections_staff` FOREIGN KEY (`staff_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

</details>

**Tại sao seed dùng bảng tạm?** Bảng `rong_import_30` gom thông tin mỗi xe thành một dòng thuận tiện đối chiếu. Các lệnh INSERT lần lượt tạo loại, xe và ảnh, dùng JOIN theo tên hoặc biển số để tìm khóa số thực tế. Bước cuối kiểm tra 30 dòng và quyết định commit hay rollback. Kết quả còn phụ thuộc dữ liệu cũ. Không dùng seed để ghi đè những thay đổi giá của cửa hàng.

**[database/seed_30.sql](database/seed_30.sql)**

<details>
<summary>Mở mã nguồn · seed_30.sql</summary>

```sql
-- Rong | 30 xe, mỗi xe có một ảnh đại diện. Chạy toàn bộ trong một tab riêng.
USE rong;
SET NAMES utf8mb4;
DROP TEMPORARY TABLE IF EXISTS rong_import_30;
CREATE TEMPORARY TABLE rong_import_30 (
    name VARCHAR(70) PRIMARY KEY, brand VARCHAR(30), kind VARCHAR(20),
    cc INT, price INT, description VARCHAR(500), original_code VARCHAR(10) UNIQUE,
    plate VARCHAR(18) UNIQUE, km INT, photo VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO rong_import_30
(name, brand, kind, cc, price, description, original_code, plate, km, photo)
VALUES
('Honda Vision 110', 'Honda', 'Xe tay ga', 110, 130000, 'Xe nhỏ gọn, tiết kiệm xăng, phù hợp đi phố', 'XE-001', '29-B1 238.56', 8500, '/vehiclesdatabase/Honda Vision 110.jpg'),
('Honda SH 160i', 'Honda', 'Xe tay ga', 160, 300000, 'Xe tay ga cao cấp, thiết kế sang trọng', 'XE-002', '29-A1 123.45', 5000, '/vehiclesdatabase/Honda SH 160i.jpg'),
('Honda Air Blade 125', 'Honda', 'Xe tay ga', 125, 170000, 'Thiết kế thể thao, vận hành linh hoạt', 'XE-003', '29-C1 672.81', 12400, '/vehiclesdatabase/Honda Air Blade 125.jpg'),
('Yamaha Janus 125', 'Yamaha', 'Xe tay ga', 125, 140000, 'Kiểu dáng trẻ trung, nhẹ nhàng, dễ điều khiển', 'XE-004', '29-D1 345.92', 6300, '/vehiclesdatabase/Yamaha Janus 125.jpg'),
('Yamaha NVX 155', 'Yamaha', 'Xe tay ga', 155, 220000, 'Xe tay ga thể thao, động cơ mạnh mẽ', 'XE-005', '29-E1 892.14', 9800, '/vehiclesdatabase/Yamaha NVX 155.jpg'),
('Piaggio Liberty 125', 'Piaggio', 'Xe tay ga', 125, 230000, 'Thiết kế thanh lịch, bánh xe kích thước lớn', 'XE-006', '29-F1 461.73', 7200, '/vehiclesdatabase/Piaggio Liberty 125.jpg'),
('Vespa Primavera 125', 'Vespa', 'Xe tay ga', 125, 280000, 'Xe phong cách cổ điển Ý, thời trang', 'XE-007', '29-G1 567.28', 4600, '/vehiclesdatabase/Vespa Primavera 125.jpg'),
('Vespa GTS SuperTech 300', 'Vespa', 'Xe tay ga', 300, 550000, 'Xe tay ga cao cấp, phong cách Grand Tourer', 'XE-008', '29-A2 781.32', 3900, '/vehiclesdatabase/Vespa GTS SuperTech 300.jpg'),
('Honda ADV350', 'Honda', 'Xe tay ga', 350, 600000, 'Xe tay ga adventure, phù hợp đi đường dài', 'XE-009', '29-A2 482.69', 11200, '/vehiclesdatabase/Honda ADV350.jpg'),
('Kymco Like 50Fi', 'Kymco', 'Xe tay ga', 50, 100000, 'Xe tay ga cỡ nhỏ với phong cách hoài cổ', 'XE-010', '29-AA 625.19', 3200, '/vehiclesdatabase/Kymco Like 50Fi.jpg'),
('Honda Wave Alpha 110', 'Honda', 'Xe số', 110, 90000, 'Xe số phổ thông, bền bỉ và tiết kiệm xăng', 'XE-011', '29-H1 321.87', 18500, '/vehiclesdatabase/Honda Wave Alpha 110.jpg'),
('Honda Wave RSX 110', 'Honda', 'Xe số', 110, 100000, 'Thiết kế thể thao, phù hợp đi lại hằng ngày', 'XE-012', '29-K1 746.25', 14200, '/vehiclesdatabase/Honda Wave RSX 110.jpg'),
('Honda Future 125 FI', 'Honda', 'Xe số', 125, 130000, 'Xe số cao cấp, vận hành êm ái', 'XE-013', '29-L1 159.68', 10800, '/vehiclesdatabase/Honda Future 125 FI.jpg'),
('Honda Super Cub C125', 'Honda', 'Xe số', 125, 250000, 'Xe số cao cấp mang phong cách cổ điển', 'XE-014', '29-M1 913.54', 4200, '/vehiclesdatabase/Honda Super Cub C125.jpg'),
('Yamaha Sirius 110', 'Yamaha', 'Xe số', 110, 90000, 'Xe số nhỏ gọn, linh hoạt trong đô thị', 'XE-015', '29-N1 284.73', 21500, '/vehiclesdatabase/Yamaha Sirius 110.jpg'),
('Yamaha Jupiter Finn 115', 'Yamaha', 'Xe số', 115, 110000, 'Xe số thực dụng, phù hợp di chuyển hằng ngày', 'XE-016', '29-P1 651.39', 8700, '/vehiclesdatabase/Yamaha Jupiter Finn 115.jpg'),
('Yamaha PG-1', 'Yamaha', 'Xe số', 115, 160000, 'Xe số phong cách dã ngoại, dáng xe cá tính', 'XE-017', '29-S1 438.91', 5600, '/vehiclesdatabase/Yamaha PG-1.jpg'),
('Suzuki Viva 115 FI', 'Suzuki', 'Xe số', 115, 90000, 'Xe số tiết kiệm nhiên liệu, kiểu dáng đơn giản', 'XE-018', '29-T1 729.46', 24800, '/vehiclesdatabase/Suzuki Viva 115 FI.jpg'),
('Suzuki Smash 110', 'Suzuki', 'Xe số', 110, 80000, 'Xe số bình dân, thiết kế gọn nhẹ', 'XE-019', '29-U1 385.62', 27300, '/vehiclesdatabase/Suzuki Smash 110.jpg'),
('SYM Elegant 50', 'SYM', 'Xe số', 50, 80000, 'Xe số phân khối nhỏ, dễ sử dụng', 'XE-020', '29-AA 852.41', 6800, '/vehiclesdatabase/SYM Elegant 50.jpg'),
('Honda Winner X 150', 'Honda', 'Xe côn tay', 150, 180000, 'Xe côn tay thể thao, hộp số 6 cấp', 'XE-021', '29-V1 583.26', 13500, '/vehiclesdatabase/Honda Winner X 150.jpg'),
('Yamaha Exciter 155 VVA', 'Yamaha', 'Xe côn tay', 155, 200000, 'Thiết kế thể thao, khả năng tăng tốc tốt', 'XE-022', '29-X1 912.47', 9600, '/vehiclesdatabase/Yamaha Exciter 155 VVA.jpg'),
('Suzuki Raider R150 FI', 'Suzuki', 'Xe côn tay', 150, 190000, 'Xe côn tay dáng Hyper Underbone, nhỏ gọn', 'XE-023', '29-Y1 674.83', 15600, '/vehiclesdatabase/Suzuki Raider R150 FI.jpg'),
('Yamaha YZF-R15 V4', 'Yamaha', 'Xe côn tay', 155, 320000, 'Sportbike cỡ nhỏ, thiết kế lấy cảm hứng từ xe đua', 'XE-024', '29-Z1 247.95', 7800, '/vehiclesdatabase/Yamaha YZF-R15 V4.jpg'),
('Royal Enfield Classic 350', 'Royal Enfield', 'Xe côn tay', 350, 450000, 'Mô tô cổ điển với thiết kế hoài cổ', 'XE-025', '29-A2 356.82', 6400, '/vehiclesdatabase/Royal Enfield Classic 350.jpg'),
('KTM 390 Duke', 'KTM', 'Xe côn tay', 390, 550000, 'Naked bike phong cách góc cạnh và thể thao', 'XE-026', '29-A2 741.56', 8200, '/vehiclesdatabase/KTM 390 Duke.jpg'),
('Kawasaki Ninja 400', 'Kawasaki', 'Xe côn tay', 400, 650000, 'Sportbike phân khối lớn, thiết kế khí động học', 'XE-027', '29-A2 268.94', 10500, '/vehiclesdatabase/Kawasaki Ninja 400.jpg'),
('Honda Rebel 500', 'Honda', 'Xe côn tay', 500, 750000, 'Mô tô cruiser, yên thấp, phong cách cổ điển', 'XE-028', '29-A2 893.17', 12300, '/vehiclesdatabase/Honda Rebel 500.jpg'),
('Kawasaki Z650', 'Kawasaki', 'Xe côn tay', 650, 900000, 'Naked bike phân khối lớn, kiểu dáng mạnh mẽ', 'XE-029', '29-A2 517.63', 9100, '/vehiclesdatabase/Kawasaki Z650.jpg'),
('BMW R 1250 GS', 'BMW', 'Xe côn tay', 1250, 2000000, 'Mô tô adventure cao cấp, chuyên đi đường dài', 'XE-030', '29-A2 936.48', 16800, '/vehiclesdatabase/BMW R 1250 GS.jpg');

START TRANSACTION;

INSERT INTO vehicle_types (name,brand,type,cc,daily_price,description)
SELECT s.name,s.brand,s.kind,s.cc,s.price,s.description
FROM rong_import_30 s LEFT JOIN vehicle_types t ON t.name=s.name
WHERE t.id IS NULL ORDER BY s.original_code;

INSERT INTO vehicles(code,plate,type_id,km)
SELECT s.original_code,s.plate,t.id,s.km
FROM rong_import_30 s JOIN vehicle_types t ON t.name=s.name
LEFT JOIN vehicles v ON v.plate=s.plate
WHERE v.id IS NULL ORDER BY s.original_code;

INSERT INTO vehicle_images(vehicle_id,image_url,sort_order)
SELECT v.id,s.photo,1
FROM rong_import_30 s JOIN vehicles v ON v.plate=s.plate
LEFT JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1
WHERE i.id IS NULL;

SELECT COUNT(*) INTO @matched
FROM rong_import_30 s
JOIN vehicle_types t ON t.name=s.name AND t.brand=s.brand AND t.cc=s.cc
    AND t.type=s.kind AND t.daily_price=s.price AND t.description=s.description
JOIN vehicles v ON v.type_id=t.id AND v.plate=s.plate AND v.code=s.original_code AND v.km>=s.km
JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1 AND BINARY i.image_url=BINARY s.photo;

SET @decision=IF(@matched=30,'COMMIT','ROLLBACK');
PREPARE rong_finish FROM @decision;
EXECUTE rong_finish;
DEALLOCATE PREPARE rong_finish;
SELECT @decision AS ket_qua, @matched AS so_xe_khop;
SELECT s.original_code AS ma_word,v.code AS ma_mysql,t.name,t.type,v.plate,v.km,t.daily_price,i.image_url
FROM rong_import_30 s LEFT JOIN vehicles v ON v.plate=s.plate
LEFT JOIN vehicle_types t ON t.id=v.type_id
LEFT JOIN vehicle_images i ON i.vehicle_id=v.id AND i.sort_order=1
ORDER BY s.original_code;
```

</details>

```sql
USE rong;
SELECT COUNT(*) AS so_xe FROM vehicles;
SELECT v.id, v.code, v.plate, t.name, t.daily_price, i.image_url
FROM vehicles v
JOIN vehicle_types t ON t.id = v.type_id
LEFT JOIN vehicle_images i ON i.vehicle_id = v.id AND i.sort_order = 1
WHERE v.code = 'XE-001';
```

Khi nhập vào schema mới, hãy tìm 30 xe, XE-001 giá 130000 và đường dẫn bìa. Con số 30 chỉ mô tả bộ khởi tạo. Xe được nhân viên thêm sau đó nằm trong MySQL từng máy. Tên file, khoảng trắng và cách viết hoa trong `image_url` phải trùng ảnh trên ổ đĩa.

<a id="bai-09"></a>

## 09. Khởi tạo Express và kết nối MySQL

Ở thư mục gốc bản tự dựng, chạy phần sau. Nếu dùng bản clone, dùng `npm ci` trong `server` như chương 03.

```powershell
New-Item -ItemType Directory server
Set-Location server
npm init -y
npm pkg set type=module
npm pkg set scripts.dev="nodemon server.js" scripts.start="node server.js"
npm install express cors dotenv mysql2 bcryptjs express-session express-mysql-session sharp
npm install --save-dev nodemon
```

Tạo `server/.env` như chương 03. `type=module` cho phép dùng import và export. Đường dẫn tương đối phía Node có đuôi `.js`. `dotenv/config` đọc biến khi module được nạp. Đặt `.env` ở nơi chạy lệnh server. Không đưa biến kết nối MySQL sang React.

**[server/config/db.js](server/config/db.js)**

<details>
<summary>Mở mã nguồn · db.js</summary>

```js
import mysql from 'mysql2/promise'
import 'dotenv/config'

// Khởi tạo nhóm kết nối MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    charset: 'utf8mb4'
})

export default pool
```

</details>

Pool tái sử dụng kết nối. Một SELECT độc lập dùng `pool.execute(sql, params)`. Cú pháp `const [rows] = await ...` lấy phần tử đầu của kết quả do mysql2 trả về. Câu UPDATE cho đối tượng có `affectedRows`. Dấu `?` đại diện cho giá trị được truyền riêng, tránh ghép chuỗi người dùng nhập vào SQL. Một transaction phải giữ cùng connection cho mọi truy vấn.

**Gắn từng nhóm route.** Đầu tiên thêm `vehicleRoutes` khi viết xong chương 10. Khi đến chương 12, đặt session trước các router cần đọc người dùng. Các dòng import và `app.use` cho hợp đồng và nhân viên được thêm ở chương tương ứng. Đây là file sau khi ghép đủ.

**[server/server.js](server/server.js)**

<details>
<summary>Mở mã nguồn · server.js</summary>

```js
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import vehicleRoutes from './routes/vehicleRoutes.js'
import authRoutes from './routes/authRoutes.js'
import rentalRoutes from './routes/rentalRoutes.js'
import sessionMiddleware from './config/session.js'
import staffRoutes from './routes/staffRoutes.js'
import { fileURLToPath } from 'node:url'

// Khởi tạo Express
const app = express()

const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

// Cho phép nhận dữ liệu ảnh từ form nhân viên
app.use(
    '/api/staff/vehicles',
    express.json({ limit: '5mb' })
)

app.use(express.json())

// Cho phép truy cập ảnh xe
app.use(
    '/api/uploads',
    express.static(
        fileURLToPath(new URL('./uploads/', import.meta.url))
    )
)
// Quản lý phiên đăng nhập
app.use(sessionMiddleware)
// API quản lý xe
app.use('/api/vehicles', vehicleRoutes)
// API tài khoản
app.use('/api/auth', authRoutes)
// API quản lý thuê xe
app.use('/api/rentals', rentalRoutes)
// API dành cho nhân viên
app.use('/api/staff', staffRoutes)

// API kiểm tra server
app.get('/', (req, res) => {
    res.json({
        message: 'Rong Backend đang hoạt động!'
    })
})

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
```

</details>

Một yêu cầu gửi đến `/api/staff/vehicles` đi qua giới hạn JSON 5 MB riêng để chứa ảnh Base64. Middleware JSON chung xử lý các yêu cầu khác. `express.static` ánh xạ URL `/api/uploads` vào thư mục `server/uploads`. `app.listen` lắng nghe cổng cấu hình. Khi chạy dev, đường dẫn tương đối `/api` được Vite chuyển tới Express theo `vite.config.js`.

**Kiểm tra.** Mở Network, so sánh URL người dùng gọi ở cổng 5173 với đường dẫn router Express nhận ở cổng 5000. Một router gắn vào `/api/vehicles` có route con `/` tạo thành `/api/vehicles`.

<a id="bai-10"></a>

## 10. Đưa xe từ MySQL ra API

Chúng ta cần hai truy vấn. Trang chủ cần danh mục xe đang khai thác. Trang kết quả cần những chiếc trống trong một khoảng giờ. Dùng cùng hàm `getAllVehicles`, chỉ ghép thêm điều kiện khi có cả hai mốc.

```sql
AND r.status IN ('pending', 'active')
AND r.pickup_time < ?
AND r.dropoff_time > ?
```

Tham số thứ nhất là **giờ trả mới**, tham số thứ hai là **giờ nhận mới**. Hãy đọc bằng lời. Đơn cũ bắt đầu trước lúc khách mới trả và kết thúc sau lúc khách mới nhận. Nếu điều kiện đúng thì hai khoảng trùng nhau. `NOT EXISTS` giữ lại xe không có dòng trùng. Một xe chưa có ảnh bìa bị bỏ qua bởi INNER JOIN với ảnh.

| Lịch đã lưu | Lịch xin đặt cùng ngày | Trùng? |
|---|---|---|
| 09:00–12:00 | 07:00–09:00 | Không, chạm đúng đầu |
| 09:00–12:00 | 08:00–10:00 | Có |
| 09:00–12:00 | 10:00–11:00 | Có |
| 09:00–12:00 | 08:00–14:00 | Có |
| 09:00–12:00 | 12:00–14:00 | Không, chạm đúng cuối |

**[server/services/vehicleService.js](server/services/vehicleService.js)**

<details>
<summary>Mở mã nguồn · vehicleService.js</summary>

```js
import pool from '../config/db.js'

// Lấy danh sách xe theo thời gian thuê
export async function getAllVehicles(pickup, dropoff) {

    let sql = `
        SELECT
            v.code,
            t.name,
            t.brand,
            t.type,
            t.cc,
            v.plate,
            t.daily_price AS dailyPrice,
            v.km,
            i.image_url AS image,
            t.description

        FROM vehicles v

        JOIN vehicle_types t
            ON t.id = v.type_id

        JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE v.status = 'ready'
    `

    const params = []

    // Loại bỏ xe đã có hợp đồng trùng lịch
    if (pickup && dropoff) {

        sql += `
            AND NOT EXISTS (
                SELECT 1
                FROM rentals r

                WHERE r.vehicle_id = v.id

                AND r.status IN ('pending', 'active')

                AND r.pickup_time < ?
                AND r.dropoff_time > ?
            )
        `

        params.push(dropoff, pickup)
    }

    sql += ` ORDER BY v.code`

    const [rows] = await pool.execute(sql, params)

    return rows
}
// Lấy lịch thuê 12 ngày của một chiếc xe
export async function getVehicleCalendar(code, start) {

    const sql = `
        WITH RECURSIVE days AS (

            SELECT
                CAST(? AS DATE) AS day_date,
                1 AS n

            UNION ALL

            SELECT
                day_date + INTERVAL 1 DAY,
                n + 1

            FROM days
            WHERE n < 12
        )

        SELECT
            DATE_FORMAT(d.day_date, '%Y-%m-%d') AS day,

            EXISTS (
                SELECT 1
                FROM rentals r

                WHERE r.vehicle_id = v.id

                AND r.status IN ('pending', 'active')

                AND r.pickup_time <
                    d.day_date + INTERVAL 1 DAY

                AND r.dropoff_time > d.day_date

            ) AS busy

        FROM days d

        CROSS JOIN vehicles v

        WHERE v.code = ?
        AND v.status = 'ready'

        ORDER BY d.day_date
    `

    const [rows] = await pool.execute(sql, [
        start,
        code
    ])

    return rows.map(row => ({
        day: row.day,
        busy: Boolean(row.busy)
    }))
}
```

</details>

**[server/controllers/vehicleController.js](server/controllers/vehicleController.js)**

<details>
<summary>Mở mã nguồn · vehicleController.js</summary>

```js
import {
    getAllVehicles,
    getVehicleCalendar
} from '../services/vehicleService.js'

// Kiểm tra định dạng ngày giờ
function isValidDateTime(value) {

    if (typeof value !== 'string') {
        return false
    }

    const pattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

    if (!pattern.test(value)) {
        return false
    }

    const date = new Date(value + ':00Z')

    return Number.isFinite(date.getTime())
        && date.toISOString().slice(0, 16) === value
}

// Lấy danh sách xe
export async function getVehicles(req, res) {

    try {

        const { pickup, dropoff } = req.query

        // Kiểm tra khi khách có nhập thời gian
        if (pickup !== undefined || dropoff !== undefined) {

            if (!isValidDateTime(pickup) ||
                !isValidDateTime(dropoff)) {

                return res.status(400).json({
                    success: false,
                    message: 'Ngày giờ nhận hoặc trả xe không hợp lệ.'
                })
            }

            // Giờ Việt Nam
            const start = new Date(pickup + ':00+07:00')
            const end = new Date(dropoff + ':00+07:00')

            if (start.getTime() <= Date.now()) {

                return res.status(400).json({
                    success: false,
                    message: 'Giờ nhận xe phải ở trong tương lai.'
                })
            }

            if (end <= start) {

                return res.status(400).json({
                    success: false,
                    message: 'Giờ trả xe phải sau giờ nhận xe.'
                })
            }
        }

        // Chuyển về định dạng DATETIME của MySQL
        const vehicles = await getAllVehicles(
            pickup?.replace('T', ' '),
            dropoff?.replace('T', ' ')
        )

        return res.status(200).json({
            success: true,
            total: vehicles.length,
            data: vehicles
        })

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Không thể lấy danh sách xe.'
        })
    }
}
// Lấy lịch trống của xe
export async function getCalendar(req, res) {

    try {

        const { code } = req.params
        const { start } = req.query

        // Kiểm tra mã xe
        if (!/^XE-\d{3,6}$/.test(code)) {

            return res.status(400).json({
                success: false,
                message: 'Mã xe không hợp lệ.'
            })
        }

        // Kiểm tra ngày bắt đầu
        if (
            typeof start !== 'string' ||
            !isValidDateTime(start + 'T00:00')
        ) {

            return res.status(400).json({
                success: false,
                message: 'Ngày bắt đầu không hợp lệ.'
            })
        }

        const calendar = await getVehicleCalendar(
            code,
            start
        )

        if (calendar.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy xe đang khai thác.'
            })
        }

        return res.status(200).json({
            success: true,
            data: calendar
        })

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Không thể tải lịch thuê xe.'
        })
    }
}
```

</details>

**[server/routes/vehicleRoutes.js](server/routes/vehicleRoutes.js)**

<details>
<summary>Mở mã nguồn · vehicleRoutes.js</summary>

```js
import express from 'express'

import {
    getVehicles,
    getCalendar
} from '../controllers/vehicleController.js'

const router = express.Router()

// Lấy danh sách xe
router.get('/', getVehicles)

// Lấy lịch trống của một chiếc xe
router.get('/:code/calendar', getCalendar)

export default router
```

</details>

**[client/src/services/vehicleApi.js](client/src/services/vehicleApi.js)**

<details>
<summary>Mở mã nguồn · vehicleApi.js</summary>

```js
// Lấy danh sách xe từ backend
export async function fetchVehicles(pickup, dropoff) {

    let url = '/api/vehicles'

    // Nếu khách đã chọn thời gian thuê
    if (pickup && dropoff) {

        const params = new URLSearchParams({
            pickup,
            dropoff
        })

        url += '?' + params.toString()
    }

    const response = await fetch(url)

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || 'Không thể tải danh sách xe.'
        )
    }

    if (!Array.isArray(result.data)) {
        throw new Error('Dữ liệu xe không hợp lệ.')
    }

    return result.data
}
// Lấy lịch trống 12 ngày của xe
export async function fetchVehicleCalendar(code, start) {

    const params = new URLSearchParams({
        start
    })

    const response = await fetch(
        `/api/vehicles/${encodeURIComponent(code)}/calendar?${params}`
    )

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || 'Không thể tải lịch thuê xe.'
        )
    }

    if (!Array.isArray(result.data)) {
        throw new Error('Dữ liệu lịch thuê không hợp lệ.')
    }

    return result.data
}
```

</details>

**Lần theo một request.** `fetchVehicles` tạo query string và gọi fetch. Express đi từ `vehicleRoutes` tới `getVehicles`. Controller kiểm tra đúng định dạng, ngày thực sự tồn tại, giờ nhận ở tương lai, giờ trả sau giờ nhận. Service trả mảng. Controller đóng gói JSON. Phía React kiểm tra cả HTTP lẫn trường `success` trước khi dùng `data`. `fetch` vẫn có thể trả Response khi máy chủ trả 400, vì vậy cần kiểm tra `response.ok`.

**Mốc kiểm tra.** Truy cập `/api/vehicles` qua cổng 5173. Trên bộ seed mới, tìm chính xác `code`, `name`, `type`, `dailyPrice`, `plate` và `image` của XE-001. Sau đó thêm duy nhất `?pickup=abc`, quan sát HTTP 400. Đây là kiểm tra đầu vào của API đang dùng thật.

<a id="bai-11"></a>

## 11. Ghép trang chủ, danh mục và thanh tìm kiếm

Bây giờ chúng ta có dữ liệu để truyền xuống Home. Khi ứng dụng khởi động, `fetchVehicles()` lấy danh mục. `setVehicles(vehicles)` cập nhật state ở App, `setVehicleData(vehicles)` cập nhật nguồn chung cho trang chi tiết và đặt xe. Lệnh thứ hai ghi biến module, tự nó không làm React render lại.

```jsx
const filtered = selectedType === ALL
    ? vehicles
    : vehicles.filter(vehicle => vehicle.type === selectedType)

const visible = showAll ? filtered : filtered.slice(0, 3)
```

Ở đây có hai lựa chọn do người dùng điều khiển là loại xe và việc mở toàn bộ. Danh sách hiển thị tính lại từ props và hai lựa chọn đó. Nếu lưu thêm một bản sao danh sách vào state, ta phải tự đồng bộ mỗi khi chọn lại loại.

**[client/src/pages/Home/Home.jsx](client/src/pages/Home/Home.jsx)**

<details>
<summary>Mở mã nguồn · Home.jsx</summary>

```jsx
import { useState } from 'react'
import { ArrowRight, Tag, Motorbike, CalendarClock } from 'lucide-react'
import heroImage from '../../assets/images/rong-hero.png'
import xeSo from '../../assets/images/xe-so.png'
import xeGa from '../../assets/images/xe-tay-ga.png'
import xeCon from '../../assets/images/xe-con-tay.png'
import SearchBar from '../../components/SearchBar/SearchBar'
import VehicleCard from '../../components/VehicleCard/VehicleCard'
import RentalGuide from './RentalGuide'
import StoreInfo from './StoreInfo'
import Faq from './Faq'
import './Home.css'

const bikeTypes = [
    {
        name: 'Xe số',
        title: 'Gọn nhẹ\nmỗi ngày',
        image: xeSo
    },
    {
        name: 'Xe tay ga',
        title: 'Thoải mái\ndạo phố',
        image: xeGa
    },
    {
        name: 'Xe côn tay',
        title: 'Cá tính\nmạnh mẽ',
        image: xeCon
    }
]

const ALL = 'Tất cả loại xe'

const filters = [
    ALL,
    ...bikeTypes.map(item => item.name)
]

function Home({ vehicles = [] }) {
    const [selectedType, setSelectedType] = useState(ALL)
    const [showAll, setShowAll] = useState(false)

    const filtered = selectedType === ALL
        ? vehicles
        : vehicles.filter(vehicle => vehicle.type === selectedType)

    const visible = showAll
        ? filtered
        : filtered.slice(0, 3)

    return (
        <main>

            {/* Hero Banner */}
            <section className="hero">

                {/* Nội dung bên trái */}
                <div className="container hero-content">

                    <p className="hero-label">
                        RONG - THUÊ XE MÁY
                    </p>

                    <h1>
                        Đi một vòng.
                        <br />
                        Thấy nhiều hơn.
                    </h1>

                    <p className="hero-description">
                        Chọn xe hợp nhu cầu, xem giá rõ ràng
                        và đặt lịch nhanh trong vài bước.
                    </p>

                    <a className="hero-button" href="#thue-xe">
                        Khám phá xe
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                </div>

                {/* Hình ảnh bên phải */}
                <figure className="hero-photo">
                    <img
                        src={heroImage}
                        alt="Xe Honda Vision trắng trước cửa hàng Rong"
                    />
                    <figcaption>

                    </figcaption>
                </figure>

            </section>

            <SearchBar
                types={bikeTypes}
                selectedType={selectedType}
                onTypeChange={setSelectedType}
            />
            <div className="container">

                {/* Lợi ích khi thuê xe */}
                <ul className="benefits">

                    <li>
                        <Tag />
                        Giá rõ trước khi đặt
                    </li>

                    <li>
                        <Motorbike />
                        Chọn đúng chiếc xe
                    </li>

                    <li>
                        <CalendarClock />
                        Hủy trước giờ nhận
                    </li>

                </ul>

                {/* Danh mục xe */}
                <section className="bike-types">

                    <h2>Một chiếc xe hợp cách bạn đi</h2>

                    <div className="type-grid">

                        {bikeTypes.map(item => (
                            <a
                                key={item.name}
                                className="type-card"
                                href="#thue-xe"
                                onClick={() => setSelectedType(item.name)}
                                style={{
                                    backgroundImage: `url("${item.image}")`
                                }}
                            >
                                <strong>{item.title}</strong>

                                <span>{item.name}</span>

                                <ArrowRight size={18} />
                            </a>
                        ))}

                    </div>

                </section>
                {/* Danh sách xe */}
                <section className="catalog" id="bang-gia">

                    <h2>Chọn xe cho chuyến đi tới</h2>

                    {/* Thanh lọc xe */}
                    <div className="catalog-filters">

                        {filters.map(type => (
                            <button
                                key={type}
                                type="button"
                                aria-pressed={selectedType === type}
                                onClick={() => setSelectedType(type)}
                            >
                                {type === ALL ? 'Tất cả' : type}
                            </button>
                        ))}

                        {/* Nút xem toàn bộ */}
                        {filtered.length > 3 && (
                            <button
                                type="button"
                                className="catalog-more"
                                aria-expanded={showAll}
                                onClick={() => setShowAll(!showAll)}
                            >
                                {showAll ? 'Thu gọn' : 'Xem toàn bộ xe'}

                                <ArrowRight size={16} />
                            </button>
                        )}

                    </div>

                    {/* Hiển thị các thẻ xe */}
                    <div className="vehicle-grid">

                        {visible.map(vehicle => (
                            <VehicleCard
                                key={vehicle.code}
                                vehicle={vehicle}
                            />
                        ))}

                    </div>

                    <p>
                        Giá hiển thị theo ngày. Tổng tiền được tính theo lịch của bạn.
                    </p>

                </section>
                {/* Hướng dẫn thuê xe */}
                <RentalGuide />
                {/* Lưu ý và thông tin cửa hàng */}
                <StoreInfo />
                {/* Câu hỏi thường gặp */}
                <Faq />
            </div>

            {/* Banner cuối trang */}
            <section className="home-cta">

                <div className="container cta-content">

                    <h2>Chuyến đi bắt đầu từ một chiếc xe.</h2>

                    <a href="#thue-xe" className="hero-button">
                        Chọn thời gian thuê
                        <ArrowRight size={18} aria-hidden="true" />
                    </a>

                </div>

            </section>

        </main>
    )
}

export default Home
```

</details>

**[client/src/pages/Home/RentalGuide.jsx](client/src/pages/Home/RentalGuide.jsx)**

<details>
<summary>Mở mã nguồn · RentalGuide.jsx</summary>

```jsx
import handover from '../../assets/images/ban-giao-xe.jpg'

const steps = [
    {
        title: 'Chọn lịch và xe',
        text: 'Tìm xe phù hợp với thời gian của bạn.'
    },
    {
        title: 'Xác nhận đặt thuê',
        text: 'Kiểm tra nơi nhận và tổng tiền dự kiến.'
    },
    {
        title: 'Nhận xe',
        text: 'Đối chiếu số km và tình trạng xe.'
    },
    {
        title: 'Trả xe',
        text: 'Kiểm tra xe cùng nhân viên và hoàn tất hợp đồng.'
    }
]
export default function RentalGuide() {
    return (
        <section className="rental-guide" id="cach-thue">

            {/* Hình ảnh bên trái */}
            <img
                src={handover}
                alt="Nhân viên Rong bàn giao xe cho khách"
                loading="lazy"
            />

            {/* Hướng dẫn bên phải */}
            <div>

                <h2>Từ chọn xe đến trả xe</h2>

                <ol className="rental-steps">

                    {steps.map((step, index) => (

                        <li key={step.title}>

                            <span aria-hidden="true">
                                0{index + 1}
                            </span>

                            <div>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>

                        </li>

                    ))}

                </ol>

            </div>

        </section>
    )
}
```

</details>

**[client/src/pages/Home/StoreInfo.jsx](client/src/pages/Home/StoreInfo.jsx)**

<details>
<summary>Mở mã nguồn · StoreInfo.jsx</summary>

```jsx
import { IdCard, Ticket, Clock, MapPin } from 'lucide-react'
import storeImage from '../../assets/images/cua-hang-rong.jpg'

const reminders = [
    {
        icon: IdCard,
        title: 'Giấy phép lái xe',
        text: 'Mang theo để đối chiếu.'
    },
    {
        icon: Ticket,
        title: 'Mã đặt thuê',
        text: 'Xem trong Lượt thuê của tôi.'
    },
    {
        icon: Clock,
        title: 'Đúng giờ đã chọn',
        text: 'Kiểm tra lại giờ và nơi nhận.'
    }
]
export default function StoreInfo() {
    return (
        <>
            {/* Lưu ý trước khi nhận xe */}
            <section className="pickup-notes">

                <h2>Trước khi đến nhận xe</h2>

                {reminders.map(({ icon: Icon, title, text }) => (

                    <div className="pickup-item" key={title}>

                        <Icon aria-hidden="true" />

                        <div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>

                    </div>

                ))}

            </section>

            {/* Thông tin cửa hàng */}
            <section className="store" id="cua-hang">

                <h2>Hẹn gặp tại Rong</h2>

                <div className="store-layout">

                    <img
                        src={storeImage}
                        alt="Mặt tiền cửa hàng cho thuê xe Rong"
                        loading="lazy"
                    />

                    <div>

                        <h3>Cửa hàng Rong</h3>

                        <p className="store-address">
                            <MapPin size={18} aria-hidden="true" />
                            123 Đường Láng, Đống Đa, Hà Nội
                        </p>

                        <p>
                            Nhận và trả xe trực tiếp tại cửa hàng.
                        </p>

                        <details>
                            <summary>
                                Xem hướng dẫn nhận xe
                            </summary>

                            <p>
                                Đưa mã đặt thuê và giấy phép lái xe
                                cho nhân viên. Cùng kiểm tra biển số,
                                số km và tình trạng xe trước khi nhận.
                            </p>
                        </details>

                    </div>

                </div>

            </section>
        </>
    )
}
```

</details>

**[client/src/pages/Home/Faq.jsx](client/src/pages/Home/Faq.jsx)**

<details>
<summary>Mở mã nguồn · Faq.jsx</summary>

```jsx
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const questions = [
    [
        'Làm sao biết xe còn trống?',
        'Chọn giờ nhận, giờ trả rồi nhấn “Tìm xe trống” để xem xe phù hợp.'
    ],
    [
        'Tôi có thể hủy khi nào?',
        'Bạn có thể hủy trước giờ nhận nếu xe chưa được bàn giao.'
    ],
    [
        'Cần chuẩn bị gì khi nhận xe?',
        'Mang theo giấy phép lái xe và mã đặt thuê.'
    ],
    [
        'Tôi xem lịch sử thuê ở đâu?',
        'Đăng nhập, mở menu tài khoản và chọn “Lượt thuê của tôi”.'
    ]
]
export default function Faq() {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section className="faq" id="hoi-dap">

            <div>
                <h2>Bạn muốn biết thêm?</h2>
                <p>Những điều cần biết trước khi thuê xe.</p>
            </div>

            <div>

                {questions.map(([question, answer], index) => {

                    const open = openIndex === index

                    return (
                        <div className="faq-item" key={question}>

                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={open}
                                    aria-controls={`answer-${index}`}
                                    onClick={() =>
                                        setOpenIndex(open ? null : index)
                                    }
                                >
                                    {question}

                                    {open
                                        ? <Minus size={18} />
                                        : <Plus size={18} />
                                    }
                                </button>
                            </h3>

                            <div
                                className="faq-answer"
                                id={`answer-${index}`}
                                aria-hidden={!open}
                            >
                                <p>{answer}</p>
                            </div>

                        </div>
                    )
                })}

            </div>

        </section>
    )
}
```

</details>

`RentalGuide`, `StoreInfo` và `Faq` chia nội dung tĩnh hoặc tương tác cục bộ khỏi khu vực lọc xe. Hãy tìm `selectedType` ở Home rồi lần theo prop truyền xuống SearchBar. Khi hai vùng cùng thay đổi một lựa chọn, đặt state tại cha chung giúp chúng đồng bộ.

**Đọc form tìm kiếm.** Thuộc tính `name` trên mỗi input quyết định khóa trong FormData. `event.preventDefault()` ngăn browser nạp lại trang. `event.currentTarget` là form đang xử lý submit. `new URLSearchParams(data)` mã hóa ký tự tiếng Việt và dấu cách. Trình duyệt có thể lưu lại lịch tìm trên thanh địa chỉ.

**[client/src/utils/checkSearch.js](client/src/utils/checkSearch.js)**

<details>
<summary>Mở mã nguồn · checkSearch.js</summary>

```js
export default function checkSearch(data) {
    const start = Date.parse(data.get('pickup'))
    const end = Date.parse(data.get('dropoff'))

    // Kiểm tra ngày giờ
    if (!Number.isFinite(start) || !Number.isFinite(end)) {
        return {
            error: 'Chọn đủ ngày giờ nhận và trả xe.'
        }
    }

    // Kiểm tra thời gian nhận
    if (start <= Date.now()) {
        return {
            error: 'Giờ nhận xe phải ở trong tương lai.'
        }
    }

    // Kiểm tra thời gian trả
    if (end <= start) {
        return {
            error: 'Giờ trả xe phải sau giờ nhận xe.'
        }
    }

    // Tính số ngày thuê
    const days = Math.ceil(
        (end - start) / (24 * 60 * 60 * 1000)
    )

    return {
        start,
        end,
        days,
        type: data.get('type'),
        price: data.get('price')
    }
}
```

</details>

**[client/src/components/SearchBar/SearchBar.jsx](client/src/components/SearchBar/SearchBar.jsx)**

<details>
<summary>Mở mã nguồn · SearchBar.jsx</summary>

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router'
import checkSearch from '../../utils/checkSearch'
import './SearchBar.css'

function SearchBar({ types, selectedType, onTypeChange }) {
    const navigate = useNavigate()
    const [result, setResult] = useState(null)

    function handleSubmit(event) {
        event.preventDefault()

        // Lấy dữ liệu form
        const data = new FormData(event.currentTarget)

        // Kiểm tra dữ liệu
        const search = checkSearch(data)

        if (search.error) {
            setResult(search)
            return
        }

        // Tạo tham số tìm kiếm
        const params = new URLSearchParams(data)

        // Chuyển sang trang kết quả
        navigate('/xe?' + params.toString())
    }

    const message = result?.error ||
        'Chọn thời gian để tính số ngày thuê.'

    return (
        <div className="container search-wrap" id="thue-xe">

            <form
                className="search-form"
                onSubmit={handleSubmit}
                onChange={() => setResult(null)}
                noValidate
            >

                {/* Ngày nhận xe */}
                <label>
                    Nhận xe

                    <input
                        type="datetime-local"
                        name="pickup"
                        required
                    />
                </label>

                {/* Ngày trả xe */}
                <label>
                    Trả xe

                    <input
                        type="datetime-local"
                        name="dropoff"
                        required
                    />
                </label>

                {/* Loại xe */}
                <label>
                    Loại xe

                    <select
                        name="type"
                        value={selectedType}
                        onChange={event => onTypeChange(event.target.value)}
                    >
                        <option>Tất cả loại xe</option>

                        {types.map(item => (
                            <option
                                key={item.name}
                                value={item.name}
                            >
                                {item.name}
                            </option>
                        ))}
                    </select>
                </label>

                {/* Khoảng giá */}
                <label>
                    Giá / ngày

                    <select name="price">
                        <option value="all">Tất cả mức giá</option>
                        <option value="low">Dưới 150.000 đ</option>
                        <option value="mid">150.000 – 200.000 đ</option>
                        <option value="high">Trên 200.000 đ</option>
                    </select>
                </label>

                {/* Nút tìm kiếm */}
                <button type="submit">
                    Tìm xe trống
                </button>

                {/* Thông báo */}
                <p
                    className={result?.error ? 'search-error' : ''}
                    role="status"
                >
                    {message}
                </p>

            </form>

        </div>
    )
}

export default SearchBar
```

</details>
[client/src/components/SearchBar/SearchBar.css](client/src/components/SearchBar/SearchBar.css)

```css
.search-form {
    display: grid;
    grid-template-columns: 1.35fr 1.35fr 1fr 1fr auto;
    align-items: end;
    gap: 10px 16px;

    padding: 18px 24px;

    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius);

    box-shadow: 0 6px 22px rgb(0 0 0 / 6%);
}
```

`checkSearch` nhận cả FormData lẫn URLSearchParams vì hai đối tượng đều có `get`. `Date.parse` cho số mili giây. `Math.ceil((end - start) / 86400000)` tính tròn lên từng 24 giờ. Thử 2 giờ, 24 giờ, 24 giờ 1 phút và dự đoán 1, 1, 2 ngày. Trang khách sử dụng giờ địa phương của trình duyệt ở một số vị trí, backend hiểu thời gian thuê là UTC+7. Khi học hãy đặt múi giờ Việt Nam cho trình duyệt.

<a id="bai-12"></a>

## 12. Đăng ký, băm mật khẩu và tạo phiên

Hãy theo một tài khoản khách từ lần gửi form đầu tiên. Email không có trong mô hình này. Số điện thoại được lưu dạng chuỗi, bắt đầu bằng 0 và đủ 10 chữ số. Giữ nguyên chuỗi mật khẩu khi gửi. Hai ô nhập lại và ô đồng ý điều khoản phục vụ xác nhận, không tạo thêm cột trong bảng users.

**Bước giao diện.** `PasswordInput` thay đổi thuộc tính `type` của cùng input. Nút mắt có `type="button"` để không vô tình submit. Đặt wrapper tương đối và nút tuyệt đối trong wrapper, dành padding bên phải cho biểu tượng. Trong Register, hãy tìm ba điểm là tên trường, hàm kiểm tra và lời gọi `registerAccount`.

**[client/src/components/PasswordInput/PasswordInput.jsx](client/src/components/PasswordInput/PasswordInput.jsx)**

<details>
<summary>Mở mã nguồn · PasswordInput.jsx</summary>

```jsx
import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import './PasswordInput.css'

export default function PasswordInput({
    name = 'password',
    label = 'Mật khẩu',
    placeholder = 'Nhập mật khẩu',
    autoComplete = 'current-password',
    minLength,
    hint,
    error
}) {
    const id = useId()
    const [visible, setVisible] = useState(false)

    const note = error || hint

    return (
        <div className="password-field">

            {/* Tiêu đề */}
            <label htmlFor={id}>
                {label}
            </label>

            {/* Ô nhập mật khẩu */}
            <div className="password-box">

                <input
                    id={id}
                    type={visible ? 'text' : 'password'}
                    name={name}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    minLength={minLength}
                    aria-invalid={!!error}
                    aria-describedby={note ? id + '-note' : undefined}
                    required
                />

                {/* Nút ẩn hiện mật khẩu */}
                <button
                    type="button"
                    aria-label={`${visible ? 'Ẩn' : 'Hiện'} nội dung ô ${label}`}
                    onClick={() => setVisible(prev => !prev)}
                >
                    {visible
                        ? <EyeOff size={18} />
                        : <Eye size={18} />
                    }
                </button>

            </div>

            {/* Hướng dẫn hoặc thông báo lỗi */}
            {note && (
                <small
                    id={id + '-note'}
                    role={error ? 'alert' : undefined}
                >
                    {note}
                </small>
            )}

        </div>
    )
}
```

</details>

**[client/src/pages/Register/Register.jsx](client/src/pages/Register/Register.jsx)**

<details>
<summary>Mở mã nguồn · Register.jsx</summary>

```jsx
import { Link, useLocation, useNavigate } from 'react-router'
import { registerAccount } from '../../services/authApi'
import registerImage from '../../assets/images/rong-register.jpg'
import PasswordInput from '../../components/PasswordInput/PasswordInput'
import { useState } from 'react'
import './Register.css'

function validateRegister(form) {
    const data = new FormData(form)

    const fullName = data.get('fullName').trim()
    const phone = data.get('phone').trim()
    const password = data.get('password')
    const confirmPassword = data.get('confirmPassword')

    const errors = {}

    // Kiểm tra họ tên
    if (!fullName) {
        errors.fullName = 'Vui lòng nhập họ và tên.'
    }

    // Kiểm tra số điện thoại
    if (!phone) {
        errors.phone = 'Vui lòng nhập số điện thoại.'
    } else if (!/^0\d{9}$/.test(phone)) {
        errors.phone = 'Nhập 10 chữ số, bắt đầu bằng số 0.'
    }

    // Kiểm tra mật khẩu
    if (!password.trim()) {
        errors.password = 'Vui lòng nhập mật khẩu.'
    } else if (password.length < 8) {
        errors.password = 'Mật khẩu phải có ít nhất 8 ký tự.'
    }

    // Kiểm tra mật khẩu nhập lại
    if (!confirmPassword) {
        errors.confirmPassword = 'Vui lòng nhập lại mật khẩu.'
    } else if (confirmPassword !== password) {
        errors.confirmPassword = 'Hai mật khẩu chưa khớp.'
    }

    // Kiểm tra điều khoản
    if (!data.has('terms')) {
        errors.terms = 'Bạn cần đồng ý với điều khoản sử dụng.'
    }

    return errors
}

export default function Register() {

    const navigate = useNavigate()
    const location = useLocation()

    // Lỗi nhập liệu
    const [errors, setErrors] = useState(null)

    // Trạng thái gửi dữ liệu
    const [loading, setLoading] = useState(false)

    // Thông báo lỗi từ máy chủ
    const [message, setMessage] = useState('')

    async function handleSubmit(event) {

        event.preventDefault()

        if (loading) return

        const form = event.currentTarget

        // Kiểm tra dữ liệu phía frontend
        const nextErrors = validateRegister(form)

        setErrors(nextErrors)
        setMessage('')

        // Dừng nếu dữ liệu không hợp lệ
        if (Object.keys(nextErrors).length > 0) {
            return
        }

        // Lấy dữ liệu từ form
        const formData = new FormData(form)

        const data = {
            fullName: formData.get('fullName').trim(),
            phone: formData.get('phone').trim(),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword'),
            terms: formData.has('terms')
        }

        try {

            setLoading(true)

            // Gọi API đăng ký
            const result = await registerAccount(data)

            // Đăng ký thất bại
            if (!result.success) {

                if (result.errors) {
                    setErrors(result.errors)
                } else {
                    setMessage(
                        result.message || 'Đăng ký thất bại.'
                    )
                }

                return
            }

            // Đăng ký thành công
            navigate('/dang-nhap' + location.search, {
                replace: true,
                state: {
                    message: 'Đăng ký thành công! Vui lòng đăng nhập.',
                    phone: data.phone
                }
            })

        } catch {

            setMessage(
                'Không thể kết nối máy chủ. Vui lòng thử lại.'
            )

        } finally {

            setLoading(false)
        }
    }

    function handleChange(event) {
        if (errors !== null) {
            setErrors(validateRegister(event.currentTarget))
        }
    }

    return (
        <main className="container register-page">

            <div className="register-card">

                {/* Hình ảnh bên trái */}
                <figure className="register-photo">

                    <img
                        src={registerImage}
                        alt="Xe Vision trước cửa hàng Rong"
                    />

                    <figcaption>
                        Bắt đầu<br />
                        hành trình<br />
                        của bạn.
                    </figcaption>

                </figure>

                {/* Nội dung bên phải */}
                <section className="register-content">

                    <h1>Tạo tài khoản</h1>

                    <p>
                        Lưu thông tin của bạn để đặt thuê thuận tiện hơn.
                    </p>

                    {/* Form đăng ký */}
                    <form
                        className="register-form"
                        onSubmit={handleSubmit}
                        onChange={handleChange}
                        noValidate
                    >

                        {/* Họ và tên */}
                        <div className="register-field">

                            <label htmlFor="fullName">
                                Họ và tên
                            </label>

                            <input
                                id="fullName"
                                type="text"
                                name="fullName"
                                autoComplete="name"
                                placeholder="Nhập họ và tên"
                                aria-invalid={!!errors?.fullName}
                                aria-describedby={errors?.fullName ? 'name-error' : undefined}
                                required
                            />

                            {errors?.fullName && (
                                <small id="name-error" role="alert">
                                    {errors.fullName}
                                </small>
                            )}

                        </div>
                        {/* Số điện thoại */}
                        <div className="register-field">

                            <label htmlFor="phone">
                                Số điện thoại
                            </label>

                            <input
                                id="phone"
                                type="tel"
                                name="phone"
                                autoComplete="tel"
                                placeholder="Nhập số điện thoại"
                                aria-invalid={!!errors?.phone}
                                aria-describedby={errors?.phone ? 'phone-error' : undefined}
                                required
                            />

                            {errors?.phone && (
                                <small id="phone-error" role="alert">
                                    {errors.phone}
                                </small>
                            )}

                        </div>
                        {/* Mật khẩu */}
                        <PasswordInput
                            autoComplete="new-password"
                            minLength={8}
                            hint="Tối thiểu 8 ký tự"
                            error={errors?.password}
                        />

                        {/* Nhập lại mật khẩu */}
                        <PasswordInput
                            name="confirmPassword"
                            label="Nhập lại mật khẩu"
                            placeholder="Nhập lại mật khẩu"
                            autoComplete="new-password"
                            hint="Bạn có thể bổ sung giấy phép lái xe trong hồ sơ."
                            error={errors?.confirmPassword}
                        />
                        {/* Điều khoản sử dụng */}
                        <div>

                            <label className="register-terms">

                                <input
                                    type="checkbox"
                                    name="terms"
                                    aria-invalid={!!errors?.terms}
                                    aria-describedby={errors?.terms ? 'terms-error' : undefined}
                                    required
                                />

                                <span>
                                    Tôi đồng ý với <strong>Điều khoản sử dụng</strong>
                                </span>

                            </label>

                            {errors?.terms && (
                                <small id="terms-error" role="alert">
                                    {errors.terms}
                                </small>
                            )}

                        </div>

                        {/* Nút đăng ký */}
                        <button
                            type="submit"
                            className="register-submit"
                            disabled={loading}
                        >
                            {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
                        </button>

                        {/* Thông báo lỗi */}
                        {message && (
                            <small role="alert">
                                {message}
                            </small>
                        )}
                    </form>

                    {/* Chuyển sang đăng nhập */}
                    <p className="register-login">
                        Đã có tài khoản?{' '}
                        <Link to={'/dang-nhap' + location.search}>Đăng nhập</Link>
                    </p>

                </section>

            </div>

        </main>
    )
}
```

</details>
[client/src/components/PasswordInput/PasswordInput.css](client/src/components/PasswordInput/PasswordInput.css)

```css
.password-box {
    position: relative;
}

.password-box input {
    width: 100%;
    padding: 12px 48px 12px 16px;

    border: 1px solid #ccc;
    border-radius: 6px;
}

.password-box button {
    position: absolute;
    inset: 0 0 0 auto;

    width: 48px;

    display: grid;
    place-items: center;

    color: var(--color-text-light);
}
```

**Bước lưu tài khoản.** Server tự kiểm tra dữ liệu dù form đã kiểm tra. `bcrypt.hash(password, 12)` tạo chuỗi băm kèm salt và tham số chi phí. Không so sánh bằng cách băm lại rồi dùng dấu bằng. `bcrypt.compare` dùng thông tin trong chuỗi băm cũ. Việc kiểm tra 72 byte dùng `Buffer.byteLength` vì độ dài chuỗi JavaScript và số byte UTF-8 có thể khác nhau. INSERT luôn gán vai trò khách hàng.

**[server/services/authService.js](server/services/authService.js)**

<details>
<summary>Mở mã nguồn · authService.js</summary>

```js
import pool from '../config/db.js'
import bcrypt from 'bcryptjs'

// Đăng ký tài khoản khách hàng
export async function registerUser(fullName, phone, password) {

    // Băm mật khẩu
    const passwordHash = await bcrypt.hash(password, 12)

    // Thêm tài khoản vào database
    const sql = `
        INSERT INTO users (
            full_name,
            phone,
            password_hash,
            role
        )
        VALUES (?, ?, ?, 'customer')
    `

    const [result] = await pool.execute(sql, [
        fullName,
        phone,
        passwordHash
    ])

    return {
        id: result.insertId,
        fullName,
        phone,
        role: 'customer'
    }
}
// Kiểm tra tài khoản và mật khẩu
export async function loginUser(phone, password) {

    const sql = `
        SELECT
            id,
            full_name AS fullName,
            phone,
            password_hash,
            role

        FROM users

        WHERE phone = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [phone])

    // Không tìm thấy tài khoản
    if (rows.length === 0) {
        return null
    }

    const user = rows[0]

    // So sánh mật khẩu
    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    )

    if (!validPassword) {
        return null
    }

    // Trả về thông tin người dùng
    return getUserById(user.id)
}
// Lấy thông tin tài khoản hiện tại
export async function getUserById(id) {

    const sql = `
        SELECT
            id,
            full_name AS fullName,
            phone,
            role,
            RIGHT(license_number, 4) AS licenseLast4,
            license_class AS licenseClass,
            DATE_FORMAT(license_date, '%Y-%m-%d') AS licenseDate

        FROM users

        WHERE id = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [id])

    return rows[0] || null
}
// Cập nhật thông tin cá nhân
export async function updateProfile(id, fullName, phone) {

    const sql = `
        UPDATE users
        SET
            full_name = ?,
            phone = COALESCE(?, phone)
        WHERE id = ?
    `

    await pool.execute(sql, [
        fullName,
        phone || null,
        id
    ])

    return getUserById(id)
}
export async function updateLicense(id, number, grade, issued) {
    await pool.execute(
        'UPDATE users SET license_number = COALESCE(?, license_number), ' +
        'license_class = ?, license_date = ? WHERE id = ?',
        [number || null, grade, issued, id]
    )

    return getUserById(id)
}
// Đổi mật khẩu
export async function changePassword(
    id,
    currentPassword,
    newPassword
) {

    // Lấy mật khẩu đã băm
    const [rows] = await pool.execute(
        'SELECT password_hash FROM users WHERE id = ?',
        [id]
    )

    if (rows.length === 0) {
        return false
    }

    const oldHash = rows[0].password_hash

    // Kiểm tra mật khẩu hiện tại
    const valid = await bcrypt.compare(
        currentPassword,
        oldHash
    )

    if (!valid) {
        return false
    }

    // Băm mật khẩu mới
    const newHash = await bcrypt.hash(newPassword, 12)

    // Cập nhật mật khẩu
    const [result] = await pool.execute(
        `UPDATE users
         SET password_hash = ?
         WHERE id = ?
         AND password_hash = ?`,
        [newHash, id, oldHash]
    )

    return result.affectedRows === 1
}
```

</details>

**Bước mở phiên.** Sau khi xác thực, server tạo lại session, gán `userId`, đặt `maxAge` bảy ngày khi chọn ghi nhớ rồi đợi lưu phiên trước khi trả kết quả. Không tích thì cookie có thời hạn theo phiên trình duyệt. Cookie `rong.sid` tham chiếu phiên, dữ liệu phiên lưu trong MySQL. Tuổi cookie, thời gian lưu ở kho phiên và thời điểm tác vụ dọn phiên chạy là ba khái niệm riêng.

**[server/config/session.js](server/config/session.js)**

<details>
<summary>Mở mã nguồn · session.js</summary>

```js
import 'dotenv/config'
import session from 'express-session'
import mysqlSession from 'express-mysql-session'
import pool from './db.js'

const MySQLStore = mysqlSession(session)

if (!process.env.SESSION_SECRET) {
    throw new Error('Chưa cấu hình SESSION_SECRET')
}

// Lưu session vào MySQL
const sessionStore = new MySQLStore({
    createDatabaseTable: true,
    expiration: 24 * 60 * 60 * 1000,
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000
}, pool)

await sessionStore.onReady()

// Cấu hình session
const sessionMiddleware = session({
    name: 'rong.sid',

    secret: process.env.SESSION_SECRET,

    store: sessionStore,

    resave: false,

    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    }
})

export default sessionMiddleware
```

</details>

**[server/controllers/authController.js](server/controllers/authController.js)**

<details>
<summary>Mở mã nguồn · authController.js</summary>

```js
import {
    registerUser,
    loginUser,
    getUserById,
    updateProfile,
    updateLicense,
    changePassword
} from '../services/authService.js'

// Xử lý đăng ký
export async function register(req, res) {

    try {

        const {
            fullName,
            phone,
            password,
            confirmPassword,
            terms
        } = req.body ?? {}

        const errors = {}

        // Kiểm tra họ tên
        if (
            typeof fullName !== 'string' ||
            !fullName.trim()
        ) {

            errors.fullName = 'Vui lòng nhập họ và tên.'

        } else if (fullName.trim().length > 100) {

            errors.fullName = 'Họ tên không quá 100 ký tự.'
        }

        // Kiểm tra số điện thoại
        if (
            typeof phone !== 'string' ||
            !/^0\d{9}$/.test(phone.trim())
        ) {

            errors.phone =
                'Nhập 10 chữ số, bắt đầu bằng số 0.'
        }

        // Kiểm tra mật khẩu
        if (
            typeof password !== 'string' ||
            !password.trim()
        ) {

            errors.password = 'Vui lòng nhập mật khẩu.'

        } else if (password.length < 8) {

            errors.password =
                'Mật khẩu phải có ít nhất 8 ký tự.'

        } else if (Buffer.byteLength(password, 'utf8') > 72) {

            errors.password =
                'Mật khẩu không được vượt quá 72 byte.'
        }

        // Kiểm tra mật khẩu nhập lại
        if (!confirmPassword) {

            errors.confirmPassword =
                'Vui lòng nhập lại mật khẩu.'

        } else if (password !== confirmPassword) {

            errors.confirmPassword =
                'Hai mật khẩu chưa khớp.'
        }

        // Kiểm tra điều khoản
        if (terms !== true) {

            errors.terms =
                'Bạn cần đồng ý với điều khoản sử dụng.'
        }

        // Trả về các lỗi nhập liệu
        if (Object.keys(errors).length > 0) {

            return res.status(400).json({
                success: false,
                errors
            })
        }

        // Tạo tài khoản
        const user = await registerUser(
            fullName.trim(),
            phone.trim(),
            password
        )

        return res.status(201).json({
            success: true,
            message: 'Đăng ký tài khoản thành công!',
            data: user
        })

    } catch (error) {

        // Số điện thoại đã tồn tại
        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                success: false,
                errors: {
                    phone: 'Số điện thoại đã được đăng ký.'
                }
            })
        }

        console.error('Lỗi đăng ký:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể tạo tài khoản.'
        })
    }
}
// Đăng nhập
export async function login(req, res) {

    try {

        const {
            phone,
            password,
            remember
        } = req.body ?? {}

        // Kiểm tra dữ liệu
        if (
            typeof phone !== 'string' ||
            !/^0\d{9}$/.test(phone.trim()) ||
            typeof password !== 'string' ||
            !password ||
            Buffer.byteLength(password, 'utf8') > 72
        ) {

            return res.status(400).json({
                success: false,
                message: 'Thông tin đăng nhập không hợp lệ.'
            })
        }

        // Kiểm tra tài khoản
        const user = await loginUser(
            phone.trim(),
            password
        )

        if (!user) {

            return res.status(401).json({
                success: false,
                message: 'Số điện thoại hoặc mật khẩu không đúng.'
            })
        }

        // Tạo lại session sau khi xác thực
        await new Promise((resolve, reject) => {

            req.session.regenerate(error => {
                if (error) reject(error)
                else resolve()
            })

        })

        // Lưu ID người dùng vào session
        req.session.userId = user.id

        // Ghi nhớ đăng nhập
        if (remember === true) {

            req.session.cookie.maxAge =
                7 * 24 * 60 * 60 * 1000

        } else {

            req.session.cookie.maxAge = null
        }

        // Lưu session vào MySQL
        await new Promise((resolve, reject) => {

            req.session.save(error => {
                if (error) reject(error)
                else resolve()
            })

        })

        return res.status(200).json({
            success: true,
            message: 'Đăng nhập thành công!',
            data: user
        })

    } catch (error) {

        console.error('Lỗi đăng nhập:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đăng nhập lúc này.'
        })
    }
}
// Kiểm tra phiên đăng nhập
export async function getMe(req, res) {

    try {

        if (!req.session.userId) {

            return res.status(401).json({
                success: false,
                message: 'Bạn chưa đăng nhập.'
            })
        }

        const user = await getUserById(
            req.session.userId
        )

        if (!user) {

            return res.status(401).json({
                success: false,
                message: 'Tài khoản không còn tồn tại.'
            })
        }

        return res.status(200).json({
            success: true,
            data: user
        })

    } catch (error) {

        console.error('Lỗi kiểm tra phiên:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể kiểm tra phiên đăng nhập.'
        })
    }
}
// Đăng xuất
export function logout(req, res) {

    req.session.destroy(error => {

        if (error) {

            return res.status(500).json({
                success: false,
                message: 'Không thể đăng xuất.'
            })
        }

        // Xóa cookie trên trình duyệt
        res.clearCookie('rong.sid', { path: '/' })

        return res.status(200).json({
            success: true,
            message: 'Đăng xuất thành công!'
        })
    })
}
// Cập nhật thông tin cá nhân
export async function editProfile(req, res) {

    try {

        const { fullName, phone } = req.body ?? {}

        // Kiểm tra họ tên
        if (
            typeof fullName !== 'string' ||
            !fullName.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập họ và tên.'
            })
        }

        const name = fullName.trim().replace(/\s+/g, ' ')

        if (name.length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Họ tên không quá 100 ký tự.'
            })
        }

        // Kiểm tra số điện thoại
        if (
            phone !== undefined &&
            typeof phone !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Số điện thoại không hợp lệ.'
            })
        }

        const number = phone?.trim() || ''

        if (number && !/^0\d{9}$/.test(number)) {
            return res.status(400).json({
                success: false,
                message: 'Nhập 10 chữ số, bắt đầu bằng số 0.'
            })
        }

        // Cập nhật database
        const user = await updateProfile(
            req.user.id,
            name,
            number
        )

        return res.status(200).json({
            success: true,
            message: 'Cập nhật hồ sơ thành công!',
            data: user
        })

    } catch (error) {

        // Trùng số điện thoại
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Số điện thoại đã được sử dụng.'
            })
        }

        console.error('Lỗi cập nhật hồ sơ:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể cập nhật hồ sơ.'
        })
    }
}
function validIssueDate(value) {
    if (typeof value !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) {
        return false
    }

    const date = new Date(value + 'T00:00:00Z')
    if (Number.isNaN(date.getTime())) return false
    if (date.toISOString().slice(0, 10) !== value) return false

    // Ngày hiện tại ở Việt Nam (UTC+7)
    const today = new Date(Date.now() + 7 * 3600000)
        .toISOString().slice(0, 10)

    return value <= today}

export async function editLicense(req, res) {
    const { number = '', grade, issued } = req.body ?? {}

    function invalid(message) {
        return res.status(400).json({ success: false, message })
    }

    if (typeof number !== 'string') {
        return invalid('Số giấy phép không hợp lệ.')
    }

    const digits = number.trim()

    if (!digits && !req.user.licenseLast4) {
        return invalid('Vui lòng nhập số giấy phép lần đầu.')
    }

    if (digits && !/^\d{12}$/.test(digits)) {
        return invalid('Số giấy phép cần đủ 12 chữ số.')
    }

    if (!['A1', 'A2', 'A'].includes(grade)) {
        return invalid('Hạng giấy phép không hợp lệ.')
    }

    if (!validIssueDate(issued)) {
        return invalid('Chọn ngày cấp hợp lệ từ hôm nay trở về trước.')
    }

    try {
        const user = await updateLicense(req.user.id, digits, grade, issued)
        if (!user) {
            return res.status(401).json({
                success: false, message: 'Tài khoản không còn tồn tại.'
            })
        }

        return res.json({ success: true, data: user })
    } catch (error) {
        console.error('Lỗi cập nhật giấy phép:', error.code)
        return res.status(500).json({
            success: false, message: 'Không thể lưu giấy phép.'
        })
    }
}
// Xử lý đổi mật khẩu
export async function editPassword(req, res) {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body ?? {}

        // Kiểm tra mật khẩu hiện tại
        if (
            typeof currentPassword !== 'string' ||
            !currentPassword.trim() ||
            Buffer.byteLength(currentPassword, 'utf8') > 72
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu hiện tại không hợp lệ.'
            })
        }

        // Kiểm tra mật khẩu mới
        if (
            typeof newPassword !== 'string' ||
            !newPassword.trim() ||
            newPassword.length < 8
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu mới cần ít nhất 8 ký tự.'
            })
        }

        if (Buffer.byteLength(newPassword, 'utf8') > 72) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu không được vượt quá 72 byte.'
            })
        }

        // Kiểm tra trùng mật khẩu cũ
        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu mới đang trùng mật khẩu cũ.'
            })
        }

        // Kiểm tra xác nhận mật khẩu
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Hai mật khẩu mới chưa khớp.'
            })
        }

        const success = await changePassword(
            req.user.id,
            currentPassword,
            newPassword
        )

        if (!success) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu hiện tại không chính xác.'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Đổi mật khẩu thành công!'
        })

    } catch (error) {

        console.error('Lỗi đổi mật khẩu:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đổi mật khẩu.'
        })
    }
}
```

</details>

**[server/routes/authRoutes.js](server/routes/authRoutes.js)**

<details>
<summary>Mở mã nguồn · authRoutes.js</summary>

```js
import express from 'express'
import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

import {
    register,
    login,
    getMe,
    logout,
    editProfile,
    editLicense,
    editPassword
} from '../controllers/authController.js'

const router = express.Router()

// Đăng ký
router.post('/register', register)

// Đăng nhập
router.post('/login', login)

// Kiểm tra phiên đăng nhập
router.get('/me', getMe)

// Đăng xuất
router.post('/logout', logout)

// Cập nhật thông tin cá nhân
router.patch(
    '/profile',
    requireAuth,
    requireRole('customer'),
    editProfile
)
// Cập nhật giấy phép lái xe
router.patch(
    '/license',
    requireAuth,
    requireRole('customer'),
    editLicense
)
// Đổi mật khẩu
router.patch(
    '/password',
    requireAuth,
    editPassword
)
export default router
```

</details>

**[client/src/services/authApi.js](client/src/services/authApi.js)**

<details>
<summary>Mở mã nguồn · authApi.js</summary>

```js
// Đăng ký tài khoản
export async function registerAccount(data) {

    const response = await fetch('/api/auth/register', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })

    const result = await response.json()

    return result
}
async function requestAuth(path, options = {}) {
    const response = await fetch('/api/auth/' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    if (path === 'me' && response.status === 401) return null

    const result = await response.json()

    if (!response.ok || !result.success) {
        throw new Error(result.message || 'Yêu cầu tài khoản thất bại.')
    }

    return result.data
}

export function loginAccount(data) {
    return requestAuth('login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
}

export function getCurrentUser() {
    return requestAuth('me')
}

export function logoutAccount() {
    return requestAuth('logout', { method: 'POST' })
}
// Cập nhật hồ sơ
export function updateProfileApi(data) {

    return requestAuth('profile', {
        method: 'PATCH',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
export function updateLicenseApi(form) {
    return requestAuth('license', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
    })
}
export function licenseFields(user) {
    return {
        license: user.licenseLast4
            ? 'Hạng ' + user.licenseClass + ' · Số kết thúc ' + user.licenseLast4
            : 'Chưa cập nhật',
        licenseClass: user.licenseClass,
        licenseDate: user.licenseDate
    }
}
// Đổi mật khẩu
export function changePasswordApi(data) {

    return requestAuth('password', {
        method: 'PATCH',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
```

</details>

**Đọc theo luồng thay vì đọc hết controller một lần.** Ở lượt đầu, ghép `registerAccount → register → registerUser`. Lượt sau ghép `loginAccount → login → loginUser → getUserById`. `requestAuth` coi riêng 401 của `me` là chưa đăng nhập, còn sai mật khẩu trả thông báo ở form. `logout` hủy phiên ở server rồi xóa cookie. Phần cập nhật hồ sơ ở cuối file được học tại chương 14.

**Tự kiểm tra.** Đăng ký bằng dữ liệu giả, đăng ký lại cùng số rồi xem HTTP 409. Dùng SQL chỉ đọc `SELECT id, role, LENGTH(password_hash) AS hash_length FROM users;`. Không hiển thị mật khẩu, toàn bộ chuỗi băm hoặc cookie khi thuyết trình.

<a id="bai-13"></a>

## 13. Phục hồi tài khoản, điều hướng và phân quyền

Người dùng mở lại trang bằng F5. Bộ nhớ React khởi tạo lại. App yêu cầu danh sách xe và thông tin tài khoản bằng `Promise.all`. Nếu nhận 401 từ `/me`, ứng dụng tiếp tục như khách chưa đăng nhập. Nếu một lời gọi thất bại vì lỗi kết nối, giao diện cần báo lỗi để người dùng biết. Chờ xác định xong vai trò trước khi quyết định chuyển hướng.

**[client/src/pages/Login/Login.jsx](client/src/pages/Login/Login.jsx)**

<details>
<summary>Mở mã nguồn · Login.jsx</summary>

```jsx
import loginImage from '../../assets/images/rong-login.jpg'
import { useState } from 'react'
import PasswordInput from '../../components/PasswordInput/PasswordInput'
import {
    Link,
    useNavigate,
    useLocation
} from 'react-router'
import { loginAccount } from '../../services/authApi'
import './Login.css'

export default function Login({ onLogin }) {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const location = useLocation()

    const [message, setMessage] = useState(
        location.state?.message || ''
    )
    const [errors, setErrors] = useState({})

    async function handleSubmit(event) {
        event.preventDefault()
        if (loading) return
        // Lấy dữ liệu từ form
        const data = new FormData(event.currentTarget)

        const phone = data.get('phone').trim()
        const password = data.get('password')

        // Tạo object chứa lỗi
        const nextErrors = {}

        // Kiểm tra số điện thoại
        if (!phone) {
            nextErrors.phone = 'Vui lòng nhập số điện thoại.'
        } else if (!/^0\d{9}$/.test(phone)) {
            nextErrors.phone = 'Nhập 10 chữ số, bắt đầu bằng số 0.'
        }

        // Kiểm tra mật khẩu
        if (!password) {
            nextErrors.password = 'Vui lòng nhập mật khẩu.'
        }

        // Cập nhật lỗi lên giao diện
        setErrors(nextErrors)
        setMessage('')

        // Dừng xử lý nếu có lỗi
        if (nextErrors.phone || nextErrors.password) {
            return
        }

        // Sau này sẽ gọi API đăng nhập tại đây
        setLoading(true)
        try {
            const user = await loginAccount({
                phone,
                password,
                remember: data.has('remember')
            })

            onLogin(user)

            // Chỉ trở lại các trang có sẵn của Rong.
            const hasBike = new URLSearchParams(location.search).has('code')
            const back = location.state?.from
            const target = ['/ho-so', '/luot-thue'].includes(back) ? back : '/'
            const customerPage = hasBike
                ? '/xac-nhan-dat-thue' + location.search
                : target

            navigate(user.role === 'staff' ? '/nhan-vien' : customerPage, {
                replace: true
            })
        } catch (err) {
            setMessage(err instanceof TypeError
                ? 'Không kết nối được máy chủ. Hãy thử lại.'
                : err.message)
        } finally {
            setLoading(false)
        }
    }
    function handleChange(event) {
        const name = event.target.name

        setMessage('')

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }
    return (
        <main className="container login-page">

            {/* Hình ảnh bên trái */}
            <figure className="login-photo">

                <img
                    src={loginImage}
                    alt="Xe Air Blade trước cửa hàng Rong"
                    width="1214"
                    height="1295"
                />

                <figcaption>
                    Sẵn sàng cho chuyến đi tiếp theo.
                </figcaption>

            </figure>

            {/* Nội dung bên phải */}
            <section className="login-content">

                <h1>Chào mừng quay lại</h1>

                <p>
                    Đăng nhập để đặt xe và theo dõi lượt thuê của bạn.
                </p>

                {/* Form đăng nhập */}
                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                    onChange={handleChange}
                    noValidate
                >

                    {/* Số điện thoại */}
                    <div>
                        <label>
                            Số điện thoại

                            <input
                                type="tel"
                                name="phone"
                                defaultValue={location.state?.phone || ''}
                                autoComplete="username"
                                placeholder="Nhập số điện thoại"
                                aria-invalid={!!errors.phone}
                                aria-describedby={errors.phone ? 'phone-error' : undefined}
                                required
                            />
                        </label>
                        {errors.phone && (
                            <small
                                id="phone-error"
                                className="login-error"
                                role="alert"
                            >
                                {errors.phone}
                            </small>
                        )}
                    </div>

                    {/* Mật khẩu */}
                    <PasswordInput error={errors.password} />
                    {/* Ghi nhớ đăng nhập */}
                    <label className="login-remember">

                        <input
                            type="checkbox"
                            name="remember"
                        />

                        Ghi nhớ đăng nhập

                    </label>

                    {/* Nút đăng nhập */}
                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >
                        {loading ? 'Đang đăng nhập…' : 'Đăng nhập'}
                    </button>

                    {/* Chuyển sang đăng ký */}
                    <p className="login-register">
                        Chưa có tài khoản?{' '}

                        <Link to={'/dang-ky' + location.search}>
                            Đăng ký
                        </Link>
                    </p>

                    {/* Thông báo */}
                    <small className="login-note" role="status">
                        {message || 'Tài khoản khách hàng và nhân viên dùng chung trang đăng nhập.'}
                    </small>
                </form>
            </section>

        </main>
    )
}
```

</details>

**[client/src/App.jsx](client/src/App.jsx)**

<details>
<summary>Mở mã nguồn · App.jsx</summary>

```jsx
import { fetchVehicles } from './services/vehicleApi'
import { setVehicleData } from './pages/Staff/data'
import { useEffect, useState } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import SearchResults from './pages/SearchResults/SearchResults'
import VehicleDetail from './pages/VehicleDetail/VehicleDetail'
import Booking from './pages/Booking/Booking'
import MyRentals from './pages/MyRentals/MyRentals'
import AccountLayout from './pages/Account/AccountLayout'
import Profile from './pages/Account/Profile'
import { getCurrentUser, logoutAccount, licenseFields } from './services/authApi'

import StaffApp from './pages/Staff/StaffApp'
import './App.css'

function toRenter(user) {
    if (!user) return null

    const name = user.fullName.trim()
    const initials = name.split(/\s+/).slice(-2)
        .map(word => word[0]).join('').toUpperCase()

    return {
        id: user.id,
        role: user.role,
        name,
        initials,
        phone: user.phone.slice(0, 3) + ' ••• •• ' + user.phone.slice(-2),
        ...licenseFields(user)
    }
}

function App() {
    const navigate = useNavigate()
    const [renter, setRenter] = useState(null)

    function handleLogin(user) {
        setRenter(toRenter(user))
    }

    async function handleLogout() {
        try {
            await logoutAccount()
            setRenter(null)
            navigate('/dang-nhap', { replace: true })
        } catch {
            window.alert('Chưa đăng xuất được. Hãy kiểm tra kết nối và thử lại.')
        }
    }
    // Trạng thái tải dữ liệu xe
    const [loading, setLoading] = useState(true)
    const [vehicles, setVehicles] = useState([])
    const [loadError, setLoadError] = useState('')

    // Tải danh sách xe từ backend
    useEffect(() => {

        let ignore = false

        async function loadVehicles() {

            try {

                const [vehicles, user] = await Promise.all([
                    fetchVehicles(),
                    getCurrentUser()
                ])

                if (!ignore) {
                    setVehicleData(vehicles)
                    setVehicles(vehicles)
                    setRenter(toRenter(user))
                }

            } catch (error) {

                if (!ignore) {
                    setLoadError(error.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadVehicles()

        return () => {
            ignore = true
        }

    }, [])
    function saveProfile(changes) {
        setRenter(prev => ({ ...prev, ...changes }))
    }

    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const id = location.hash.slice(1)

            document.getElementById(id)?.scrollIntoView()
        } else {
            window.scrollTo(0, 0)
        }
    }, [location.pathname, location.hash])

    // Khu vực quản lý dành cho nhân viên
    // Đang tải dữ liệu
    if (loading) {
        return (
            <div className="container">
                <p>Đang tải dữ liệu xe...</p>
            </div>
        )
    }

    // Lỗi kết nối backend
    if (loadError) {
        return (
            <div className="container">
                <h2>Không thể tải dữ liệu</h2>

                <p>{loadError}</p>

                <button onClick={() => window.location.reload()}>
                    Thử lại
                </button>
            </div>
        )
    }
    const staff = renter?.role === 'staff'
    const customer = renter?.role === 'customer'
    const path = location.pathname

    if (path === '/nhan-vien' || path.startsWith('/nhan-vien/')) {
        if (!renter) return <Navigate to="/dang-nhap" replace />
        if (!staff) return <Navigate to="/" replace />
        return <StaffApp account={renter} onLogout={handleLogout} />
    }

    const loginRedirect = (
        <Navigate
            to={staff ? '/nhan-vien' : '/dang-nhap' + location.search}
            state={{ from: path }}
            replace
        />
    )

    return (
        <>
            <Header account={renter} onLogout={handleLogout} />
            <Routes>

                <Route
                    path="/"
                    element={<Home vehicles={vehicles} />}
                />

                {/* Kết quả tìm kiếm xe */}
                <Route path="/xe" element={<SearchResults />} />
                {/* Chi tiết xe */}
                <Route path="/xe/:code" element={<VehicleDetail account={renter} />} />

                {/* Xác nhận đặt thuê */}
                <Route path="/xac-nhan-dat-thue" element={customer ? <Booking renter={renter} /> : loginRedirect} />

                {/* Khu vực tài khoản khách hàng */}
                <Route element={customer
                    ? <AccountLayout renter={renter} onLogout={handleLogout} />
                    : loginRedirect
                }>

                    {/* Lượt thuê và chi tiết lượt thuê */}
                    <Route
                        path="/luot-thue/:id?"
                        element={
                            <MyRentals key={location.pathname} customerId={renter?.id} />
                        }
                    />

                    {/* Hồ sơ cá nhân */}
                    <Route
                        path="/ho-so"
                        element={
                            <Profile
                                renter={renter}
                                onSave={saveProfile}
                            />
                        }
                    />

                </Route>

                {/* Đăng nhập */}
                <Route
                    path="/dang-nhap"
                    element={renter
                        ? <Navigate to={staff ? '/nhan-vien' : '/'} replace />
                        : <Login onLogin={handleLogin} />
                    }
                />

                {/* Đăng ký */}
                <Route
                    path="/dang-ky"
                    element={renter
                        ? <Navigate to={staff ? '/nhan-vien' : '/'} replace />
                        : <Register />
                    }
                />

                {/* Đường dẫn không tồn tại */}
                <Route
                    path="*"
                    element={
                        <main className="container">
                            <h1>404 - Không tìm thấy trang</h1>
                        </main>
                    }
                />

            </Routes>

            <Footer />
        </>
    )
}

export default App
```

</details>

**[server/middleware/authMiddleware.js](server/middleware/authMiddleware.js)**

<details>
<summary>Mở mã nguồn · authMiddleware.js</summary>

```js
import { getUserById } from '../services/authService.js'

// Kiểm tra đăng nhập
export async function requireAuth(req, res, next) {

    try {

        if (!req.session.userId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập.'
            })
        }

        const user = await getUserById(
            req.session.userId
        )

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Tài khoản không còn tồn tại.'
            })
        }

        // Lưu thông tin người dùng vào request
        req.user = user

        next()

    } catch (error) {

        console.error('Lỗi xác thực:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Lỗi xác thực tài khoản.'
        })
    }
}
// Kiểm tra quyền truy cập
export function requireRole(...roles) {

    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập.'
            })
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền truy cập.'
            })
        }

        next()
    }
}
```

</details>

**Đọc theo tình huống.** Khách chưa đăng nhập chọn xe, đường dẫn xác nhận mang `code`, `pickup`, `dropoff`. Khi chuyển đến trang đăng nhập, App giữ query. Login gọi `onLogin(user)` để cập nhật header, rồi chọn trang theo vai trò và đường dẫn được cho phép. `replace` thay mục hiện tại trong lịch sử. Vào lại Hồ sơ cũng có thể dùng `location.state.from`.

**Hai tầng phân quyền.** React quyết định giao diện nào được mở. Express đọc `req.session.userId`, gọi `getUserById`, gán `req.user`, chuyển tiếp bằng `next()`. `requireRole('customer')` hoặc `requireRole('staff')` kiểm tra vai trò. Dù có đúng vai trò, truy vấn đơn của khách vẫn phải kiểm tra chủ sở hữu.

**Tạo nhân viên trong database thực hành.** Đăng ký tài khoản riêng qua form để có bcrypt hợp lệ. Tìm đúng ID. Chỉ trên database học tập của nhóm, thay 123 bằng ID đã xác nhận, không cấp quyền cho tài khoản khách đang dùng để đặt.

```sql
SELECT id, full_name, role FROM rong.users ORDER BY id DESC;
START TRANSACTION;
UPDATE rong.users SET role = 'staff'
WHERE id = 123 AND role = 'customer';
SELECT ROW_COUNT() AS so_dong_vua_doi;
SELECT id, full_name, role FROM rong.users WHERE id = 123;
```

Nếu vừa đổi đúng một dòng và đúng người, chạy `COMMIT;` trong cùng tab. Nếu chọn nhầm, chạy `ROLLBACK;` trước khi commit. Đăng nhập lại. Dùng hai cửa sổ có kho cookie riêng để so sánh `/api/staff/fleet` khi chưa đăng nhập, khi là khách và khi là nhân viên. Kỳ vọng lần lượt 401, 403, 200 sau khi ghép chương 21.

<a id="bai-14"></a>

## 14. Sửa hồ sơ, giấy phép và mật khẩu

Mở `/ho-so`. `AccountLayout` bố trí menu bên trái và chỗ render trang con. Profile ghép ba form riêng. Nếu đã đọc chương 12, hãy tìm các tên hàm sau trong controller và service đã mở.

| Thao tác | Dữ liệu và hàm | Tình huống cần hiểu |
|---|---|---|
| Sửa thông tin | `updateProfileApi → editProfile → updateProfile` | Bỏ trống số mới để giữ số hiện tại qua COALESCE. Không gửi dãy dấu chấm đang hiển thị. |
| Giấy phép | `updateLicenseApi → editLicense → updateLicense` | Lần đầu nhập đủ số. Lần sau có thể chỉ đổi hạng hoặc ngày. RIGHT lấy bốn số cuối. |
| Mật khẩu | `changePasswordApi → editPassword → changePassword` | So sánh mật khẩu cũ, kiểm tra mật khẩu mới và cập nhật có điều kiện theo hash trước đó. |

```sql
UPDATE users
SET license_number = COALESCE(?, license_number),
    license_class = ?, license_date = ?
WHERE id = ?
```

Các dấu hỏi được điền bởi mysql2. Khi số rỗng, service chuyển thành null. Khi trả về, `DATE_FORMAT` giữ chuỗi ngày cho input date. Giao diện chỉ nhận phần đuôi số, còn database lưu số đầy đủ. Hạng A1, A2, A và 12 chữ số là quy tắc của form trong bài. Ứng dụng chưa đối chiếu hồ sơ với cơ quan cấp phép.

**[client/src/pages/Account/AccountLayout.jsx](client/src/pages/Account/AccountLayout.jsx)**

<details>
<summary>Mở mã nguồn · AccountLayout.jsx</summary>

```jsx
import { NavLink, Outlet } from 'react-router'

import {
    CalendarDays,
    UserRound,
    LogOut
} from 'lucide-react'


import './AccountLayout.css'

export default function AccountLayout({ renter, onLogout }) {

    return (
        <div className="container account-layout">

            {/* SIDEBAR */}
            <aside className="account-sidebar">

                {/* Thông tin người dùng */}
                <div className="account-user">

                    <span className="account-avatar">
                        {renter.initials}
                    </span>

                    <strong>{renter.name}</strong>

                </div>

                {/* Menu tài khoản */}
                <nav aria-label="Tài khoản">

                    <NavLink to="/luot-thue">

                        <CalendarDays size={19} />

                        Lượt thuê của tôi

                    </NavLink>

                    <NavLink to="/ho-so">

                        <UserRound size={19} />

                        Hồ sơ cá nhân

                    </NavLink>

                </nav>

                <button type="button" className="account-exit logout-btn" onClick={onLogout}>
                    <LogOut size={19} /> Đăng xuất
                </button>
            </aside>

            {/* NỘI DUNG BÊN PHẢI */}
            <Outlet />

        </div>
    )
}
```

</details>

**[client/src/pages/Account/PersonalInfo.jsx](client/src/pages/Account/PersonalInfo.jsx)**

<details>
<summary>Mở mã nguồn · PersonalInfo.jsx</summary>

```jsx
import { useState } from 'react'
import { updateProfileApi } from '../../services/authApi'
export default function PersonalInfo({ renter, onSave }) {

    // Dữ liệu đang chỉnh sửa
    const [name, setName] = useState(renter.name)

    const [phone, setPhone] = useState('')

    // Thông báo
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    // Hủy thay đổi
    function cancel() {

        setName(renter.name)

        setPhone('')

        setMessage('')
    }

    // Lưu thay đổi
    async function submit(event) {

        event.preventDefault()

        if (loading) return

        const fullName = name.trim().replace(/\s+/g, ' ')
        const number = phone.trim()

        if (!fullName) {
            return setMessage('Vui lòng nhập họ và tên.')
        }

        if (number && !/^0\d{9}$/.test(number)) {
            return setMessage(
                'Nhập 10 chữ số, bắt đầu bằng số 0.'
            )
        }

        setLoading(true)
        setMessage('')

        try {

            const user = await updateProfileApi({
                fullName,
                phone: number
            })

            // Tạo chữ viết tắt cho avatar
            const initials = user.fullName
                .split(/\s+/)
                .slice(-2)
                .map(word => word[0])
                .join('')
                .toUpperCase()

            // Cập nhật giao diện
            onSave({
                name: user.fullName,
                initials,
                phone: user.phone.slice(0, 3)
                    + ' ••• •• '
                    + user.phone.slice(-2)
            })

            setName(user.fullName)
            setPhone('')

            setMessage('Cập nhật hồ sơ thành công!')

        } catch (error) {

            setMessage(
                error instanceof TypeError
                    ? 'Không kết nối được máy chủ.'
                    : error.message
            )

        } finally {

            setLoading(false)
        }
    }
    return (
        <form
            className="account-profile profile-form"
            onSubmit={submit}
            onChange={() => setMessage('')}
        >

            <h2>Thông tin cá nhân</h2>

            <div className="profile-person">

                {/* Avatar */}
                <span className="account-avatar">
                    {renter.initials}
                </span>

                <div className="profile-fields">

                    {/* Họ tên */}
                    <label className="register-field">

                        Họ và tên

                        <input
                            value={name}
                            maxLength={60}
                            onChange={e =>
                                setName(e.target.value)
                            }
                        />

                    </label>

                    {/* Số điện thoại */}
                    <label className="register-field">

                        Số điện thoại · {renter.phone}

                        <input
                            type="tel"
                            value={phone}
                            autoComplete="off"
                            placeholder="Để trống để giữ số cũ"
                            onChange={e =>
                                setPhone(e.target.value)
                            }
                        />

                    </label>

                </div>

            </div>

            {/* Thông báo */}
            <p role="status">
                {message}
            </p>

            {/* Nút thao tác */}
            <div className="profile-actions">

                <button
                    type="button"
                    onClick={cancel}
                >
                    Hủy thay đổi
                </button>

                <button
                    className="booking-submit"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>

            </div>

        </form>
    )
}
```

</details>

**[client/src/pages/Account/LicenseInfo.jsx](client/src/pages/Account/LicenseInfo.jsx)**

<details>
<summary>Mở mã nguồn · LicenseInfo.jsx</summary>

```jsx
import { useState } from 'react'
import { updateLicenseApi, licenseFields } from '../../services/authApi'
export default function LicenseInfo({ renter, onSave }) {

    // Thông tin đã lưu
    const saved = {
        number: '',
        grade: renter.licenseClass ?? 'A1',
        issued: renter.licenseDate ?? ''
    }

    // Dữ liệu đang chỉnh sửa
    const [form, setForm] = useState(saved)

    // Ẩn hiện số giấy phép
    const [show, setShow] = useState(false)

    // Thông báo
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    // Xử lý thay đổi dữ liệu
    function change(e) {

        const { name, value } = e.target

        setForm({
            ...form,
            [name]: value
        })

        setMessage('')
    }

    // Hủy thay đổi
    function cancel() {

        setForm(saved)

        setShow(false)

        setMessage('')
    }

    // Lưu thông tin
    async function submit(e) {
        e.preventDefault()
        if (loading) return

        const number = form.number.trim()

        if (number && !/^\d{12}$/.test(number)) {
            return setMessage('Số giấy phép cần đủ 12 chữ số.')
        }

        if (!form.issued) {
            return setMessage('Vui lòng chọn ngày cấp.')
        }

        setLoading(true)
        setMessage('')

        try {
            const user = await updateLicenseApi({ ...form, number })
            onSave(licenseFields(user))

            setForm({
                number: '',
                grade: user.licenseClass,
                issued: user.licenseDate
            })
            setShow(false)
            setMessage('Đã cập nhật giấy phép lái xe.')
        } catch (error) {
            setMessage(error instanceof TypeError
                ? 'Không kết nối được máy chủ.'
                : error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            className="account-profile profile-form"
            onSubmit={submit}
        >

            <h2>Giấy phép lái xe</h2>

            <p>{renter.license}</p>

            <div className="license-grid">

                {/* Số giấy phép */}
                <div className="register-field">

                    <label htmlFor="license-number">
                        Số giấy phép mới
                    </label>

                    <div className="license-input">

                        <input
                            id="license-number"
                            name="number"
                            type={show ? 'text' : 'password'}
                            inputMode="numeric"
                            autoComplete="off"
                            value={form.number}
                            onChange={change}
                        />

                        <button
                            type="button"
                            disabled={!form.number}
                            onClick={() => setShow(!show)}
                        >
                            {show ? 'Ẩn số' : 'Hiện số'}
                        </button>

                    </div>

                </div>

                {/* Hạng giấy phép */}
                <label className="register-field">

                    Hạng giấy phép

                    <select
                        name="grade"
                        value={form.grade}
                        onChange={change}
                    >
                        <option>A1</option>
                        <option>A2</option>
                        <option>A</option>
                    </select>

                </label>

                {/* Ngày cấp */}
                <label className="register-field">

                    Ngày cấp

                    <input
                        type="date"
                        name="issued"
                        value={form.issued}
                        onChange={change}
                    />

                </label>

            </div>

            <small>
                Để trống số mới nếu muốn giữ số cũ.
            </small>

            {/* Thông báo */}
            <p role="status">
                {message}
            </p>

            {/* Nút thao tác */}
            <div className="profile-actions">

                <button
                    type="button"
                    onClick={cancel}
                >
                    Hủy thay đổi
                </button>

                <button
                    type="submit"
                    className="booking-submit"
                    disabled={loading}
                >
                    {loading ? 'Đang lưu...' : 'Lưu giấy phép'}
                </button>

            </div>

        </form>
    )
}
```

</details>

**[client/src/pages/Account/AccountSecurity.jsx](client/src/pages/Account/AccountSecurity.jsx)**

<details>
<summary>Mở mã nguồn · AccountSecurity.jsx</summary>

```jsx
import { useState } from 'react'
import { changePasswordApi } from '../../services/authApi'
import {
    LockKeyhole,
    ChevronRight
} from 'lucide-react'

import PasswordInput from '../../components/PasswordInput/PasswordInput'


// Kiểm tra dữ liệu form
function validate(form) {

    const data = new FormData(form)

    const current = data.get('currentPassword')
    const next = data.get('newPassword')
    const confirm = data.get('confirmPassword')

    const errors = {}

    // Kiểm tra mật khẩu hiện tại
    if (!current.trim()) {
        errors.current = 'Nhập mật khẩu hiện tại.'
    }

    // Kiểm tra mật khẩu mới
    if (!next.trim() || next.length < 8) {

        errors.next = 'Mật khẩu mới cần ít nhất 8 ký tự.'

    } else if (next === current) {

        errors.next =
            'Mật khẩu mới đang trùng mật khẩu hiện tại.'

    }

    // Kiểm tra mật khẩu nhập lại
    if (!confirm) {

        errors.confirm = 'Nhập lại mật khẩu mới.'

    } else if (confirm !== next) {

        errors.confirm = 'Hai mật khẩu mới chưa khớp.'

    }

    return errors
}

export default function AccountSecurity() {

    const [mode, setMode] = useState('closed')

    const [errors, setErrors] = useState(null)
    const [loading, setLoading] = useState(false)

    const [message, setMessage] = useState('')

    const open = mode === 'editing'

    // Mở hoặc đóng form
    function toggle() {

        if (loading) return

        setErrors(null)
        setMessage('')

        setMode(open ? 'closed' : 'editing')
    }

    // Xử lý khi nhấn nút kiểm tra
    // Xử lý đổi mật khẩu
    async function submit(e) {

        e.preventDefault()

        if (loading) return

        const form = e.currentTarget

        const result = validate(form)

        setErrors(result)
        setMessage('')

        if (Object.keys(result).length > 0) {
            return
        }

        const data = new FormData(form)

        setLoading(true)

        try {

            await changePasswordApi({
                currentPassword: data.get('currentPassword'),
                newPassword: data.get('newPassword'),
                confirmPassword: data.get('confirmPassword')
            })

            form.reset()

            setErrors(null)

            setMode('closed')

            setMessage('Đổi mật khẩu thành công!')

        } catch (error) {

            setMessage(
                error instanceof TypeError
                    ? 'Không kết nối được máy chủ.'
                    : error.message
            )

        } finally {

            setLoading(false)
        }
    }

    // Kiểm tra lại khi người dùng sửa dữ liệu
    function change(e) {

        if (errors) {
            setErrors(validate(e.currentTarget))
        }
    }

    return (
        <section className="account-profile account-security">

            <h2>Bảo mật tài khoản</h2>

            {/* Nút mở form */}
            <button
                type="button"
                className="security-toggle"
                aria-expanded={open}
                onClick={toggle}
            >

                <LockKeyhole
                    size={19}
                    aria-hidden="true"
                />

                Đổi mật khẩu

                <ChevronRight
                    size={19}
                    aria-hidden="true"
                />

            </button>

            {/* Form đổi mật khẩu */}
            {open && (

                <form
                    className="register-form"
                    noValidate
                    onSubmit={submit}
                    onChange={change}
                >


                    {/* Mật khẩu hiện tại */}
                    <PasswordInput
                        name="currentPassword"
                        label="Mật khẩu hiện tại"
                        placeholder="Nhập mật khẩu hiện tại"
                        error={errors?.current}
                    />

                    {/* Mật khẩu mới */}
                    <PasswordInput
                        name="newPassword"
                        label="Mật khẩu mới"
                        placeholder="Nhập mật khẩu mới"
                        autoComplete="new-password"
                        minLength={8}
                        hint="Tối thiểu 8 ký tự"
                        error={errors?.next}
                    />

                    {/* Xác nhận mật khẩu */}
                    <PasswordInput
                        name="confirmPassword"
                        label="Nhập lại mật khẩu mới"
                        placeholder="Nhập lại mật khẩu mới"
                        autoComplete="new-password"
                        error={errors?.confirm}
                    />

                    {/* Nút thao tác */}
                    <div className="profile-actions">

                        <button
                            type="button"
                            onClick={toggle}
                        >
                            Hủy
                        </button>

                        <button
                            type="submit"
                            className="booking-submit"
                            disabled={loading}
                        >
                            {loading ? 'Đang cập nhật...' : 'Đổi mật khẩu'}
                        </button>

                    </div>

                </form>

            )}

            {/* Thông báo */}
            {message && (
                <p role="status">
                    {message}
                </p>
            )}

        </section>
    )
}
```

</details>

**[client/src/pages/Account/Profile.jsx](client/src/pages/Account/Profile.jsx)**

<details>
<summary>Mở mã nguồn · Profile.jsx</summary>

```jsx
import { Link } from 'react-router'
import { useState, useEffect } from 'react'
import PersonalInfo from './PersonalInfo'
import LicenseInfo from './LicenseInfo'
import AccountSecurity from './AccountSecurity'
import { getMyRentalsApi } from '../../services/rentalApi'

export default function Profile({ renter, onSave }) {
// Danh sách đơn thuê
const [orders, setOrders] = useState([])

const [loading, setLoading] = useState(true)

const [error, setError] = useState('')

const [now, setNow] = useState(Date.now)

// Lấy lịch sử thuê từ database
useEffect(() => {

    let active = true

    async function loadRentals() {

        setLoading(true)
        setError('')

        try {

            const data = await getMyRentalsApi()

            if (active) {
                setOrders(data)
            }

        } catch (err) {

            if (active) {
                setError(err.message)
            }

        } finally {

            if (active) {
                setLoading(false)
            }
        }
    }

    loadRentals()

    return () => {
        active = false
    }

}, [renter.id])

// Cập nhật thời gian mỗi phút
useEffect(() => {

    const timer = setInterval(() => {
        setNow(Date.now())
    }, 60000)

    return () => clearInterval(timer)

}, [])

// Tìm các lượt thuê sắp tới
const upcoming = orders.filter(order =>

    order.status === 'pending' &&
    Date.parse(order.pickup + ':00+07:00') > now

).sort((a, b) =>

    a.pickup.localeCompare(b.pickup)

)

// Lấy lượt thuê gần nhất
const next = upcoming[0]
return (
    <main>

        <h1>Hồ sơ cá nhân</h1>

        <p>
            Thông tin liên hệ và giấy phép lái xe.
        </p>

        <div className="profile-grid">

            {/* CỘT TRÁI */}
            <div>

                <PersonalInfo
                    renter={renter}
                    onSave={onSave}
                />
                <LicenseInfo
                    renter={renter}
                    onSave={onSave}
                />

                <AccountSecurity />

            </div>

            {/* CỘT PHẢI */}
            <aside className="account-profile">

                <h2>Thông tin thuê xe</h2>

                <Link to="/luot-thue">
                    Xem tất cả lượt thuê →
                </Link>

                {loading ? (

                    <p>Đang tải thông tin thuê xe...</p>

                ) : error ? (

                    <p role="alert">{error}</p>

                ) : !next ? (

                    <>
                        <p>Chưa có lượt thuê sắp tới.</p>

                        <Link to="/#thue-xe">
                            Tìm xe ngay →
                        </Link>
                    </>

                ) : (

                    <>
                        <p>
                            {upcoming.length} lượt thuê sắp tới
                        </p>

                        {next.image && (
                            <img
                                src={next.image}
                                alt={next.vehicleName}
                            />
                        )}

                        <strong>
                            {next.vehicleName}
                        </strong>

                        <p>
                            {next.code} · {next.plate}
                        </p>

                        <p>
                            Nhận xe · {new Date(next.pickup)
                                .toLocaleString('vi-VN')}
                        </p>

                        <p>
                            Trả xe · {new Date(next.dropoff)
                                .toLocaleString('vi-VN')}
                        </p>

                        <strong>
                            {next.total.toLocaleString('vi-VN')} đ
                        </strong>

                        <Link to={`/luot-thue/${next.id}`}>
                            Chi tiết đơn {next.id} →
                        </Link>
                    </>

                )}

            </aside>

        </div>

    </main>
)
}
```

</details>
[client/src/pages/Account/AccountLayout.css](client/src/pages/Account/AccountLayout.css)

```css
.account-layout {
    display: grid;

    grid-template-columns: 230px minmax(0, 1fr);

    gap: 28px;

    max-width: 1440px;
    padding-block: 32px;
}

.profile-grid {
    display: grid;

    grid-template-columns:
        minmax(0, 2fr)
        minmax(300px, 1fr);

    align-items: start;
    gap: 18px;

    overflow-wrap: anywhere;
}
```

`onSave(changes)` đưa kết quả về App. Việc ghép `{...prev, ...changes}` giữ các trường khác. Nếu muốn biết thao tác đã lưu thật, đăng xuất, đăng nhập lại và quan sát dữ liệu từ `/api/auth/me`. Sau đổi mật khẩu thử đăng nhập mới bằng cả hai mật khẩu. Các phiên cũ trên thiết bị khác chưa có bước thu hồi toàn bộ. Cột lịch sắp tới của Profile dùng `getMyRentalsApi` từ chương 20.

<a id="bai-15"></a>

## 15. Tìm xe, lọc nhiều lựa chọn và sắp xếp

Chọn hai ngày ở trang chủ. Quan sát URL trang `/xe`. Thử thêm hai hãng rồi bấm quay lại. Bộ lọc dùng query string để người khác có thể mở đúng tìm kiếm. `get('price')` lấy một giá trị, còn `getAll('brand')` đọc được nhiều hãng. `append` thêm lựa chọn, `delete` bỏ lựa chọn và `set` thay một giá trị. Mỗi lần sửa hãy nhìn xem `pickup` và `dropoff` có còn trong URL không.

```js
const vehicles = availability?.vehicles ?? []
const brandOptions = [...new Set(vehicles.map(v => v.brand))]
```

Trước khi có kết quả, giá trị dự phòng là mảng rỗng nên có thể gọi map. Set loại trùng tên hãng. Danh sách lấy trực tiếp từ phản hồi của khoảng thời gian hiện tại. Chỉ áp dụng bộ lọc kiểu xe, hãng và giá lên các xe server trả về. `filter` tạo mảng mới, vì vậy gọi `sort` trên kết quả không đảo thứ tự mảng nguồn.

**[client/src/pages/SearchResults/ScheduleBar.jsx](client/src/pages/SearchResults/ScheduleBar.jsx)**

<details>
<summary>Mở mã nguồn · ScheduleBar.jsx</summary>

```jsx
import { useState } from 'react'
import { CalendarDays, Motorbike } from 'lucide-react'
import checkSearch from '../../utils/checkSearch'

export default function ScheduleBar({
    params,
    types,
    options,
    onUpdate
}) {
    const [message, setMessage] = useState('')

    const selected = types.length > 1
        ? 'keep'
        : (types[0] || '')

    function handleSubmit(event) {
        event.preventDefault()

        const data = new FormData(event.currentTarget)

        // Sao chép các bộ lọc hiện tại
        const next = new URLSearchParams(params)

        // Cập nhật thời gian thuê
        next.set('pickup', data.get('pickup'))
        next.set('dropoff', data.get('dropoff'))

        // Cập nhật loại xe
        const type = data.get('type')

        if (type !== 'keep') {
            if (type) {
                next.set('type', type)
            } else {
                next.delete('type')
            }
        }

        // Kiểm tra lịch thuê
        const { error } = checkSearch(next)

        if (error) {
            setMessage(error)
            return
        }

        setMessage('')
        onUpdate(next)
    }
        return (
        <form
            className="schedule-bar"
            onSubmit={handleSubmit}
            onChange={() => setMessage('')}
            noValidate
        >

            {/* Nhận xe */}
            <label>
                <CalendarDays size={21} />

                <span>Nhận xe</span>

                <input
                    type="datetime-local"
                    name="pickup"
                    defaultValue={params.get('pickup')}
                    required
                />
            </label>

            {/* Trả xe */}
            <label>
                <CalendarDays size={21} />

                <span>Trả xe</span>

                <input
                    type="datetime-local"
                    name="dropoff"
                    defaultValue={params.get('dropoff')}
                    required
                />
            </label>

            {/* Loại xe */}
            <label>
                <Motorbike size={22} />

                <span>Loại xe</span>

                <select
                    key={selected}
                    name="type"
                    defaultValue={selected}
                >

                    {types.length > 1 && (
                        <option value="keep">
                            Giữ {types.length} loại đã chọn
                        </option>
                    )}

                    <option value="">
                        Tất cả loại xe
                    </option>

                    {options.map(option => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}

                </select>
            </label>

            {/* Nút cập nhật */}
            <button type="submit">
                Cập nhật
            </button>

            {/* Thông báo lỗi */}
            {message && (
                <small role="alert">
                    {message}
                </small>
            )}

        </form>
    )
}
```

</details>

**[client/src/pages/SearchResults/SearchResults.jsx](client/src/pages/SearchResults/SearchResults.jsx)**

<details>
<summary>Mở mã nguồn · SearchResults.jsx</summary>

```jsx
import { Link, useSearchParams } from 'react-router'
import checkSearch from '../../utils/checkSearch'

import VehicleCard from '../../components/VehicleCard/VehicleCard'
import ScheduleBar from './ScheduleBar'

import './SearchResults.css'
import { useState, useEffect } from 'react'
import { fetchVehicles } from '../../services/vehicleApi'

function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short'
    })
}
export default function SearchResults() {
    const [params, setParams] = useSearchParams()

    const { error, days, price } = checkSearch(params)
    // Lấy thời gian từ URL
    const pickup = params.get('pickup')
    const dropoff = params.get('dropoff')

    // Kết quả kiểm tra lịch từ backend
    const [availability, setAvailability] = useState(null)
    // Danh sách xe lấy trực tiếp từ MySQL
    const vehicles = availability?.vehicles ?? []

    // Danh sách kiểu xe
    const typeOptions = [
        ...new Set(vehicles.map(v => v.type))
    ]

    // Danh sách hãng xe
    const brandOptions = [
        ...new Set(vehicles.map(v => v.brand))
    ]

    useEffect(() => {

        if (error) return

        let ignore = false

        async function loadAvailableVehicles() {

            try {

                const data = await fetchVehicles(pickup, dropoff)

                if (!ignore) {
                    setAvailability({
                        pickup,
                        dropoff,
                        vehicles: data,
                        message: ''
                    })
                }

            } catch (err) {

                if (!ignore) {
                    setAvailability({
                        pickup,
                        dropoff,
                        vehicles: [],
                        message: err.message
                    })
                }
            }
        }

        loadAvailableVehicles()

        return () => {
            ignore = true
        }

    }, [pickup, dropoff, error])

    // Trường hợp lịch thuê không hợp lệ
    if (error) {
        return (
            <main className="container search-results">

                <h1>{error}</h1>

                <Link to="/#thue-xe">
                    Đổi lịch thuê
                </Link>

            </main>
        )
    }
    // Đang kiểm tra lịch thuê
    if (
        !availability ||
        availability.pickup !== pickup ||
        availability.dropoff !== dropoff
    ) {
        return (
            <main className="container search-results">
                <p>Đang tìm xe phù hợp...</p>
            </main>
        )
    }

    // Lỗi khi gọi API
    if (availability.message) {
        return (
            <main className="container search-results">

                <h2>Không thể tìm xe</h2>

                <p>{availability.message}</p>

                <Link to="/#thue-xe">
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }

    // Các bộ lọc hiện tại
    const types = params.getAll('type')
        .filter(t => t !== 'Tất cả loại xe')

    const brands = params.getAll('brand')

    const sort = params.get('sort') || 'asc'

    function updateFilter(event) {
        const { name, value, checked, type } = event.target

        const next = new URLSearchParams(params)

        // Xử lý checkbox
        if (type === 'checkbox') {

            next.delete('type', 'Tất cả loại xe')

            if (checked) {
                next.append(name, value)
            } else {
                next.delete(name, value)
            }

        } else {
            // Xử lý dropdown
            next.set(name, value)
        }

        setParams(next, { replace: true })
    }

    function resetFilters() {
        const next = new URLSearchParams(params)

        next.delete('type')
        next.delete('brand')
        next.delete('price')

        setParams(next, { replace: true })
    }

    function renderOptions(name, options) {
        return options.map(option => (
            <label key={option}>

                <input
                    type="checkbox"
                    name={name}
                    value={option}
                    checked={params.getAll(name).includes(option)}
                    onChange={updateFilter}
                />

                {option}

            </label>
        ))
    }

    // Lọc danh sách xe
    const results = vehicles.filter(vehicle => {

        // Lọc theo kiểu xe
        if (types.length && !types.includes(vehicle.type)) {
            return false
        }

        // Lọc theo hãng xe
        if (brands.length && !brands.includes(vehicle.brand)) {
            return false
        }

        // Lọc theo giá thuê
        const p = vehicle.dailyPrice

        if (price === 'low') {
            return p < 150000
        }

        if (price === 'mid') {
            return p >= 150000 && p <= 200000
        }

        if (price === 'high') {
            return p > 200000
        }
        return !price || price === 'all'
    })
    // Sắp xếp theo giá thuê
    results.sort((a, b) => {
        if (sort === 'desc') {
            return b.dailyPrice - a.dailyPrice
        }

        return a.dailyPrice - b.dailyPrice
    })
    return (
        <main className="container search-results">

            <ScheduleBar
                key={params.get('pickup') + params.get('dropoff')}
                params={params}
                types={types}
                options={typeOptions}
                onUpdate={setParams}
            />

            <h1>Kết quả tìm xe</h1>

            {/* Thời gian thuê */}
            <p>
                {formatTime(params.get('pickup'))}
                {' – '}
                {formatTime(params.get('dropoff'))}
                {' · '}
                {days} ngày
            </p>

            {/* Bố cục kết quả */}
            <div className="results-layout">

                {/* SIDEBAR BÊN TRÁI */}
                <aside className="vehicle-filters">

                    {/* Tiêu đề bộ lọc */}
                    <div className="filter-heading">

                        <strong>Bộ lọc</strong>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Đặt lại
                        </button>

                    </div>

                    {/* Kiểu xe */}
                    <fieldset>

                        <legend>Kiểu xe</legend>

                        {renderOptions('type', typeOptions)}

                    </fieldset>

                    {/* Giá thuê */}
                    <label className="filter-price">

                        Giá thuê / ngày

                        <select
                            name="price"
                            value={price || 'all'}
                            onChange={updateFilter}
                        >
                            <option value="all">
                                Tất cả mức giá
                            </option>

                            <option value="low">
                                Dưới 150.000 đ
                            </option>

                            <option value="mid">
                                150.000 – 200.000 đ
                            </option>

                            <option value="high">
                                Trên 200.000 đ
                            </option>

                        </select>

                    </label>

                    {/* Hãng xe */}
                    <fieldset>

                        <legend>Hãng xe</legend>

                        {renderOptions('brand', brandOptions)}
                    </fieldset>

                </aside>

                {/* DANH SÁCH XE BÊN PHẢI */}
                <section>

                    {/* Thanh công cụ */}
                    <div className="results-toolbar">

                        <h2 aria-live="polite">
                            {results.length} xe phù hợp
                        </h2>

                        <select
                            name="sort"
                            value={sort}
                            onChange={updateFilter}
                            aria-label="Sắp xếp theo giá"
                        >
                            <option value="asc">
                                Giá thấp đến cao
                            </option>

                            <option value="desc">
                                Giá cao đến thấp
                            </option>
                        </select>

                    </div>

                    {/* Không có kết quả */}
                    {results.length === 0 && (
                        <p>
                            Không có xe phù hợp.
                            Thử đổi bộ lọc hoặc nhấn Đặt lại.
                        </p>
                    )}

                    {/* Danh sách xe */}
                    <div className="vehicle-grid">

                        {results.map(vehicle => (
                            <VehicleCard
                                key={vehicle.code}
                                vehicle={vehicle}
                                days={days}
                            />
                        ))}

                    </div>

                </section>

            </div>



        </main>
    )
}
```

</details>

**Điểm cần theo dõi trong effect.** Nếu chọn lịch A rồi lập tức chuyển sang lịch B, phản hồi của A có thể về muộn hơn. Hàm dọn effect đặt `ignore` cho yêu cầu cũ. Component còn kiểm tra hai mốc trong kết quả để không hiển thị giá của lịch cũ dưới tiêu đề lịch mới. Việc bỏ qua phản hồi không đồng nghĩa hủy truy vấn trên máy chủ.

**Ca biên.** Giá 149.999 thuộc low, 150.000 và 200.000 thuộc mid, 200.001 thuộc high. Chọn một giá không có xe, kiểm tra thông báo trống rồi đặt lại bộ lọc. Xem `ScheduleBar` xử lý việc giữ nhiều lựa chọn khi chỉ thay lịch.

<a id="bai-16"></a>

## 16. Trang chi tiết, ảnh xe và lịch 12 ngày

Từ thẻ kết quả, theo `Link` mang cả mã và chuỗi tìm kiếm. `VehicleDetail` tìm chiếc cụ thể bằng `code`. Giá hiển thị dùng số ngày hợp lệ nhân `dailyPrice`. Khi người dùng đổi giờ, component yêu cầu kiểm tra lại đúng xe trong danh sách trống và quyết định có cho bấm tiếp hay không.

**[client/src/pages/VehicleDetail/VehicleDetail.jsx](client/src/pages/VehicleDetail/VehicleDetail.jsx)**

<details>
<summary>Mở mã nguồn · VehicleDetail.jsx</summary>

```jsx
import { Link, useParams, useSearchParams } from 'react-router'
import { listVehicles } from '../Staff/data'
import checkSearch from '../../utils/checkSearch'
import VehicleGallery from './VehicleGallery'
import { Cog, Motorbike, Gauge, Factory, Check, MapPin } from 'lucide-react'
import VehicleCalendar from './VehicleCalendar'
import './VehicleDetail.css'
import { useState, useEffect } from 'react'
import { fetchVehicles } from '../../services/vehicleApi'

export default function VehicleDetail({ account }) {
    const { code } = useParams()
    const [params, setParams] = useSearchParams()

    // Tìm xe theo mã
    const vehicle = listVehicles().find(item => !item.maintenance && item.code === code)

    // Kiểm tra lịch thuê
    const { days, error, start, end } = checkSearch(params)

    // Lấy thời gian nhận và trả xe
    const pickup = params.get('pickup')
    const dropoff = params.get('dropoff')

    // Kết quả kiểm tra lịch thuê
    const [availability, setAvailability] = useState(null)

    useEffect(() => {

        if (error || !vehicle) return

        let ignore = false

        async function checkAvailability() {

            try {

                const vehicles = await fetchVehicles(
                    pickup,
                    dropoff
                )

                // Kiểm tra xe có nằm trong danh sách xe trống
                const available = vehicles.some(
                    item => item.code === code
                )

                if (!ignore) {
                    setAvailability({
                        code,
                        pickup,
                        dropoff,
                        available,
                        message: ''
                    })
                }

            } catch (err) {

                if (!ignore) {
                    setAvailability({
                        code,
                        pickup,
                        dropoff,
                        available: false,
                        message: err.message
                    })
                }
            }
        }

        checkAvailability()

        return () => {
            ignore = true
        }

    }, [code, pickup, dropoff, error, Boolean(vehicle)])

    // Kiểm tra kết quả có khớp lịch hiện tại không
    const checking = !error && (
        !availability ||
        availability.code !== code ||
        availability.pickup !== pickup ||
        availability.dropoff !== dropoff
    )

    // Lỗi kết nối API
    const apiError = !error && !checking
        ? availability?.message
        : ''

    // Kiểm tra lịch thuê từ backend
    const busy = !error &&
        !checking &&
        !apiError &&
        !availability?.available

    // Đường dẫn quay lại
    const backTo = error
        ? '/#thue-xe'
        : '/xe?' + params.toString()

    // Không tìm thấy xe
    if (!vehicle) {
        return (
            <main className="container vehicle-detail">

                <h1>Không tìm thấy xe</h1>

                <Link to={backTo}>
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }
    // Thay đổi ngày giờ thuê
    function changeTime(event) {
        const next = new URLSearchParams(params)

        next.set(event.target.name, event.target.value)

        setParams(next, { replace: true })
    }

    // Định dạng giá thuê
    const price = vehicle.dailyPrice.toLocaleString('vi-VN')
    // Dữ liệu chuyển sang bước đặt xe
    const bookingParams = new URLSearchParams({
        code: vehicle.code,
        pickup: params.get('pickup') || '',
        dropoff: params.get('dropoff') || ''
    })
    return (
        <main className="container vehicle-detail">

            {/* Quay lại */}
            <Link to={backTo}>
                ← Quay lại tìm xe
            </Link>

            <div className="detail-layout">

                {/* THÔNG TIN XE BÊN TRÁI */}
                <section className="detail-info">

                    <h1>{vehicle.name}</h1>

                    <p>
                        {vehicle.code} · {vehicle.plate}
                    </p>

                    {/*Thư viện ảnh xe */}
                    <VehicleGallery
                        key={vehicle.code}
                        vehicle={vehicle}
                    />

                    {/* Thông số kỹ thuật */}
                    <ul className="detail-specs">

                        <li><Cog size={19} aria-hidden="true" />
                            {vehicle.cc} cc</li>

                        <li><Motorbike size={19} aria-hidden="true" />
                            {vehicle.type}</li>

                        <li><Gauge size={19} aria-hidden="true" />
                            {vehicle.km.toLocaleString('vi-VN')} km
                        </li>

                        <li><Factory size={19} aria-hidden="true" />
                            {vehicle.brand}</li>

                    </ul>

                    {/* Thông tin và trang bị xe */}
                    <div className="detail-overview">

                        <div>
                            <h2>Thông tin xe</h2>
                            <p>{vehicle.description}</p>
                        </div>

                        <div>
                            <h2>Trang bị kèm theo</h2>

                            <ul className="detail-gear">

                                {[
                                    '2 mũ bảo hiểm',
                                    'Áo mưa',
                                    'Giá đỡ điện thoại'
                                ].map(item => (

                                    <li key={item}>
                                        <Check size={17} aria-hidden="true" />
                                        {item}
                                    </li>

                                ))}

                            </ul>
                        </div>

                    </div>

                    {/* Điều kiện thuê xe */}
                    <details className="rent-rules">

                        <summary>Điều kiện thuê</summary>

                        <p>
                            Mang theo giấy phép lái xe và mã đặt thuê
                            khi nhận xe.
                        </p>

                        <p>
                            Bạn có thể hủy trước giờ nhận nếu xe
                            chưa được bàn giao.
                        </p>

                    </details>

                </section>
                {/* KHUNG THUÊ XE BÊN PHẢI */}
                <aside className="rent-sidebar">

                    <div className="rent-box">

                        <h2>{price} đ / ngày</h2>

                        {/* Ngày nhận xe */}
                        <label>
                            Nhận xe

                            <input
                                type="datetime-local"
                                name="pickup"
                                value={params.get('pickup') || ''}
                                onChange={changeTime}
                            />
                        </label>

                        {/* Ngày trả xe */}
                        <label>
                            Trả xe

                            <input
                                type="datetime-local"
                                name="dropoff"
                                value={params.get('dropoff') || ''}
                                onChange={changeTime}
                            />
                        </label>

                        {/* Kiểm tra lịch và tính tiền */}
                        {error ? (
                            <p role="alert">{error}</p>
                        ) : (
                            <>
                                <p>
                                    {days} ngày × {price} đ
                                </p>

                                <div className="rent-total">

                                    <b>Tổng dự kiến</b>

                                    <strong>
                                        {(days * vehicle.dailyPrice)
                                            .toLocaleString('vi-VN')} đ
                                    </strong>

                                </div>
                            </>
                        )}

                        <small>
                            Mỗi 24 giờ tính 1 ngày.
                            Phần lẻ tính thêm 1 ngày.
                        </small>

                        {/* Đang kiểm tra lịch thuê */}
                        {checking && (
                            <p className="rent-checking">
                                Đang kiểm tra lịch thuê...
                            </p>
                        )}

                        {/* Lỗi kết nối */}
                        {apiError && (
                            <p role="alert" className="rent-error">
                                {apiError}
                            </p>
                        )}

                        {/* Xe còn trống */}
                        {!error && !checking && !apiError && !busy && (
                            <p className="rent-available">
                                ✓ Xe còn trống trong thời gian đã chọn
                            </p>
                        )}

                        {/* Thông báo trùng lịch */}
                        {busy && (
                            <p role="alert" className="rent-error">
                                Xe không còn trống trong thời gian này.
                                Hãy chọn lịch thuê khác.
                            </p>
                        )}

                        {/* Nút tiếp tục đặt xe */}
                        {error || busy || checking || apiError ? (

                            <button
                                className="rent-next"
                                type="button"
                                disabled
                            >
                                Tiếp tục đặt xe
                            </button>

                        ) : (

                            <Link
                                className="rent-next"
                                to={account
                                    ? '/xac-nhan-dat-thue?' + bookingParams
                                    : '/dang-nhap?' + bookingParams}
                            >
                                Tiếp tục đặt xe
                            </Link>

                        )}

                        <small className="rent-note">
                            {account
                                ? 'Kiểm tra thông tin trước khi xác nhận.'
                                : 'Đăng nhập để kiểm tra thông tin trước khi xác nhận.'}
                        </small>

                    </div>

                    {/* Địa điểm nhận xe */}
                    <section className="rent-box rent-location">

                        <h3>
                            <MapPin size={19} aria-hidden="true" />
                            Địa điểm nhận xe
                        </h3>

                        <p>
                            Cửa hàng Rong · 123 Đường Láng, Đống Đa, Hà Nội
                        </p>

                        <details>

                            <summary>Xem hướng dẫn nhận xe</summary>

                            <p>
                                Đưa mã đặt thuê và giấy phép lái xe cho nhân viên.
                                Cùng kiểm tra biển số, số km và tình trạng xe
                                trước khi nhận.
                            </p>

                        </details>

                    </section>

                </aside>

            </div>

            {/* Lịch trống của xe */}
            {!error && (
                <VehicleCalendar
                    key={`${code}-${pickup.slice(0, 10)}`}
                    code={code}
                    startDate={pickup.slice(0, 10)}
                    start={start}
                    end={end}
                />
            )}

        </main>
    )
}
```

</details>

**[client/src/pages/VehicleDetail/VehicleCalendar.jsx](client/src/pages/VehicleDetail/VehicleCalendar.jsx)**

<details>
<summary>Mở mã nguồn · VehicleCalendar.jsx</summary>

```jsx
import { useState, useEffect } from 'react'
import { fetchVehicleCalendar } from '../../services/vehicleApi'

export default function VehicleCalendar({
    code,
    startDate,
    start,
    end
}) {

    const [calendar, setCalendar] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Lấy lịch thuê từ backend
    useEffect(() => {

        let ignore = false

        async function loadCalendar() {

            try {

                const data = await fetchVehicleCalendar(
                    code,
                    startDate
                )

                if (!ignore) {
                    setCalendar(data)
                }

            } catch (err) {

                if (!ignore) {
                    setError(err.message)
                }

            } finally {

                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadCalendar()

        return () => {
            ignore = true
        }

    }, [code, startDate])

    // Đang tải dữ liệu
    if (loading) {
        return (
            <section className="vehicle-calendar">
                <h2>Lịch trống</h2>
                <p>Đang tải lịch thuê xe...</p>
            </section>
        )
    }

    // Lỗi kết nối
    if (error) {
        return (
            <section className="vehicle-calendar">
                <h2>Lịch trống</h2>
                <p role="alert">{error}</p>
            </section>
        )
    }

    return (
        <section className="vehicle-calendar">

            <h2>Lịch trống</h2>

            <p>
                Viền cam đánh dấu các ngày bạn chọn.
            </p>

            <ul>

                {calendar.map(item => {

                    // Ngày hiện tại
                    const day = new Date(
                        item.day + 'T00:00:00'
                    )

                    // Ngày tiếp theo
                    const next = new Date(day)

                    next.setDate(next.getDate() + 1)

                    // Kiểm tra lịch thuê từ MySQL
                    const busy = item.busy

                    // Kiểm tra ngày đang chọn
                    const selected =
                        day < end && next > start

                    return (
                        <li
                            key={item.day}
                            data-busy={busy}
                            data-selected={selected}
                        >

                            <span>
                                {day.toLocaleDateString(
                                    'vi-VN',
                                    { weekday: 'short' }
                                )}
                            </span>

                            <strong>
                                {day.getDate()}/
                                {day.getMonth() + 1}
                            </strong>

                            <small>
                                {busy ? 'Có đơn' : 'Trống'}
                            </small>

                        </li>
                    )
                })}

            </ul>

            <small>
                Ngày có đơn vẫn có thể thuê ngoài
                khung giờ đã đặt.
            </small>

        </section>
    )
}
```

</details>

**[client/src/pages/VehicleDetail/VehicleGallery.jsx](client/src/pages/VehicleDetail/VehicleGallery.jsx)**

<details>
<summary>Mở mã nguồn · VehicleGallery.jsx</summary>

```jsx
import { useState } from 'react'

export default function VehicleGallery({ vehicle }) {

    const [active, setActive] = useState(0)

    const photos = (vehicle.photos || [vehicle.image]).map((src, i) => ({
        src,
        label: 'Ảnh xe ' + (i + 1)
    }))

    return (
        <div className="vehicle-gallery">

            {/* Ảnh chính */}
            <img
                className="gallery-main"
                src={photos[active].src}
                alt={`${vehicle.name} · ${photos[active].label}`}
            />

            {/* Danh sách ảnh nhỏ */}
            <div className="gallery-thumbs">

                {photos.map((photo, index) => (

                    <button
                        key={index}
                        type="button"
                        aria-label={photo.label}
                        aria-pressed={active === index}
                        onClick={() => setActive(index)}
                    >
                        <img
                            src={photo.src}
                            alt=""
                        />
                    </button>

                ))}

            </div>

        </div>
    )
}
```

</details>
[client/src/pages/VehicleDetail/VehicleDetail.css](client/src/pages/VehicleDetail/VehicleDetail.css)

```css
.detail-layout {
    display: grid;

    grid-template-columns:
        minmax(0, 1.6fr)
        minmax(320px, 1fr);

    align-items: start;
    gap: 24px;

    margin-top: 18px;
}

.gallery-main {
    border-radius: var(--border-radius);
}

.gallery-thumbs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;

    margin-top: 10px;
}
```

**Tách hai câu hỏi.** Lịch 12 ngày báo có bất kỳ lượt thuê nào chạm vào ngày đó. Nút đặt cần biết một khoảng giờ cụ thể. Xe bận sáng thứ Bảy vẫn có thể được đặt từ chiều cùng ngày. Mở `getVehicleCalendar` ở chương 10. CTE đệ quy tạo ngày đầu với n=1, mỗi lần cộng một ngày cho tới 12. EXISTS kiểm tra khoảng từ đầu ngày đến đầu ngày kế. `selected` trong React biểu diễn lựa chọn của khách độc lập với `busy` của xe.

**Ảnh và mã xe.** Gallery dùng index của ảnh đang chọn. Trong bản hiện tại `getAllVehicles` chỉ JOIN ảnh bìa và `initialFleet` tạo `photos: [image]`. Vì thế dù trang nhân viên đã lưu hai ảnh, trang khách vẫn có thể chỉ thấy một. Muốn mở rộng, cần trả danh sách URL theo `sort_order` và giữ mảng này khi chuyển dữ liệu. JOIN mọi ảnh vào danh sách xe mà không gom nhóm sẽ làm một chiếc xuất hiện nhiều thẻ.

**Kiểm tra.** Chọn lịch hợp lệ, đổi giờ trả sớm hơn giờ nhận rồi sửa lại. Trước khi đi tiếp, đối chiếu mã xe ở URL với mã trên thẻ. Chưa đăng nhập thì sau đăng nhập phải quay lại đúng lịch đã chọn.

<a id="bai-17"></a>

## 17. Từ form xác nhận đến hợp đồng API

Trong `Booking.jsx`, tìm `params.get('code')`, `checkSearch(params)`, `confirmed` và `handleSubmit`. Đừng vội đọc toàn bộ JSX. Trước hết xác định trường nào người dùng được quyết định.

| Dữ liệu | Nguồn được dùng khi tạo đơn |
|---|---|
| code, pickup, dropoff, note, confirmed | Form khách gửi, controller kiểm tra lại |
| customerId | `req.user.id` từ middleware |
| vehicle_id, dailyPrice | Câu SELECT xe và loại xe trong transaction |
| days, total | Server tính lại khi ghi |
| rentalCode, status, địa điểm | Mã sinh tại server, trạng thái pending, nhận ở cửa hàng Rong |

```js
const result = await createRentalApi({
    code,
    pickup: params.get('pickup'),
    dropoff: params.get('dropoff'),
    note: note.trim(),
    confirmed
})
```

Đây là đối tượng JavaScript trước khi `JSON.stringify` chuyển thành chuỗi cho phần thân HTTP. `confirmed` phải là boolean true. Ghi chú tối đa 300 ký tự. Khóa nút khi `loading` tránh bấm nhiều lần trong cùng giao diện. Hai người dùng khác nhau vẫn có thể gửi gần như đồng thời.

**[client/src/services/rentalApi.js](client/src/services/rentalApi.js)**

<details>
<summary>Mở mã nguồn · rentalApi.js</summary>

```js
// Gửi yêu cầu đến API thuê xe
async function requestRental(path, options = {}) {

    const response = await fetch('/api/rentals' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    const result = await response.json()

    if (!response.ok || !result.success) {

        throw new Error(
            result.message || 'Yêu cầu thuê xe thất bại.'
        )
    }

    return result.data
}

// Tạo đơn thuê xe
export function createRentalApi(data) {

    return requestRental('', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
// Lấy chi tiết đơn thuê
export function getRentalDetailApi(rentalCode) {

    return requestRental(
        '/' + encodeURIComponent(rentalCode)
    )
}
// Lấy danh sách đơn thuê của tôi
export function getMyRentalsApi() {

    return requestRental('')
}
// Hủy đơn thuê
export function cancelRentalApi(rentalCode) {

    return requestRental(
        '/' + encodeURIComponent(rentalCode) + '/cancel',
        {
            method: 'PATCH'
        }
    )
}
```

</details>

**[server/routes/rentalRoutes.js](server/routes/rentalRoutes.js)**

<details>
<summary>Mở mã nguồn · rentalRoutes.js</summary>

```js
import express from 'express'

import {
    bookVehicle,
    getRentalDetail,
    listMyRentals,
    cancelMyRental
} from '../controllers/rentalController.js'
import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

const router = express.Router()

// Đặt thuê xe
router.post(
    '/',
    requireAuth,
    requireRole('customer'),
    bookVehicle
)
// Lấy danh sách đơn thuê của tôi
router.get(
    '/',
    requireAuth,
    requireRole('customer'),
    listMyRentals
)
// Xem chi tiết đơn thuê
router.get(
    '/:rentalCode',
    requireAuth,
    requireRole('customer'),
    getRentalDetail
)
// Hủy đơn thuê
router.patch(
    '/:rentalCode/cancel',
    requireAuth,
    requireRole('customer'),
    cancelMyRental
)
export default router
```

</details>

**[server/controllers/rentalController.js](server/controllers/rentalController.js)**

<details>
<summary>Mở mã nguồn · rentalController.js</summary>

```js
import {
    createRental,
    getRentalByCode,
    getMyRentals,
    cancelRental
} from '../services/rentalService.js'
// Kiểm tra định dạng ngày giờ
function isValidDateTime(value) {

    if (typeof value !== 'string') {
        return false
    }

    const pattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

    if (!pattern.test(value)) {
        return false
    }

    const date = new Date(value + ':00Z')

    return Number.isFinite(date.getTime())
        && date.toISOString().slice(0, 16) === value
}
// Xử lý đặt thuê xe
export async function bookVehicle(req, res) {

    try {

        const {
            code,
            pickup,
            dropoff,
            note = '',
            confirmed
        } = req.body ?? {}

        // Kiểm tra mã xe
        if (
            typeof code !== 'string' ||
            !code.trim() ||
            code.trim().length > 10
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mã xe không hợp lệ.'
            })
        }

        // Kiểm tra định dạng ngày giờ
        if (
            !isValidDateTime(pickup) ||
            !isValidDateTime(dropoff)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Ngày giờ thuê không hợp lệ.'
            })
        }

        // Giờ Việt Nam
        const start = new Date(pickup + ':00+07:00')

        const end = new Date(dropoff + ':00+07:00')

        // Kiểm tra giờ nhận xe
        if (start.getTime() <= Date.now()) {

            return res.status(400).json({
                success: false,
                message: 'Giờ nhận xe phải ở trong tương lai.'
            })
        }

        // Kiểm tra giờ trả xe
        if (end <= start) {

            return res.status(400).json({
                success: false,
                message: 'Giờ trả xe phải sau giờ nhận xe.'
            })
        }

        // Kiểm tra ghi chú
        if (
            typeof note !== 'string' ||
            note.length > 300
        ) {
            return res.status(400).json({
                success: false,
                message: 'Ghi chú không được vượt quá 300 ký tự.'
            })
        }

        // Kiểm tra xác nhận thông tin
        if (confirmed !== true) {

            return res.status(400).json({
                success: false,
                message: 'Vui lòng xác nhận thông tin thuê xe.'
            })
        }

        // Gọi service tạo đơn thuê
        const result = await createRental(
            req.user.id,
            code.trim(),
            pickup,
            dropoff,
            note.trim()
        )

        // Đặt xe thất bại
        if (!result.success) {

            return res.status(result.status).json({
                success: false,
                message: result.message
            })
        }

        // Đặt xe thành công
        return res.status(201).json({
            success: true,
            message: 'Đặt xe thành công!',
            data: result.data
        })

    } catch (error) {

        console.error('Lỗi đặt thuê xe:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể đặt xe. Vui lòng thử lại.'
        })
    }
}
// Xem chi tiết đơn thuê
export async function getRentalDetail(req, res) {

    try {

        const { rentalCode } = req.params

        const rental = await getRentalByCode(
            rentalCode,
            req.user.id
        )

        if (!rental) {

            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn thuê.'
            })
        }

        return res.status(200).json({
            success: true,
            data: rental
        })

    } catch (error) {

        console.error('Lỗi lấy đơn thuê:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể tải thông tin đơn thuê.'
        })
    }
}
// Lấy danh sách đơn thuê của tôi
export async function listMyRentals(req, res) {

    try {

        const rentals = await getMyRentals(
            req.user.id
        )

        return res.status(200).json({
            success: true,
            total: rentals.length,
            data: rentals
        })

    } catch (error) {

        console.error(
            'Lỗi lấy danh sách đơn thuê:',
            error.code
        )

        return res.status(500).json({
            success: false,
            message: 'Không thể tải danh sách đơn thuê.'
        })
    }
}
// Xử lý hủy đơn thuê
export async function cancelMyRental(req, res) {

    try {

        const { rentalCode } = req.params

        const success = await cancelRental(
            rentalCode,
            req.user.id
        )

        if (!success) {

            return res.status(409).json({
                success: false,
                message: 'Đơn thuê không tồn tại hoặc không còn đủ điều kiện hủy.'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Hủy đơn thuê thành công!'
        })

    } catch (error) {

        console.error('Lỗi hủy đơn thuê:', error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể hủy đơn thuê.'
        })
    }
}
```

</details>

**Đọc mã trạng thái.** POST trả 201 khi tạo được tài nguyên. 400 cho dữ liệu sai. 401 nếu chưa có phiên, 403 nếu đăng nhập sai vai trò, 404 khi không tìm thấy xe, 409 nếu lịch xung đột. Nếu service trả thất bại có cấu trúc, controller chuyển thành mã tương ứng. Lỗi ngoài dự kiến đi vào catch.

<a id="bai-18"></a>

## 18. Transaction đặt xe và chống trùng lịch

Đây là phần nên tự viết lại trước khi bảo vệ. Bắt đầu bằng `createRental` trong file bên dưới. Khoanh các lệnh từ lúc mượn kết nối cho đến khi trả kết nối. Sau đó đọc lại từng truy vấn theo bảng thời gian.

**[server/services/rentalService.js](server/services/rentalService.js)**

<details>
<summary>Mở mã nguồn · rentalService.js</summary>

```js
import pool from '../config/db.js'
import { randomBytes } from 'node:crypto'

// Tạo mã đơn thuê
function generateRentalCode() {

    const random = randomBytes(6)
        .toString('hex')
        .toUpperCase()

    return `R-${random}`
}
// Tạo đơn thuê xe
export async function createRental(
    customerId,
    code,
    pickup,
    dropoff,
    note
) {

    // Lấy một kết nối riêng
    const connection = await pool.getConnection()

    try {

        // Bắt đầu transaction
        await connection.beginTransaction()

        // Tìm và khóa xe
        const [vehicles] = await connection.execute(
            `
            SELECT
                v.id,
                v.code,
                v.status,
                t.daily_price AS dailyPrice

            FROM vehicles v

            JOIN vehicle_types t
                ON t.id = v.type_id

            WHERE v.code = ?

            FOR UPDATE OF v
            `,
            [code]
        )

        // Không tìm thấy xe
        if (vehicles.length === 0) {

            await connection.rollback()

            return {
                success: false,
                status: 404,
                message: 'Không tìm thấy xe.'
            }
        }

        const vehicle = vehicles[0]

        // Kiểm tra trạng thái xe
        if (vehicle.status !== 'ready') {

            await connection.rollback()

            return {
                success: false,
                status: 409,
                message: 'Xe hiện không thể cho thuê.'
            }
        }

        // Kiểm tra trùng lịch thuê
        const [conflicts] = await connection.execute(
            `
            SELECT id

            FROM rentals

            WHERE vehicle_id = ?

            AND status IN ('pending', 'active')

            AND pickup_time < ?
            AND dropoff_time > ?

            LIMIT 1

            FOR UPDATE
            `,
            [
                vehicle.id,
                dropoff,
                pickup
            ]
        )

        if (conflicts.length > 0) {

            await connection.rollback()

            return {
                success: false,
                status: 409,
                message: 'Xe đã có người đặt trong thời gian này.'
            }
        }

        // Tính thời gian thuê theo giờ Việt Nam
        const start = new Date(pickup + ':00+07:00')

        const end = new Date(dropoff + ':00+07:00')

        // Tính số ngày thuê
        const days = Math.ceil(
            (end - start) / (24 * 60 * 60 * 1000)
        )

        // Tính tổng tiền
        const total = days * vehicle.dailyPrice

        // Tạo mã đơn
        const rentalCode = generateRentalCode()

        // Thêm đơn thuê vào database
        const [result] = await connection.execute(
            `
            INSERT INTO rentals (
                rental_code,
                customer_id,
                vehicle_id,
                pickup_time,
                dropoff_time,
                pickup_location,
                note,
                daily_price,
                rental_days,
                total_amount,
                status
            )

            VALUES (
                ?, ?, ?, ?, ?, ?,
                ?, ?, ?, ?, 'pending'
            )
            `,
            [
                rentalCode,
                customerId,
                vehicle.id,
                pickup,
                dropoff,
                'Cửa hàng Rong',
                note || null,
                vehicle.dailyPrice,
                days,
                total
            ]
        )

        // Xác nhận lưu dữ liệu
        await connection.commit()

        return {
            success: true,
            data: {
                id: result.insertId,
                rentalCode,
                code,
                pickup,
                dropoff,
                dailyPrice: vehicle.dailyPrice,
                days,
                total,
                status: 'pending'
            }
        }

    } catch (error) {

        // Hoàn tác nếu xảy ra lỗi
        await connection.rollback()

        throw error

    } finally {

        // Trả kết nối về pool
        connection.release()
    }
}
// Lấy chi tiết đơn thuê
export async function getRentalByCode(
    rentalCode,
    customerId
) {

    const sql = `
        SELECT
            r.rental_code AS id,

            u.full_name AS renterName,

            v.code,
            v.plate,

            t.name AS vehicleName,

            i.image_url AS image,

            DATE_FORMAT(
                r.pickup_time,
                '%Y-%m-%dT%H:%i'
            ) AS pickup,

            DATE_FORMAT(
                r.dropoff_time,
                '%Y-%m-%dT%H:%i'
            ) AS dropoff,

            r.pickup_location AS location,
            r.note,
            r.daily_price AS dailyPrice,
            r.rental_days AS days,
            r.total_amount AS total,
            r.status

        FROM rentals r

        JOIN users u
            ON u.id = r.customer_id

        JOIN vehicles v
            ON v.id = r.vehicle_id

        JOIN vehicle_types t
            ON t.id = v.type_id

        LEFT JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE r.rental_code = ?
        AND r.customer_id = ?

        LIMIT 1
    `

    const [rows] = await pool.execute(sql, [
        rentalCode,
        customerId
    ])

    return rows[0] || null
}
// Lấy danh sách đơn thuê của khách hàng
export async function getMyRentals(customerId) {

    const sql = `
        SELECT
            r.rental_code AS id,

            u.full_name AS renterName,

            v.code,
            v.plate,

            t.name AS vehicleName,

            i.image_url AS image,

            DATE_FORMAT(
                r.pickup_time,
                '%Y-%m-%dT%H:%i'
            ) AS pickup,

            DATE_FORMAT(
                r.dropoff_time,
                '%Y-%m-%dT%H:%i'
            ) AS dropoff,

            r.pickup_location AS location,

            r.note,
            r.daily_price AS dailyPrice,
            r.rental_days AS days,
            r.total_amount AS total,
            r.status,

            r.created_at AS createdAt,
            r.cancelled_at AS cancelledAt

        FROM rentals r

        JOIN users u
            ON u.id = r.customer_id

        JOIN vehicles v
            ON v.id = r.vehicle_id

        JOIN vehicle_types t
            ON t.id = v.type_id

        LEFT JOIN vehicle_images i
            ON i.vehicle_id = v.id
            AND i.sort_order = 1

        WHERE r.customer_id = ?

        ORDER BY r.created_at DESC, r.id DESC
    `

    const [rows] = await pool.execute(sql, [
        customerId
    ])

    return rows
}
// Hủy đơn thuê xe
export async function cancelRental(rentalCode, customerId) {

    const sql = `
        UPDATE rentals

        SET
            status = 'cancelled',
            cancelled_at = UTC_TIMESTAMP() + INTERVAL 7 HOUR

        WHERE rental_code = ?

        AND customer_id = ?

        AND status = 'pending'

        AND pickup_time > UTC_TIMESTAMP() + INTERVAL 7 HOUR
    `

    const [result] = await pool.execute(sql, [
        rentalCode,
        customerId
    ])

    return result.affectedRows === 1
}
```

</details>

| Thứ tự | Khách A và kết nối A | Khách B và kết nối B |
|---|---|---|
| 1 | Thấy XE-001 trống | Cũng thấy XE-001 trống |
| 2 | BEGIN, lấy khóa hàng xe bằng FOR UPDATE OF v | BEGIN, muốn khóa cùng hàng nên phải chờ |
| 3 | Kiểm tra pending và active, chưa có xung đột | Đang chờ |
| 4 | Đọc giá, tính ngày, INSERT, COMMIT | Lấy được khóa sau khi A kết thúc |
| 5 | Nhận 201 và mã đơn | Truy vấn kiểm tra có khóa nhìn thấy đơn của A. ROLLBACK và 409 nếu cùng giờ |

Nếu A rollback trước khi ghi thành công, B có thể là bên đặt được. Khóa hàng xe là điểm hẹn cho hai giao dịch ngay cả lúc chưa có đơn nào để khóa. Hai lịch không trùng của cùng xe vẫn lần lượt đi qua điểm này. Kiểm tra `NOT EXISTS` ở trang tìm kiếm chỉ phản ánh lúc đọc. Tất cả đường ghi cùng nghiệp vụ phải tuân thủ quy tắc kiểm tra tương thích.

**Tự tính một lần.** Với giá 130000, 24 giờ 1 phút tương đương 86.460.000 ms. Chia cho 86.400.000, làm tròn lên thành hai ngày. `total_amount` là 260000. Giá được lưu ngay trên đơn. Xe sau này đổi giá vẫn giữ được giá hợp đồng cũ.

**Phân biệt các mã.** `result.insertId` là khóa số do MySQL sinh. `rentalCode` do `randomBytes(6)` tạo thành mã hiển thị. Trong API đọc lại, `r.rental_code AS id` biến tên trường `id` thành mã chuỗi để khớp giao diện. So sánh hai phản hồi POST và GET trước khi viết link. Không dựa vào việc mã khó đoán để thay kiểm tra chủ sở hữu.

**Khi có lỗi.** Nếu đơn xung đột, service chủ động rollback rồi trả thông báo. Nếu câu SQL ném ngoại lệ, catch rollback và ném tiếp cho controller. Finally trả kết nối về pool ở cả hai đường. Không dùng `pool.execute` xen giữa các lệnh trên `connection` khi muốn cùng một transaction.

<a id="bai-19"></a>

## 19. Hiển thị kết quả đặt và giữ được khi F5

```mermaid
sequenceDiagram
    participant K as Khách
    participant B as Booking
    participant E as Express
    participant M as MySQL
    K->>B: Xác nhận
    B->>E: POST /api/rentals
    E->>M: Khóa, kiểm tra, ghi, commit
    M-->>E: ID mới
    E-->>B: 201 và rentalCode
    B->>B: Ghi bookingId vào URL
    B->>E: GET /api/rentals/mã-đơn
    E->>M: Tìm theo mã và chủ đơn
    M-->>E: Chi tiết đơn
    E-->>B: 200 và dữ liệu
    B-->>K: Hiển thị kết quả
```

**[client/src/pages/Booking/Booking.jsx](client/src/pages/Booking/Booking.jsx)**

<details>
<summary>Mở mã nguồn · Booking.jsx</summary>

```jsx
import { Link, useSearchParams } from 'react-router'
import { listVehicles } from '../Staff/data'
import checkSearch from '../../utils/checkSearch'
import { useState, useEffect } from 'react'
import { IdCard, CalendarDays } from 'lucide-react'
import BookingSuccess from './BookingSuccess'
import {
    createRentalApi,
    getRentalDetailApi
} from '../../services/rentalApi'
import './Booking.css'

// Định dạng ngày giờ
function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        timeStyle: 'short',
        dateStyle: 'medium'
    })
}
// Tải thông tin đơn thuê từ database
function RentalResult({ bookingId }) {

    const [order, setOrder] = useState(null)

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState('')

    useEffect(() => {

        let active = true

        async function loadOrder() {

            try {

                const data = await getRentalDetailApi(
                    bookingId
                )

                if (active) {
                    setOrder(data)
                }

            } catch (err) {

                if (active) {
                    setError(
                        err instanceof TypeError
                            ? 'Không kết nối được máy chủ.'
                            : err.message
                    )
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadOrder()

        return () => {
            active = false
        }

    }, [bookingId])

    // Đang tải dữ liệu
    if (loading) {
        return (
            <main className="container booking">
                <p>Đang tải thông tin đơn thuê...</p>
            </main>
        )
    }

    // Không tải được dữ liệu
    if (error) {
        return (
            <main className="container booking">

                <h1>Không thể tải đơn thuê</h1>

                <p role="alert">{error}</p>

                <Link to="/luot-thue">
                    Quay lại lượt thuê của tôi
                </Link>

            </main>
        )
    }

    return (
        <BookingSuccess
            order={order}
            formatTime={formatTime}
        />
    )
}
export default function Booking({ renter }) {

    const [note, setNote] = useState('')
    const [params, setParams] = useSearchParams()
    const [confirmed, setConfirmed] = useState(false)
    const [saveError, setSaveError] = useState('')
    // Trạng thái gửi yêu cầu
    const [loading, setLoading] = useState(false)

    // Lấy mã đơn sau khi đặt thành công
    const bookingId = params.get('bookingId')

    if (bookingId) {

        return (
            <RentalResult
                key={bookingId}
                bookingId={bookingId}
            />
        )
    }

    // Lấy mã xe từ URL
    const code = params.get('code')

    // Tìm thông tin xe
    const vehicle = listVehicles().find(item => !item.maintenance && item.code === code)

    // Kiểm tra lịch thuê
    const { start, end, days, error } = checkSearch(params)

    // Đường dẫn quay lại trang chi tiết
    const schedule = new URLSearchParams(params)

    schedule.delete('code')

    const backTo = vehicle
        ? `/xe/${code}?${schedule}`
        : '/#thue-xe'

    // Xử lý dữ liệu không hợp lệ
    if (!vehicle || error) {
        return (
            <main className="container booking">

                <h1>Chưa thể đặt xe</h1>

                <p role="alert">
                    {!vehicle
                        ? 'Không tìm thấy xe.'
                        : error
                    }
                </p>

                <Link to={backTo}>
                    Chọn lại xe hoặc thời gian
                </Link>

            </main>
        )
    }

    // Tính tổng tiền
    const total = days * vehicle.dailyPrice
    // Xử lý xác nhận đặt thuê
    // Xử lý xác nhận đặt thuê
    // Xác nhận đặt thuê
async function handleSubmit(event) {

    event.preventDefault()

    if (!confirmed || loading) return

    const current = checkSearch(params)

    if (current.error) {
        setSaveError(current.error)
        return
    }

    setLoading(true)
    setSaveError('')

    try {

        const result = await createRentalApi({
            code,
            pickup: params.get('pickup'),
            dropoff: params.get('dropoff'),
            note: note.trim(),
            confirmed
        })

        // Chuyển sang trang đặt xe thành công
        setParams(
            { bookingId: result.rentalCode },
            { replace: true }
        )

    } catch (error) {

        setSaveError(
            error instanceof TypeError
                ? 'Không kết nối được máy chủ.'
                : error.message
        )

    } finally {

        setLoading(false)
    }
}
    return (
        <main className="container booking">

            <Link to={backTo}>
                ← Quay lại chi tiết xe
            </Link>

            <h1>Xác nhận thông tin thuê xe</h1>

            {/* Tiến trình đặt xe */}
            <ol
                className="booking-steps"
                aria-label="Tiến trình đặt xe"
            >
                <li>
                    <span>1</span>
                    Chọn xe
                </li>

                <li aria-current="step">
                    <span>2</span>
                    Thông tin thuê
                </li>

                <li>
                    <span>3</span>
                    Hoàn tất
                </li>

            </ol>

            <form
                className="booking-layout"
                onSubmit={handleSubmit}
            >

                {/* CỘT BÊN TRÁI */}
                <section className="booking-panel">

                    {/* Thông tin người thuê */}
                    <h2>Thông tin người thuê</h2>

                    <dl className="booking-pair">

                        <div>
                            <dt>Họ và tên</dt>
                            <dd>{renter.name}</dd>
                        </div>

                        <div>
                            <dt>Số điện thoại</dt>
                            <dd>{renter.phone}</dd>
                        </div>

                    </dl>

                    {/* Giấy phép lái xe */}
                    <div>

                        <p>Giấy phép lái xe</p>

                        <span className="booking-badge">

                            <IdCard size={18} aria-hidden="true" />

                            {renter.license}

                        </span>

                    </div>

                    {/* Thời gian thuê */}
                    <h2>Thời gian thuê</h2>

                    <dl className="booking-pair">

                        <div>
                            <dt>Nhận xe</dt>
                            <dd>{formatTime(start)}</dd>
                        </div>

                        <div>
                            <dt>Trả xe</dt>
                            <dd>{formatTime(end)}</dd>
                        </div>

                    </dl>

                    <div className="booking-row">

                        <span className="booking-badge">

                            <CalendarDays size={18} aria-hidden="true" />

                            {days} ngày

                        </span>

                        <Link to={backTo}>
                            Đổi thời gian →
                        </Link>

                    </div>

                    {/* Địa điểm nhận xe */}
                    <h2>Địa điểm nhận xe</h2>

                    <label className="booking-place">

                        <input
                            type="radio"
                            name="location"
                            value="rong-lang"
                            defaultChecked
                            required
                        />

                        <span>

                            <b>Cửa hàng Rong</b>

                            <br />

                            123 Đường Láng, Đống Đa, Hà Nội

                        </span>

                    </label>

                    {/* Ghi chú */}
                    <div className="booking-row">

                        <label htmlFor="booking-note">
                            Ghi chú (không bắt buộc)
                        </label>

                        <small>{note.length}/300</small>

                    </div>

                    <textarea
                        id="booking-note"
                        name="note"
                        rows={3}
                        maxLength={300}
                        placeholder="Ví dụ, mình sẽ đến nhận xe lúc 9 giờ."
                        value={note}
                        onChange={event => setNote(event.target.value)}
                    />

                </section>

                {/* CỘT BÊN PHẢI */}
                <aside className="booking-panel">

                    {/* Thông tin xe */}
                    <div className="booking-vehicle">

                        <img
                            src={vehicle.image}
                            alt={vehicle.name}
                        />

                        <div>

                            <h2>{vehicle.name}</h2>

                            <p>
                                {vehicle.code} · {vehicle.plate}
                            </p>

                        </div>

                    </div>

                    {/* Chi phí thuê */}
                    <h2>Chi phí dự kiến</h2>

                    <div className="booking-row">

                        <span>Đơn giá</span>

                        <b>
                            {vehicle.dailyPrice.toLocaleString('vi-VN')} đ/ngày
                        </b>

                    </div>

                    <div className="booking-row">

                        <span>Thời gian thuê</span>

                        <b>{days} ngày</b>

                    </div>

                    {/* Tổng cộng */}
                    <div className="booking-row booking-total">

                        <span>Tổng cộng</span>

                        <strong>
                            {total.toLocaleString('vi-VN')} đ
                        </strong>

                    </div>

                    <small>
                        Mỗi 24 giờ tính 1 ngày.
                        Phần lẻ tính thêm 1 ngày.
                    </small>

                    {/* Checkbox xác nhận */}
                    <label className="booking-check">

                        <input
                            type="checkbox"
                            checked={confirmed}
                            onChange={e => setConfirmed(e.target.checked)}
                            required
                        />

                        Tôi đã kiểm tra thời gian và thông tin thuê

                    </label>

                    {/* Thông báo lỗi */}
                    {saveError && (
                        <p role="alert">{saveError}</p>
                    )}

                    {/* Nút đặt thuê */}
                    <button
                        className="booking-submit"
                        type="submit"
                        disabled={!confirmed || loading}
                    >
                        {loading
                            ? 'Đang đặt xe...'
                            : 'Xác nhận đặt thuê'
                        }
                    </button>

                    <small>
                        Vui lòng kiểm tra thông tin trước khi đặt xe.
                    </small>
                </aside>

            </form>

        </main>
    )
}
```

</details>

**[client/src/pages/Booking/BookingSuccess.jsx](client/src/pages/Booking/BookingSuccess.jsx)**

<details>
<summary>Mở mã nguồn · BookingSuccess.jsx</summary>

```jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CircleCheck, Copy } from 'lucide-react'
import './BookingSuccess.css'

export default function BookingSuccess({ order, formatTime }) {

    const [message, setMessage] = useState('')
    const [open, setOpen] = useState(false)

    // Cuộn lên đầu trang khi đặt xe thành công
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [order?.id])

    // Không tìm thấy đơn thuê
    if (!order) {
        return (
            <main className="container booking">

                <h1>Không tìm thấy đơn thuê</h1>

                <Link to="/#thue-xe">
                    Quay lại tìm xe
                </Link>

            </main>
        )
    }
    // Trường hợp đơn đã bị hủy
    if (order?.status === 'cancelled') {

        return (
            <main className="container booking">

                <h1>
                    Lượt thuê {order.id} đã hủy
                </h1>

                <Link to="/luot-thue">
                    Quay lại lượt thuê của tôi
                </Link>

            </main>
        )
    }


    const pickup = formatTime(order.pickup)

    const atStore = order.location === 'Cửa hàng Rong'

    // Sao chép mã đặt thuê
    async function copyCode() {

        try {
            await navigator.clipboard.writeText(order.id)

            setMessage('Đã sao chép mã đặt thuê.')

        } catch {
            setMessage(
                'Hãy chọn mã đặt thuê và sao chép thủ công.'
            )
        }
    }

    return (
        <main className="container booking receipt">

            {/* Thông báo thành công */}
            <CircleCheck
                size={56}
                color="var(--color-secondary)"
                aria-hidden="true"
            />

            <h1>Đặt xe thành công</h1>

            <p>
                Đơn thuê của bạn đã được ghi nhận.
            </p>

            {/* Khung thông tin đơn thuê */}
            <section className="booking-panel">

                <div className="booking-row">

                    <div className="receipt-code">

                        Mã đặt thuê

                        <b>{order.id}</b>

                        <button
                            type="button"
                            onClick={copyCode}
                            aria-label="Sao chép mã đặt thuê"
                        >
                            <Copy size={19} />
                        </button>

                    </div>

                    <span className="booking-badge">
                        Chờ nhận xe
                    </span>

                </div>

                <small role="status">{message}</small>

                {/* Thông tin xe */}
                <div className="receipt-bike">

                    {order.image && (
                        <img
                            src={order.image}
                            alt={order.vehicleName}
                        />
                    )}

                    <div>

                        <h2>{order.vehicleName}</h2>

                        <p>
                            {order.code} · {order.plate}
                        </p>

                        <dl className="booking-pair">

                            <div>
                                <dt>Nhận xe</dt>
                                <dd>{pickup}</dd>
                            </div>

                            <div>
                                <dt>Trả xe</dt>
                                <dd>{formatTime(order.dropoff)}</dd>
                            </div>

                            <div>
                                <dt>Địa điểm nhận</dt>
                                <dd>
                                    {atStore
                                        ? 'Cửa hàng Rong'
                                        : order.location
                                    }
                                </dd>
                            </div>

                            <div>
                                <dt>Người thuê</dt>
                                <dd>{order.renterName}</dd>
                            </div>

                        </dl>

                    </div>

                </div>

                {/* Chi phí thuê */}
                <div className="booking-row booking-total">

                    <span>
                        {order.days} ngày × {order.dailyPrice
                            .toLocaleString('vi-VN')} đ
                    </span>

                    <strong>
                        Tổng dự kiến · {order.total
                            .toLocaleString('vi-VN')} đ
                    </strong>

                </div>

                {/* Nhắc nhở */}
                <p className="receipt-tip">
                    Khi nhận xe, hãy mang theo giấy phép lái xe
                    và mã đặt thuê.
                </p>

                {/* Thông tin mở rộng */}
                {open && (
                    <div>

                        {atStore && (
                            <p>123 Đường Láng, Đống Đa, Hà Nội</p>
                        )}

                        <p>
                            <b>Ghi chú</b> · {order.note || 'Không có'}
                        </p>

                    </div>
                )}

            </section>

            {/* Các nút thao tác */}
            <div className="receipt-actions">

                <button
                    type="button"
                    className="booking-submit"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? 'Thu gọn' : 'Xem chi tiết lượt thuê'}
                </button>

                <Link to="/#thue-xe">
                    Tiếp tục tìm xe
                </Link>

            </div>

            <small>
                Bạn có thể hủy đơn trước {pickup}.
            </small>

        </main>
    )
}
```

</details>
[client/src/pages/Booking/Booking.css](client/src/pages/Booking/Booking.css)

```css
.booking-layout {
    display: grid;
    grid-template-columns: 1.5fr 1fr;

    align-items: start;
    gap: 24px;
}

.booking-panel {
    display: grid;
    gap: 12px;

    padding: 22px;

    background: white;
    border: 1px solid var(--color-border);
    border-radius: var(--border-radius);
}
```

**Lần thứ nhất** người dùng chưa có `bookingId`. Component dựng form, kiểm tra xe và lịch, hiển thị dự toán. **Sau khi ghi** lệnh `setParams` giữ mã trả về trên URL. React render `RentalResult` thay cho form. `key={bookingId}` yêu cầu tạo trạng thái mới khi sang mã khác.

Sau F5, địa chỉ vẫn chứa mã nên frontend gọi GET, không gửi lại POST. Nếu GET gặp lỗi sau khi POST đã thành công, hãy mở lịch sử thuê để kiểm tra trước khi đặt thêm. `BookingSuccess` đọc `order.image`, `order.plate`, `order.renterName` từ phản hồi, không tra ảnh theo bộ mã xe cũ.

**Mốc hoàn thành.** Đặt một đơn, ghi lại mã, F5 hai lần rồi chạy truy vấn dưới đây với mã đã nhận. Mong đợi một hàng duy nhất. Kiểm tra `rental_days`, `daily_price` và `total_amount` theo ví dụ chương 18.

```sql
SELECT rental_code, status, rental_days, daily_price, total_amount
FROM rong.rentals WHERE rental_code = 'THAY_MA_DON';
```

<a id="bai-20"></a>

## 20. Lịch sử thuê, xem nhanh, hủy và đồng bộ hồ sơ

Mở `/luot-thue` rồi bấm xem nhanh và xem chi tiết. `MyRentals` gọi `getMyRentalsApi` để lấy danh sách đã lọc chủ sở hữu. Route `/luot-thue/:id?` có tham số tùy chọn. Khi có id, trang tìm đơn trong mảng đã tải. Đây là đường đọc khác với `RentalResult` gọi trực tiếp API một đơn ở chương 19.

**[client/src/pages/MyRentals/MyRentals.jsx](client/src/pages/MyRentals/MyRentals.jsx)**

<details>
<summary>Mở mã nguồn · MyRentals.jsx</summary>

```jsx
import { useState, useRef, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import {
    getMyRentalsApi,
    cancelRentalApi
} from '../../services/rentalApi'
import './MyRentals.css'

// Danh sách trạng thái đơn thuê
const labels = {
    all: 'Tất cả',
    pending: 'Chờ nhận xe',
    active: 'Đang thuê',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
}

// Định dạng thời gian
function formatTime(value) {
    return new Date(value).toLocaleString('vi-VN', {
        dateStyle: 'short',
        timeStyle: 'short'
    })
}
// Kiểm tra điều kiện hủy đơn
function canCancel(order) {

    return order.status === 'pending'
        && Date.now() < Date.parse(
            order.pickup + ':00+07:00'
        )
}
function RentalCard({ order, onCancel }) {
    const [open, setOpen] = useState(false)


    return (
        <details
            className="rental-card"
            onToggle={e => setOpen(e.currentTarget.open)}
        >

            <summary>

                {/* Hình ảnh xe */}
                <span>
                    {order.image && (
                        <img src={order.image} alt="" />
                    )}
                </span>

                {/* Thông tin xe */}
                <span>

                    <strong>{order.vehicleName}</strong>

                    {order.code} · {order.plate}

                    <small>
                        Mã thuê · {order.id}
                    </small>

                </span>

                {/* Thời gian thuê */}
                <span>

                    <span>
                        Nhận · {formatTime(order.pickup)}
                    </span>

                    <span>
                        Trả · {formatTime(order.dropoff)}
                    </span>

                </span>

                {/* Chi phí */}
                <span>

                    {order.days} ngày × {order.dailyPrice
                        .toLocaleString('vi-VN')} đ

                    <strong>
                        {order.total.toLocaleString('vi-VN')} đ
                    </strong>

                </span>

                {/* Trạng thái */}
                <span>

                    <b data-status={order.status}>
                        {labels[order.status]}
                    </b>

                    <span className="rental-toggle">
                        {open ? 'Thu gọn' : 'Xem nhanh'}
                    </span>

                </span>

            </summary>

            {/* Thông tin mở rộng */}
            <div className="rental-extra">

                <p>Người thuê · {order.renterName}</p>

                <p>
                    Nhận tại · {order.location === 'rong-lang'
                        ? 'Cửa hàng Rong'
                        : order.location
                    }
                </p>

                <p>
                    Ghi chú · {order.note || 'Không có'}
                </p>
                <div className="booking-row">

                    <Link to={`/luot-thue/${order.id}`}>
                        Xem chi tiết →
                    </Link>

                    <RentalActions
                        order={order}
                        onCancel={onCancel}
                    />

                </div>

            </div>

        </details>
    )
}

export default function MyRentals({ customerId }) {
    const { id } = useParams()

    // Trạng thái đang lọc
    const [status, setStatus] = useState('all')

    // Nội dung tìm kiếm
    const [keyword, setKeyword] = useState('')
    // Danh sách đơn thuê từ database
    const [orders, setOrders] = useState([])

    // Trạng thái tải dữ liệu
    const [loading, setLoading] = useState(true)

    // Lỗi kết nối
    const [loadError, setLoadError] = useState('')

    // Thông báo kết quả
    const [message, setMessage] = useState('')

    // Trạng thái đang hủy đơn
    const [cancelling, setCancelling] = useState(false)

    // Tải danh sách đơn thuê
    useEffect(() => {

        let active = true

        async function loadRentals() {

            setLoading(true)
            setLoadError('')

            try {

                const data = await getMyRentalsApi()

                if (active) {
                    setOrders(data)
                }

            } catch (error) {

                if (active) {
                    setLoadError(
                        error instanceof TypeError
                            ? 'Không kết nối được máy chủ.'
                            : error.message
                    )
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadRentals()

        return () => {
            active = false
        }

    }, [customerId])

    // Xử lý hủy đơn
    // Xử lý hủy đơn thuê
    async function handleCancel(id) {

        if (cancelling) return

        setCancelling(true)
        setMessage('Đang hủy đơn thuê...')

        try {

            // Gửi yêu cầu hủy
            await cancelRentalApi(id)

            // Cập nhật ngay giao diện
            setOrders(prev =>
                prev.map(order =>
                    order.id === id
                        ? {
                            ...order,
                            status: 'cancelled',
                            cancelledAt: new Date().toISOString()
                        }
                        : order
                )
            )

            setMessage(`Đã hủy lượt thuê ${id}.`)

            // Đồng bộ lại dữ liệu từ MySQL
            try {

                const updated = await getMyRentalsApi()

                setOrders(updated)

            } catch {

                setMessage(
                    'Đã hủy đơn. Hãy tải lại trang để đồng bộ dữ liệu.'
                )
            }

        } catch (error) {

            setMessage(
                error instanceof TypeError
                    ? 'Không kết nối được máy chủ.'
                    : error.message
            )

        } finally {

            setCancelling(false)
        }
    }

    // Đang tải dữ liệu
    if (loading) {

        return (
            <main className="container my-rentals">

                <h1>Lượt thuê của tôi</h1>

                <p>Đang tải lịch sử thuê xe...</p>

            </main>
        )
    }

    // Lỗi tải dữ liệu
    if (loadError) {

        return (
            <main className="container my-rentals">

                <h1>Lượt thuê của tôi</h1>

                <p role="alert">
                    {loadError}
                </p>

                <button
                    type="button"
                    className="booking-submit"
                    onClick={() => window.location.reload()}
                >
                    Thử lại
                </button>

            </main>
        )
    }
    // Hiển thị trang chi tiết lượt thuê
    if (id) {

        const order = orders.find(
            item => item.id === id
        )

        return (
            <RentalDetail
                order={order}
                onCancel={cancelling ? null : handleCancel}
                message={message}
            />
        )
    }
    // Chuẩn hóa từ khóa
    const query = keyword.trim().toLowerCase()

    // Tìm theo mã đơn, tên xe hoặc mã xe
    const matches = orders.filter(order =>

        `${order.id} ${order.vehicleName} ${order.code}`
            .toLowerCase()
            .includes(query)

    )

    // Lọc theo trạng thái
    function byStatus(key) {

        return matches.filter(order =>
            key === 'all' || order.status === key
        )

    }

    // Đơn tạo gần nhất hiển thị trước
    const results = byStatus(status)

    return (
        <main className="container my-rentals">

            <h1>Lượt thuê của tôi</h1>

            <p>
                Theo dõi và quản lý các lượt thuê xe của bạn.
            </p>

            {/* Bộ lọc và tìm kiếm */}
            <div className="rental-tools">

                {Object.entries(labels).map(([key, label]) => (

                    <button
                        key={key}
                        type="button"
                        aria-pressed={status === key}
                        onClick={() => setStatus(key)}
                    >
                        {label} ({byStatus(key).length})
                    </button>

                ))}

                <input
                    type="search"
                    aria-label="Tìm theo mã thuê, tên xe hoặc mã xe"
                    placeholder="Tìm theo mã thuê hoặc tên xe"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                />

            </div>
            {/* Thông báo kết quả */}
            <p
                role="status"
                className="rental-notice"
            >
                {message}
            </p>

            {/* Chưa có đơn thuê */}
            {orders.length === 0 ? (

                <p>
                    Bạn chưa có lượt thuê nào.{' '}

                    <Link to="/#thue-xe">
                        Tìm xe →
                    </Link>
                </p>

            ) : results.length === 0 && (

                <p>Không có lượt thuê phù hợp.</p>

            )}

            {/* Danh sách đơn thuê */}
            {results.map(order => (

                <RentalCard
                    key={order.id}
                    order={order}
                    onCancel={cancelling ? null : handleCancel}
                />

            ))}

        </main>
    )
}

function RentalDetail({ order, onCancel, message }) {

    const back = (
        <Link to="/luot-thue">
            ← Lượt thuê của tôi
        </Link>
    )

    // Không tìm thấy đơn
    if (!order) {
        return (
            <main className="my-rentals">

                {back}

                <h1>Không tìm thấy lượt thuê</h1>

            </main>
        )
    }

    // Lấy thông tin xe

    // Các bước của một lượt thuê
    const steps = [
        'booked',
        'pending',
        'active',
        'completed'
    ]

    const current = steps.indexOf(order.status)

    return (
        <main className="my-rentals booking rental-view">

            {back}

            <h1>Chi tiết lượt thuê</h1>

            <div className="booking-row">

                <strong>
                    Mã lượt thuê · {order.id}
                </strong>

                <b className="booking-badge">
                    {labels[order.status]}
                </b>

            </div>

            {/* Thanh tiến trình */}
            {current >= 0 && (

                <ol className="rental-progress">

                    {steps.map((step, i) => (

                        <li
                            key={step}
                            data-reached={i <= current}
                            aria-current={
                                i === current ? 'step' : undefined
                            }
                        >
                            {step === 'booked'
                                ? 'Đã đặt'
                                : labels[step]
                            }
                        </li>

                    ))}

                </ol>

            )}

            {/* Thông báo */}
            <p className="rental-notice" role="status">
                {message}
            </p>

            <div className="booking-layout">

                {/* CỘT TRÁI */}
                <section className="booking-panel">

                    <h2>Thông tin xe</h2>

                    {order.image && (
                        <img
                            src={order.image}
                            alt={order.vehicleName}
                        />
                    )}

                    <strong>{order.vehicleName}</strong>

                    <p>
                        {order.code} · {order.plate}
                    </p>

                    <h2>Địa điểm nhận xe</h2>

                    <p>
                        {order.location === 'rong-lang'
                            ? 'Cửa hàng Rong · 123 Đường Láng, Đống Đa, Hà Nội'
                            : order.location
                        }
                    </p>

                </section>

                {/* CỘT PHẢI */}
                <section className="booking-panel">

                    <h2>Thông tin thuê</h2>

                    <p>Người thuê · {order.renterName}</p>

                    <p>Nhận xe · {formatTime(order.pickup)}</p>

                    <p>Trả xe · {formatTime(order.dropoff)}</p>

                    <p>Ghi chú · {order.note || 'Không có'}</p>

                    <h2>Chi phí thuê</h2>

                    <p>
                        {order.days} ngày × {order.dailyPrice
                            .toLocaleString('vi-VN')} đ
                    </p>

                    <strong className="booking-total">
                        Tổng dự kiến · {order.total
                            .toLocaleString('vi-VN')} đ
                    </strong>

                    <RentalActions
                        order={order}
                        onCancel={onCancel}
                    />

                </section>

            </div>

        </main>
    )
}
function RentalActions({ order, onCancel }) {
    const dialog = useRef(null)

    return (
        <>

            {/* Kiểm tra có được phép hủy không */}
            {onCancel && canCancel(order) && (

                <>

                    {/* Nút mở hộp thoại */}
                    <button
                        type="button"
                        className="cancel-trigger"
                        onClick={() => dialog.current.showModal()}
                    >
                        Hủy lượt thuê
                    </button>

                    {/* Hộp thoại xác nhận */}
                    <dialog
                        ref={dialog}
                        className="cancel-dialog"
                        aria-labelledby={`cancel-${order.id}`}
                    >

                        <h2 id={`cancel-${order.id}`}>
                            Hủy lượt thuê này?
                        </h2>

                        <p>
                            {order.id} · {order.vehicleName}
                        </p>

                        <p>
                            {formatTime(order.pickup)}
                            {' → '}
                            {formatTime(order.dropoff)}
                        </p>

                        <p>
                            Sau khi hủy, người khác có thể đặt xe
                            trong khung giờ này.
                        </p>

                        <div className="cancel-actions">

                            {/* Giữ đơn */}
                            <button
                                type="button"
                                onClick={() => dialog.current.close()}
                            >
                                Giữ lượt thuê
                            </button>

                            {/* Xác nhận hủy */}
                            <button
                                type="button"
                                className="cancel-confirm"
                                onClick={() => {
                                    dialog.current.close()
                                    onCancel(order.id)
                                }}
                            >
                                Xác nhận hủy
                            </button>

                        </div>

                    </dialog>

                </>

            )}

            {/* Thời điểm hủy đơn */}
            {order.status === 'cancelled' && order.cancelledAt && (

                <p>
                    Đã hủy lúc {formatTime(order.cancelledAt)}
                </p>

            )}

        </>
    )
}
```

</details>
[client/src/pages/MyRentals/MyRentals.css](client/src/pages/MyRentals/MyRentals.css)

```css
.rental-card {
    background: white;

    border: 1px solid var(--color-border);
    border-radius: 8px;

    padding: 10px 14px;
    font-size: 14px;
}
```

**Lọc và đếm.** `matches` lọc từ khóa trên mã thuê, tên hoặc mã xe. `byStatus` áp dụng trạng thái lên kết quả vừa lọc, vì vậy số trên các tab có thể thay đổi theo từ khóa. MySQL đã sắp ngày tạo và id giảm dần. Tránh đảo lần nữa khi render.

**Hủy có điều kiện.** `canCancel` điều khiển hiển thị. `RentalActions` giữ ref đến dialog. Nút xác nhận gọi callback ở cha. Hãy tìm chính xác bốn điều kiện trong `cancelRental` ở chương 18. Lệnh UPDATE chỉ thành công khi đúng mã, đúng chủ đơn, còn pending và chưa đến giờ nhận theo giờ Việt Nam. `affectedRows === 1` cho biết có chuyển trạng thái. Cùng một yêu cầu lần thứ hai sẽ không thỏa mãn.

**Theo dõi xuyên trang.** Đọc `handleCancel`. React dùng map đổi đúng phần tử trước khi đồng bộ lại. Sau khi hủy, lượt thuê vẫn nằm trong lịch sử. Truy vấn tìm xe chỉ xét pending và active nên lịch đó được giải phóng nếu không có đơn khác. Trong Profile, effect tải danh sách, lọc pending ở tương lai và sắp từ gần đến xa. Bộ đếm giờ cập nhật mốc hiện tại, không phải cơ chế đồng bộ tức thời giữa các tab.

**Bài kiểm tra hai người.** A tạo đơn. B mở link chi tiết của A, không được nhận dữ liệu. A hủy hợp lệ, F5, kiểm tra tab Đã hủy và tìm lại cùng khoảng giờ. Tạo một đơn riêng cho các chương giao trả xe.

<a id="bai-21"></a>

## 21. Dựng khu quản lý và nạp dữ liệu cho nhân viên

Vào `/nhan-vien`. Màn hình có menu cố định, vùng nội dung đổi theo đường dẫn. `StaffApp` khai báo các route con bên trong layout. `Outlet` render trang đang chọn và chuyển dữ liệu qua context. `useOutletContext` ở từng trang đọc các giá trị do layout cung cấp.

**[client/src/pages/Staff/StaffApp.jsx](client/src/pages/Staff/StaffApp.jsx)**

<details>
<summary>Mở mã nguồn · StaffApp.jsx</summary>

```jsx
import { useState, useEffect } from 'react'
import { getStaffFleetApi, getOrders } from '../../services/staffApi'
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router'
import { House, Motorbike, Layers, FileText, ChartColumn, ExternalLink, LogOut, ChevronRight, ChevronDown } from 'lucide-react'
import { listVehicles } from './data'
import Overview from './Overview'
import Fleet from './Fleet'
import VehicleEditor from './VehicleEditor'
import VehicleTypes from './VehicleTypes'
import { Contracts, Inspection } from './Contracts'
import Reports from './Reports'
import './Staff.css'

const menu = [
    ['', 'Tổng quan', House],
    ['doi-xe', 'Đội xe', Motorbike],
    ['loai-xe', 'Loại xe', Layers],
    ['hop-dong', 'Hợp đồng', FileText],
    ['bao-cao', 'Báo cáo', ChartColumn]
]

function Layout({ account, onLogout }) {
    const { pathname } = useLocation()
    const section = pathname.split('/')[2] || ''
    const title = menu.find(([path]) => path === section)?.[1] || 'Không tìm thấy trang'
    const [fleet, setFleet] = useState(null)
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        let active = true

        async function loadFleet() {
            setError('')
            setLoading(true)

            try {

                const [data, rentals] = await Promise.all([getStaffFleetApi(), getOrders()])

                if (active) {
                    setFleet(data)
                    setOrders(rentals)
                }

            } catch (err) {

                if (active) {
                    setError(err.message)
                }

            } finally {

                if (active) {
                    setLoading(false)
                }
            }
        }

        loadFleet()

        return () => {
            active = false
        }

    }, [pathname])

    return (
        <div className="staff">
            <aside className="st-side">
                <Link to="/nhan-vien" className="st-brand">Rong<span>.</span><small>Quản lý cửa hàng</small></Link>
                <nav aria-label="Nghiệp vụ">
                    {menu.map(([path, label, Icon]) => (
                        <NavLink key={path} end={!path} to={path || '.'}>
                            <Icon size={20} />{label}
                        </NavLink>
                    ))}
                </nav>
                <div className="st-links">
                    <Link to="/"><ExternalLink size={19} />Xem trang thuê xe</Link>
                    <button type="button" className="logout-btn" onClick={onLogout}><LogOut size={19} />Đăng xuất</button>
                </div>
            </aside>
            <div className="st-body">
                <header className="st-top">
                    <div className="st-row">
                        <Link to="/nhan-vien" aria-label="Tổng quan"><House size={19} /></Link>
                        <ChevronRight size={16} /><b>{title}</b>
                    </div>
                    <details key={pathname} className="st-user">
                        <summary><b>{account.initials}</b><span>{account.name}<small>Nhân viên</small></span><ChevronDown size={16} /></summary>
                        <div className="st-card st-links">
                            <Link to="/">Xem trang thuê xe</Link>
                            <button type="button" className="logout-btn" onClick={onLogout}>Đăng xuất</button>
                        </div>
                    </details>
                </header>
                <main className="st-main">

                    {loading ? (

                        <p>Đang tải dữ liệu...</p>

                    ) : error ? (

                        <p role="alert">{error}</p>

                    ) : fleet && orders ? (

                        <Outlet
                            key={pathname}
                            context={{
                                fleet,
                                orders,
                                account,
                                setFleet,
                                bikes: listVehicles(fleet)
                            }}
                        />

                    ) : (

                        <p>Không thể tải dữ liệu.</p>

                    )}

                </main>
            </div>
        </div>
    )
}

export default function StaffApp({ account, onLogout }) {
    return (
        <Routes>
            <Route path="/nhan-vien" element={<Layout account={account} onLogout={onLogout} />}>
                <Route index element={<Overview />} />
                <Route path="doi-xe" element={<Fleet />} />
                <Route path="doi-xe/them" element={<VehicleEditor key="new" />} />
                <Route path="doi-xe/:code" element={<VehicleEditor />} />
                <Route path="loai-xe" element={<VehicleTypes />} />
                <Route path="hop-dong" element={<Contracts />} />
                <Route path="hop-dong/:id" element={<Inspection />} />
                <Route path="bao-cao" element={<Reports />} />
                <Route path="*" element={<Link to="/nhan-vien">Không tìm thấy trang. Về tổng quan →</Link>} />
            </Route>
        </Routes>
    )
}
```

</details>

**[client/src/pages/Staff/Parts.jsx](client/src/pages/Staff/Parts.jsx)**

<details>
<summary>Mở mã nguồn · Parts.jsx</summary>

```jsx
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { labels } from './data'

export function Title({ title, subtitle, children }) {
    return <div className="st-title st-between">
        <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
        {children}
    </div>
}

export function Badge({ status }) {
    const text = { ready: 'Đang khai thác', service: 'Bảo dưỡng', ...labels }
    return <span className={'st-badge st-' + status}>{text[status] || status}</span>
}

export function Stats({ items }) {
    return <div className="st-stats">
        {items.map(([Icon, label, value, tone]) => <div className="st-card st-row" key={label}>
            <span className={'st-icon st-' + tone}><Icon size={26}/></span>
            <div>{label}<strong>{value}</strong></div>
        </div>)}
    </div>
}

export function Table({ headings, children, empty = 'Không có dữ liệu phù hợp.' }) {
    return <div className="st-scroll">
        <table>
            <thead><tr>{headings.map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{children?.length ? children : <tr><td className="st-empty" colSpan={headings.length}>{empty}</td></tr>}</tbody>
        </table>
    </div>
}

export function Pager({ page, count, setPage, size = 6 }) {
    const pages = Math.max(1, Math.ceil(count / size))
    return <div className="st-between st-pager">
        <span>{count ? (page - 1) * size + 1 : 0}–{Math.min(count, page * size)} trong {count} kết quả</span>
        <div className="st-row">
            <button aria-label="Trang trước" disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={16}/></button>
            <b>{page} / {pages}</b>
            <button aria-label="Trang sau" disabled={page >= pages} onClick={() => setPage(page + 1)}><ChevronRight size={16}/></button>
        </div>
    </div>
}
```

</details>

**[client/src/pages/Staff/data.js](client/src/pages/Staff/data.js)**

<details>
<summary>Mở mã nguồn · data.js</summary>

```js
// Dữ liệu xe được tải từ backend
let seed = []

export function setVehicleData(vehicles) {
    seed = vehicles
}

// Trạng thái hợp đồng
export const labels = {
    pending: 'Chờ nhận xe',
    active: 'Đang thuê',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
}

// Định dạng tiền Việt Nam
export const money = n =>
    Number(n).toLocaleString('vi-VN') + ' đ'

// Định dạng số
export const number = n =>
    Number(n).toLocaleString('vi-VN')

// Định dạng ngày
export const day = (date = new Date()) => {

    const d = new Date(date)

    const pad = n => String(n).padStart(2, '0')

    return [
        d.getFullYear(),
        pad(d.getMonth() + 1),
        pad(d.getDate())
    ].join('-')
}

// Định dạng ngày giờ
export const dateLabel = value =>
    value
        ? new Date(value).toLocaleString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
        : 'Chưa ghi nhận'

// Chuẩn hóa từ khóa tìm kiếm
export const keyOf = s =>
    s.trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]/g, '')

// Chuyển dữ liệu xe sang cấu trúc đội xe
export function initialFleet() {

    const types = []

    const bikes = seed.map(({
        code,
        plate,
        km,
        image,
        ...model
    }) => {

        let type = types.find(
            t => t.name === model.name
        )

        if (!type) {

            type = {
                ...model,
                id: 'L' + (types.length + 1)
            }

            types.push(type)
        }

        return {
            code,
            plate,
            km,
            typeId: type.id,
            maintenance: false,
            note: '',
            photos: [image]
        }
    })

    return { types, bikes }
}

// Ghép thông tin xe và loại xe
export function listVehicles(fleet = initialFleet()) {

    if (!fleet) return []

    return fleet.bikes.map(b => ({

        ...fleet.types.find(t => t.id === b.typeId),

        ...b,

        image: b.photos[0]

    }))
}

// Thống kê doanh thu
export function summarize(orders, from, to) {

    const within = stamp =>
        stamp &&
        (!from || day(stamp) >= from) &&
        (!to || day(stamp) <= to)

    // Hợp đồng hoàn thành trong kỳ
    const done = orders.filter(o =>
        o.status === 'completed' &&
        within(o.back?.at)
    )

    // Hợp đồng được tạo trong kỳ
    const created = orders.filter(o =>
        within(o.createdAt)
    )

    // Tính tổng số lượt, số ngày và doanh thu
    const sum = list => list.reduce((s, o) => ({

        count: s.count + 1,

        days: s.days + o.days,

        total: s.total + o.total

    }), {
        count: 0,
        days: 0,
        total: 0
    })

    // Thống kê theo từng xe
    const rows = [...new Set(
        done.map(o => o.code)
    )].map(code => {

        const list = done.filter(o => o.code === code)

        const prices = [
            ...new Set(list.map(o => o.dailyPrice))
        ]

        return {
            code,
            name: list[0].vehicleName,
            plate: list[0].back.plate,

            price: prices.length === 1
                ? money(prices[0])
                : 'Nhiều mức giá',

            ...sum(list)
        }
    })

    return {
        rows,
        done: sum(done),
        created
    }
}
```

</details>

**[client/src/services/staffApi.js](client/src/services/staffApi.js)**

<details>
<summary>Mở mã nguồn · staffApi.js</summary>

```js
// Hàm gọi API dùng chung cho nhân viên
async function requestStaff(path, options = {}) {

    const response = await fetch('/api/staff' + path, {
        credentials: 'include',
        cache: 'no-store',
        ...options
    })

    const result = await response.json()

    if (!response.ok || !result.success) {

        throw new Error(
            result.message || 'Yêu cầu thất bại.'
        )
    }

    return result.data
}

// Lấy toàn bộ đội xe
export function getStaffFleetApi() {

    return requestStaff('/fleet')
}
// Cập nhật trạng thái xe
export function updateVehicleStatusApi(code, status) {

    return requestStaff(
        '/vehicles/' + encodeURIComponent(code) + '/status',
        {
            method: 'PATCH',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({ status })
        }
    )
}
// Thêm hoặc chỉnh sửa loại xe
export function saveVehicleTypeApi(data) {

    const path = data.id
        ? '/types/' + encodeURIComponent(data.id)
        : '/types'

    return requestStaff(path, {

        method: data.id ? 'PATCH' : 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
// Thêm và chỉnh sửa xe
export function saveVehicleApi(data, editingCode) {

    const path = editingCode
        ? '/vehicles/' + encodeURIComponent(editingCode)
        : '/vehicles'

    return requestStaff(path, {

        method: editingCode ? 'PATCH' : 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(data)
    })
}
export const getOrders = () => requestStaff('/rentals')
export const saveInspection = (code, body) =>
    requestStaff('/rentals/' + encodeURIComponent(code) + '/inspections', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify(body)
    })
```

</details>

**[server/routes/staffRoutes.js](server/routes/staffRoutes.js)**

<details>
<summary>Mở mã nguồn · staffRoutes.js</summary>

```js
import { staffOrders, recordInspection } from '../services/inspectionService.js'
import express from 'express'

import {
    requireAuth,
    requireRole
} from '../middleware/authMiddleware.js'

import {
    getFleet,
    changeVehicleStatus,
    saveType,
    saveBike
} from '../controllers/staffController.js'

const router = express.Router()

// Tất cả API bên dưới đều yêu cầu quyền nhân viên
router.use(requireAuth, requireRole('staff'))

// Lấy danh sách đội xe
router.get('/fleet', getFleet)
// Cập nhật trạng thái xe
router.patch(
    '/vehicles/:code/status',
    changeVehicleStatus
)
// Thêm loại xe
router.post('/types', saveType)

// Chỉnh sửa loại xe
router.patch('/types/:id', saveType)

// Thêm xe
router.post('/vehicles', saveBike)

// Chỉnh sửa xe
router.patch('/vehicles/:code', saveBike)

router.get('/rentals', async (req,res) => {
    try {
        res.set('Cache-Control','no-store').json({success:true,data:await staffOrders()})
    } catch(err) {
        console.error(err.code)
        res.status(500).json({success:false,message:'Không tải được hợp đồng.'})
    }
})

router.post('/rentals/:code/inspections', async (req,res) => {
    try {
        await recordInspection(req.params.code,req.user.id,req.body)
        res.status(201).json({success:true,data:true})
    } catch(err) {
        if (!err.businessStatus) console.error(err.code)
        res.status(err.businessStatus || 500).json({success:false,
            message:err.businessStatus ? err.message : 'Không lưu được biên bản.'})
    }
})
export default router
```

</details>
[client/src/pages/Staff/Staff.css](client/src/pages/Staff/Staff.css)

```css
.staff {
    --line: #e6e3df;
    --rust: var(--color-primary-hover);
    --muted: #635f5a;
    --soft: #faf8f5;
    display: grid;
    grid-template-columns: 216px minmax(0,1fr);
    min-height: 100dvh;
    color: #1b201e;
    background: #f8f7f5;
    font-size: 14px;
}
```

**Tại sao có cả fleet và bikes?** `fleet.types` giữ loại xe, `fleet.bikes` giữ xe vật lý và `typeId`. `listVehicles(fleet)` ghép hai phần và chọn ảnh đầu để render bảng. `initialFleet()` phục vụ dữ liệu xe phía khách từ `seed` đã nạp ở App. Các ID dạng L1 tạo trong hàm này chỉ phục vụ ghép dữ liệu cục bộ. API sửa xe phải dùng ID loại thật từ `getStaffFleet`.

`Promise.all` ở Layout lấy đội xe và hợp đồng. Dependency `pathname` khiến đổi trang tải lại dữ liệu. Hai yêu cầu phải cùng thành công mới có đủ dữ liệu cho layout. Nắm điểm này khi đang sửa một trang mà trang khác cũng báo lỗi. Router được gắn `requireAuth` và `requireRole('staff')` trước các handler. Hai route cuối xử lý hợp đồng trực tiếp trong `staffRoutes.js` rồi gọi `inspectionService.js`. Đừng tìm hai handler này trong `staffController.js`.

**Mốc hoàn thành.** Mở cùng trang ở hai phiên, một khách và một nhân viên. Đối chiếu chuyển hướng React và trạng thái HTTP. Kiểm tra sidebar, tiêu đề, tên người đăng nhập và link quay lại trang thuê.

<a id="bai-22"></a>

## 22. Quản lý loại xe, đội xe và trạng thái bảo dưỡng

Bắt đầu ở `getStaffFleet`. Đọc ba tập kết quả tách biệt rồi ghép ảnh theo vehicle_id. Một ảnh ứng với một phần tử của `photos`. Kiểu chuỗi của `typeId` giúp phép so sánh bằng nghiêm ngặt khớp với `select.value`. Trước khi lưu, VehicleEditor ép lại Number để controller kiểm tra số nguyên.

**[server/services/staffService.js](server/services/staffService.js)**

<details>
<summary>Mở mã nguồn · staffService.js</summary>

```js
import pool from '../config/db.js'
import {
    saveVehicleImage,
    removeVehicleImage
} from './imageService.js'
// Lấy toàn bộ đội xe và loại xe
export async function getStaffFleet() {

    // Danh sách loại xe
    const [types] = await pool.execute(`
        SELECT
            CAST(id AS CHAR) AS id,
            name,
            brand,
            type,
            cc,
            daily_price AS dailyPrice,
            description

        FROM vehicle_types

        ORDER BY id
    `)

    // Danh sách xe
    const [vehicles] = await pool.execute(`
        SELECT
            id,
            code,
            plate,
            CAST(type_id AS CHAR) AS typeId,
            km,
            status,
            note

        FROM vehicles

        ORDER BY code
    `)

    // Danh sách hình ảnh
    const [images] = await pool.execute(`
        SELECT
            vehicle_id,
            image_url

        FROM vehicle_images

        ORDER BY vehicle_id, sort_order
    `)

    // Ghép ảnh vào từng xe
    const bikes = vehicles.map(vehicle => ({

        id: vehicle.id,

        code: vehicle.code,

        plate: vehicle.plate,

        typeId: vehicle.typeId,

        km: vehicle.km,

        maintenance: vehicle.status === 'service',

        note: vehicle.note || '',

        photos: images
            .filter(image =>
                image.vehicle_id === vehicle.id
            )
            .map(image => image.image_url)

    }))

    return {
        types,
        bikes
    }
}
// Cập nhật trạng thái xe
export async function updateVehicleStatus(code, status) {

    const connection = await pool.getConnection()

    try {

        await connection.beginTransaction()

        const [vehicles] = await connection.execute(
            `SELECT id FROM vehicles
             WHERE code = ?
             FOR UPDATE`,
            [code]
        )

        if (!vehicles.length) {
            await connection.rollback()
            return 'not_found'
        }

        const vehicleId = vehicles[0].id

        if (status === 'service') {

            const [rentals] = await connection.execute(
                `SELECT id FROM rentals
                 WHERE vehicle_id = ?
                 AND status IN ('pending', 'active')
                 LIMIT 1
                 FOR UPDATE`,
                [vehicleId]
            )

            if (rentals.length) {
                await connection.rollback()
                return 'busy'
            }
        }

        await connection.execute(
            `UPDATE vehicles
             SET status = ?
             WHERE id = ?`,
            [status, vehicleId]
        )

        await connection.commit()

        return 'success'

    } catch (error) {

        await connection.rollback()

        throw error

    } finally {

        connection.release()
    }
}
// Thêm hoặc cập nhật loại xe
export async function saveVehicleType(data) {

    const {
        id,
        name,
        brand,
        type,
        cc,
        dailyPrice,
        description
    } = data

    if (id) {

        await pool.execute(
            `
            UPDATE vehicle_types
            SET
                name = ?,
                brand = ?,
                type = ?,
                cc = ?,
                daily_price = ?,
                description = ?
            WHERE id = ?
            `,
            [
                name,
                brand,
                type,
                cc,
                dailyPrice,
                description,
                id
            ]
        )

    } else {

        await pool.execute(
            `
            INSERT INTO vehicle_types (
                name,
                brand,
                type,
                cc,
                daily_price,
                description
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                name,
                brand,
                type,
                cc,
                dailyPrice,
                description
            ]
        )
    }

    return getStaffFleet()
}
// Thêm và chỉnh sửa xe
export async function saveVehicle(data, editingCode) {

    const {
        code,
        plate,
        typeId,
        km,
        status,
        note,
        photos
    } = data

    const connection = await pool.getConnection()

    const newImages = []

    let committed = false

    try {

        // Xử lý ảnh mới
        const images = []

        for (const photo of photos) {

            if (photo.startsWith('data:')) {

                const url = await saveVehicleImage(photo)

                newImages.push(url)

                images.push(url)

            } else {

                images.push(photo)
            }
        }

        await connection.beginTransaction()

        let vehicleId

        if (editingCode) {

            // Khóa xe cần chỉnh sửa
            const [rows] = await connection.execute(
                `SELECT id, km, plate, type_id
                 FROM vehicles
                 WHERE code = ?
                 FOR UPDATE`,
                [editingCode]
            )

            if (!rows.length) {
                throw new Error('NOT_FOUND')
            }

            const old = rows[0]

            vehicleId = old.id

            if (km < old.km) {
                throw new Error('INVALID_KM')
            }

            // Kiểm tra hợp đồng hiện tại
            const [rentals] = await connection.execute(
                `SELECT status
                 FROM rentals
                 WHERE vehicle_id = ?
                 AND status IN ('pending', 'active')
                 FOR UPDATE`,
                [vehicleId]
            )

            if (
                rentals.length &&
                (
                    status === 'service' ||
                    plate !== old.plate ||
                    typeId !== old.type_id
                )
            ) {
                throw new Error('VEHICLE_BUSY')
            }

            if (
                rentals.some(r => r.status === 'active') &&
                km !== old.km
            ) {
                throw new Error('VEHICLE_BUSY')
            }

            // Kiểm tra ảnh cũ thuộc đúng xe
            const [oldImages] = await connection.execute(
                `SELECT image_url
                 FROM vehicle_images
                 WHERE vehicle_id = ?`,
                [vehicleId]
            )

            const allowed = new Set([
                ...oldImages.map(i => i.image_url),
                ...newImages
            ])

            if (images.some(url => !allowed.has(url))) {
                throw new Error('INVALID_IMAGE')
            }

            await connection.execute(
                `UPDATE vehicles
                 SET plate = ?,
                     type_id = ?,
                     km = ?,
                     status = ?,
                     note = ?
                 WHERE id = ?`,
                [
                    plate,
                    typeId,
                    km,
                    status,
                    note,
                    vehicleId
                ]
            )

            // Cập nhật lại danh sách ảnh
            await connection.execute(
                `DELETE FROM vehicle_images
                 WHERE vehicle_id = ?`,
                [vehicleId]
            )

        } else {

            if (images.some(url => !newImages.includes(url))) {
                throw new Error('INVALID_IMAGE')
            }

            // Thêm xe mới
            const [result] = await connection.execute(
                `INSERT INTO vehicles (
                    code,
                    plate,
                    type_id,
                    km,
                    status,
                    note
                )
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    code,
                    plate,
                    typeId,
                    km,
                    status,
                    note
                ]
            )

            vehicleId = result.insertId
        }

        // Lưu ảnh theo thứ tự
        for (let i = 0; i < images.length; i++) {

            await connection.execute(
                `INSERT INTO vehicle_images (
                    vehicle_id,
                    image_url,
                    sort_order
                )
                VALUES (?, ?, ?)`,
                [
                    vehicleId,
                    images[i],
                    i + 1
                ]
            )
        }

        await connection.commit()

        committed = true

    } catch (error) {

        await connection.rollback()

        if (!committed) {
            await Promise.all(
                newImages.map(removeVehicleImage)
            )
        }

        throw error

    } finally {

        connection.release()
    }

    return getStaffFleet()
}
```

</details>

**[server/controllers/staffController.js](server/controllers/staffController.js)**

<details>
<summary>Mở mã nguồn · staffController.js</summary>

```js
import {
    getStaffFleet,
    updateVehicleStatus,
    saveVehicleType,
    saveVehicle
} from '../services/staffService.js'

// Lấy dữ liệu đội xe
export async function getFleet(req, res) {

    try {

        const fleet = await getStaffFleet()

        return res.status(200).json({
            success: true,
            data: fleet
        })

    } catch (error) {

        console.error(
            'Lỗi lấy dữ liệu đội xe:',
            error.code
        )

        return res.status(500).json({
            success: false,
            message: 'Không thể tải dữ liệu đội xe.'
        })
    }
}
// Thay đổi trạng thái xe
export async function changeVehicleStatus(req, res) {

    try {

        const { code } = req.params
        const { status } = req.body ?? {}

        if (!['ready', 'service'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái xe không hợp lệ.'
            })
        }

        const result = await updateVehicleStatus(
            code,
            status
        )

        if (result === 'not_found') {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy xe.'
            })
        }

        if (result === 'busy') {
            return res.status(409).json({
                success: false,
                message: 'Xe đang có lịch thuê, không thể bảo dưỡng.'
            })
        }

        return res.json({
            success: true,
            data: { code, status }
        })

    } catch (error) {

        console.error(error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể cập nhật trạng thái xe.'
        })
    }
}
// Thêm và chỉnh sửa loại xe
export async function saveType(req, res) {

    try {

        const {
            name,
            brand,
            type,
            cc,
            dailyPrice,
            description = ''
        } = req.body ?? {}

        const id = req.params.id

        if (id && !/^[1-9]\d*$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID loại xe không hợp lệ.'
            })
        }

        if (
            typeof name !== 'string' ||
            !name.trim() ||
            name.trim().length > 70
        ) {
            return res.status(400).json({
                success: false,
                message: 'Tên loại xe không hợp lệ.'
            })
        }

        if (
            typeof brand !== 'string' ||
            !brand.trim() ||
            brand.trim().length > 30
        ) {
            return res.status(400).json({
                success: false,
                message: 'Hãng xe không hợp lệ.'
            })
        }

        if (!['Xe số', 'Xe tay ga', 'Xe côn tay'].includes(type)) {
            return res.status(400).json({
                success: false,
                message: 'Kiểu xe không hợp lệ.'
            })
        }

        if (
            !Number.isInteger(cc) ||
            cc < 1 ||
            cc > 9999
        ) {
            return res.status(400).json({
                success: false,
                message: 'Dung tích động cơ không hợp lệ.'
            })
        }

        if (
            !Number.isInteger(dailyPrice) ||
            dailyPrice < 1 ||
            dailyPrice > 99999999
        ) {
            return res.status(400).json({
                success: false,
                message: 'Giá thuê không hợp lệ.'
            })
        }

        if (
            typeof description !== 'string' ||
            description.length > 500
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mô tả không được vượt quá 500 ký tự.'
            })
        }

        const fleet = await saveVehicleType({
            id,
            name: name.trim(),
            brand: brand.trim(),
            type,
            cc,
            dailyPrice,
            description: description.trim()
        })

        return res.status(id ? 200 : 201).json({
            success: true,
            message: 'Lưu loại xe thành công!',
            data: fleet
        })

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Tên loại xe đã tồn tại.'
            })
        }

        console.error(error.code)

        return res.status(500).json({
            success: false,
            message: 'Không thể lưu loại xe.'
        })
    }
}
// Thêm và chỉnh sửa xe
export async function saveBike(req, res) {

    try {

        const {
            code,
            plate,
            typeId,
            km,
            status,
            note = '',
            photos
        } = req.body ?? {}

        const editingCode = req.params.code

        function invalid(message) {
            return res.status(400).json({
                success: false,
                message
            })
        }

        if (
            typeof code !== 'string' ||
            !/^XE-\d{3,6}$/.test(code)
        ) {
            return invalid('Mã xe không hợp lệ.')
        }

        if (editingCode && editingCode !== code) {
            return invalid('Không được thay đổi mã xe.')
        }

        if (
            typeof plate !== 'string' ||
            !plate.trim() ||
            plate.trim().length > 18
        ) {
            return invalid('Biển số không hợp lệ.')
        }

        if (
            !Number.isInteger(typeId) ||
            typeId <= 0
        ) {
            return invalid('Loại xe không hợp lệ.')
        }

        if (
            !Number.isInteger(km) ||
            km < 0 ||
            km > 4294967295
        ) {
            return invalid('Số km không hợp lệ.')
        }

        if (!['ready', 'service'].includes(status)) {
            return invalid('Trạng thái không hợp lệ.')
        }

        if (
            typeof note !== 'string' ||
            note.length > 400
        ) {
            return invalid('Ghi chú tối đa 400 ký tự.')
        }

        if (
            !Array.isArray(photos) ||
            photos.length < 1 ||
            photos.length > 5 ||
            photos.some(p => typeof p !== 'string')
        ) {
            return invalid('Mỗi xe cần từ 1 đến 5 ảnh.')
        }

        const fleet = await saveVehicle({
            code,
            plate: plate.trim().toUpperCase(),
            typeId,
            km,
            status,
            note: note.trim(),
            photos
        }, editingCode)

        return res.status(editingCode ? 200 : 201).json({
            success: true,
            message: 'Lưu thông tin xe thành công!',
            data: fleet
        })

    } catch (error) {

        const messages = {
            NOT_FOUND: 'Không tìm thấy xe.',
            INVALID_KM: 'Số km không được giảm.',
            INVALID_IMAGE: 'Ảnh không hợp lệ hoặc vượt quá 500 KB.',
            VEHICLE_BUSY: 'Xe đang có hợp đồng, không thể thay đổi thông tin này.',
            ER_DUP_ENTRY: 'Mã xe hoặc biển số đã tồn tại.',
            ER_NO_REFERENCED_ROW_2: 'Loại xe không tồn tại.'
        }

        const message = messages[error.code] ||
            messages[error.message]

        if (message) {

            return res.status(
                error.message === 'NOT_FOUND' ? 404 : 409
            ).json({
                success: false,
                message
            })
        }

        console.error(error.code || error.message)

        return res.status(500).json({
            success: false,
            message: 'Không thể lưu thông tin xe.'
        })
    }
}
```

</details>

**Bước A · Loại xe.** `open({})` mở form thêm. `open(t)` giữ ID để sửa. `saveVehicleTypeApi` chọn POST hoặc PATCH. Tên loại xe phải duy nhất, giá theo ngày trong khoảng 1 đến 99.999.999 đồng, cc từ 1 đến 9999. Sau khi lưu, dùng `setFleet` thay danh mục bằng kết quả server trả về. Chỉ thêm một loại xe sẽ chưa tạo ra biển số hay xe cho khách đặt.

**[client/src/pages/Staff/VehicleTypes.jsx](client/src/pages/Staff/VehicleTypes.jsx)**

<details>
<summary>Mở mã nguồn · VehicleTypes.jsx</summary>

```jsx
import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { Plus, X } from 'lucide-react'
import { money, keyOf } from './data'
import { saveVehicleTypeApi } from '../../services/staffApi'
import { Title, Table } from './Parts'

export default function VehicleTypes() {
    const { fleet, setFleet } = useOutletContext()
    const [saving, setSaving] = useState(false)
    const [query, setQuery] = useState('')
    const [edit, setEdit] = useState(null)
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')
    const rows = fleet.types.filter(t => keyOf(t.name + ' ' + t.brand).includes(keyOf(query)))

    function open(item) {
        setEdit(item)
        setError('')
        setNotice('')
    }

    async function submit(e) {

        e.preventDefault()

        if (saving) return

        const fields = Object.fromEntries(
            new FormData(e.currentTarget)
        )

        setSaving(true)
        setError('')

        try {

            const updatedFleet = await saveVehicleTypeApi({

                id: edit.id,

                name: fields.name.trim(),

                brand: fields.brand.trim(),

                type: fields.type,

                cc: Number(fields.cc),

                dailyPrice: Number(fields.dailyPrice),

                description: fields.description.trim()
            })

            setFleet(updatedFleet)

            open(null)

            setQuery('')

            setNotice(
                'Đã lưu ' + fields.name.trim() + '.'
            )

        } catch (err) {

            setError(err.message)

        } finally {

            setSaving(false)
        }
    }

    return <div className={edit ? 'st-columns st-type-layout' : ''}>
        <div>
            <Title title="Loại xe" />
            <div className="st-row st-tools">
                <button className="st-primary" onClick={() => open({})}><Plus size={18} />Thêm loại xe</button>
                <input type="search" placeholder="Tìm tên loại hoặc hãng" aria-label="Tìm loại xe"
                    value={query} onChange={e => setQuery(e.target.value)} />
            </div>
            {notice && <p role="status">{notice}</p>}
            <section className="st-card st-wide">
                <Table headings={['Tên loại', 'Hãng', 'Dung tích', 'Giá / ngày', 'Số xe']}>
                    {rows.map(t => <tr key={t.id} className={edit?.id === t.id ? 'st-picked' : ''}>
                        <td><button className="st-link" onClick={() => open(t)}>{t.name}</button></td>
                        <td>{t.brand}</td><td>{t.cc} cc</td><td>{money(t.dailyPrice)}</td>
                        <td>{fleet.bikes.filter(b => b.typeId === t.id).length}</td>
                    </tr>)}
                </Table>
            </section>
            <small>Chọn tên loại xe để chỉnh sửa.</small>
        </div>
        {edit && <form key={edit.id || 'new'} className="st-card st-form" onSubmit={submit}>
            <div className="st-between">
                <h2>{edit.id ? 'Chỉnh sửa' : 'Thêm'} loại xe</h2>
                <button type="button" aria-label="Đóng" onClick={() => open(null)}><X size={18} /></button>
            </div>
            <label>Tên loại<input name="name" required maxLength={70} defaultValue={edit.name} /></label>
            <label>Hãng<input name="brand" required maxLength={30} defaultValue={edit.brand} /></label>
            <label>Kiểu xe<select name="type" defaultValue={edit.type}>
                <option>Xe số</option><option>Xe tay ga</option><option>Xe côn tay</option>
            </select></label>
            <label>Dung tích động cơ (cc)<input name="cc" type="number" required min="1" max="9999" defaultValue={edit.cc} /></label>
            <label>Giá theo ngày (đ)<input name="dailyPrice" type="number" required min="1" max="99999999" defaultValue={edit.dailyPrice} /></label>
            <label>Mô tả<textarea name="description" rows="3" maxLength={500} defaultValue={edit.description} /></label>
            <p className="st-tip">Giá mới áp dụng cho lần đặt sau. Đơn đã đặt giữ nguyên giá.</p>
            {error && <p role="alert">{error}</p>}
            <div className="st-actions">
                <button type="button" onClick={() => open(null)}>Hủy</button>
                <button className="st-primary">Lưu thay đổi</button>
            </div>
        </form>}
    </div>
}
```

</details>

**Bước B · Đội xe.** `Fleet` tìm theo mã, biển hoặc tên bằng `keyOf`. Hàm chuẩn hóa dấu giúp tìm “so” trong “số”. Ngày xem lịch được quy về đầu ngày tới đầu ngày kế. Một dòng hiển thị cả tình trạng khai thác và lịch thuê vì chúng trả lời hai câu hỏi riêng.

**[client/src/pages/Staff/Fleet.jsx](client/src/pages/Staff/Fleet.jsx)**

<details>
<summary>Mở mã nguồn · Fleet.jsx</summary>

```jsx
import { useState } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router'
import { Pencil, Eye, Plus } from 'lucide-react'
import { keyOf, number, day } from './data'
import { Badge, Pager, Table, Title } from './Parts'
import {
    updateVehicleStatusApi
} from '../../services/staffApi'
export default function Fleet() {
    const { fleet, bikes, orders, setFleet } = useOutletContext()

    const [updating, setUpdating] = useState(false)
    const [query, setQuery] = useSearchParams()
    const [page, setPage] = useState(1)
    const text = query.get('q') || ''
    const type = query.get('type') || ''
    const status = query.get('status') || ''
    const [today] = useState(() => day())
    const date = query.get('date') || today
    const start = new Date(date + 'T00:00')
    const end = new Date(start)
    end.setDate(end.getDate() + 1)
    // Chuyển trạng thái bảo dưỡng
    async function toggleMaintenance(bike) {

        if (updating) return

        const status = bike.maintenance
            ? 'ready'
            : 'service'

        const question = bike.maintenance
            ? `Đưa xe ${bike.code} trở lại khai thác?`
            : `Chuyển xe ${bike.code} sang bảo dưỡng?`

        if (!window.confirm(question)) return

        setUpdating(true)

        try {

            await updateVehicleStatusApi(
                bike.code,
                status
            )

            setFleet(prev => ({
                ...prev,

                bikes: prev.bikes.map(item =>

                    item.code === bike.code
                        ? {
                            ...item,
                            maintenance: status === 'service'
                        }
                        : item
                )
            }))

        } catch (error) {

            window.alert(error.message)

        } finally {

            setUpdating(false)
        }
    }
    function change(e) {
        const params = new URLSearchParams(query)
        const { name, value } = e.target
        if (value) params.set(name, value)
        else params.delete(name)
        setPage(1)
        setQuery(params, { replace: true })
    }

    const rows = bikes.filter(b =>
        (!type || b.typeId === type) && (!status || (b.maintenance ? 'service' : 'ready') === status) &&
        keyOf([b.code, b.plate, b.name].join(' ')).includes(keyOf(text)))
    const current = Math.min(page, Math.ceil(rows.length / 6) || 1)

    return <>
        <Title title="Đội xe" subtitle={bikes.length + ' xe · Quản lý thông tin và trạng thái khai thác'}>
            <Link className="st-btn st-primary" to="them"><Plus size={18} />Thêm xe</Link>
        </Title>
        <section className="st-card">
            <div className="st-filters">
                <input type="search" name="q" aria-label="Tìm xe" placeholder="Mã xe, tên hoặc biển số" value={text} onChange={change} />
                <select name="type" aria-label="Loại xe" value={type} onChange={change}>
                    <option value="">Tất cả loại xe</option>
                    {fleet.types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
                <select name="status" aria-label="Trạng thái khai thác" value={status} onChange={change}>
                    <option value="">Mọi trạng thái</option>
                    <option value="ready">Đang khai thác</option>
                    <option value="service">Bảo dưỡng</option>
                </select>
                <input type="date" name="date" value={date} aria-label="Ngày xem lịch" onChange={change} />
            </div>
            <small>Xe có lịch khi một lượt đặt trùng với bất kỳ thời điểm nào trong ngày đã chọn.</small>
        </section>
        <section className="st-card st-wide">
            <Table headings={['Xe', 'Biển số', 'Loại xe', 'Km hiện tại', 'Khai thác', 'Lịch đã chọn', 'Thao tác']}>
                {rows.slice((current - 1) * 6, current * 6).map(b => <tr key={b.code}>
                    <td><div className="st-row"><img className="st-thumb" src={b.image} alt="" /><div>
                        <b>{b.code}</b><small>{b.name}</small></div></div></td>
                    <td>{b.plate}</td><td>{b.type} · {b.cc} cc</td><td>{number(b.km)} km</td>
                    <td>
                        <button
                            type="button"
                            className="st-btn"
                            disabled={updating}
                            onClick={() => toggleMaintenance(b)}
                            title="Nhấn để thay đổi trạng thái"
                        >
                            <Badge
                                status={b.maintenance ? 'service' : 'ready'}
                            />
                        </button>
                    </td>
                    <td>{b.maintenance ? 'Không nhận đặt' : orders.some(o => o.code === b.code && ['active','pending'].includes(o.status) && Date.parse(o.pickup) < +end && Date.parse(o.dropoff) > +start) ? 'Có lịch thuê' : 'Trống'}</td>
                    <td><div className="st-row">
                        <Link className="st-btn" aria-label={'Sửa ' + b.code} to={b.code}><Pencil size={16} /></Link>
                        <Link className="st-btn" aria-label={'Xem ' + b.code} to={b.code + '?xem=1'}><Eye size={17} /></Link>
                    </div></td>
                </tr>)}
            </Table>
            <Pager count={rows.length} page={current} setPage={setPage} />
        </section>
    </>
}
```

</details>

**Bước C · Khóa khi đổi trạng thái.** Nhấn badge bảo dưỡng, xác nhận rồi kiểm tra Network. Service khóa hàng xe và khi chuyển sang service sẽ kiểm tra các đơn pending hoặc active. Nếu có một đơn như vậy, trả 409. Khi thành công, map tạo mảng bikes mới và chỉ đổi maintenance cho xe có mã khớp. Mở trang khách ở tab khác và tải lại để kiểm tra danh sách.

**Bài tập có kết quả đo được.** Tạo một loại xe bằng tên riêng của nhóm. Thay giá sau khi đã có một đơn. Đối chiếu `vehicle_types.daily_price` hiện tại với `rentals.daily_price` của đơn trước đó. Chúng có thể khác nhau mà cả hai đều đúng.

<a id="bai-23"></a>

## 23. Thêm xe, sửa thông tin và xử lý ảnh

Hãy theo một ảnh từ lúc chọn file đến lúc trình duyệt tải lại.

1. Form nhận JPG hoặc PNG tối đa 500 KB mỗi ảnh. `FileReader.readAsDataURL` đọc file vào một chuỗi để xem trước. Dùng một đến năm ảnh và nút đặt làm bìa để đưa ảnh đã chọn về vị trí 0.
2. `saveVehicleApi` gửi JSON. Tệp cũ là URL, ảnh mới có tiền tố data. Base64 tăng kích thước nên server đặt giới hạn riêng cho route nhập xe.
3. Service kiểm tra dữ liệu ảnh, đọc metadata qua sharp, giới hạn pixel, xoay theo hướng ảnh rồi thu nhỏ về tối đa 1200 px chiều ngang. Tên WebP dùng UUID để tránh xung đột.
4. Trong transaction, service tìm xe và các lịch liên quan nếu đang sửa. Kiểm tra số km, mã, ràng buộc biển số và quyền sử dụng đường dẫn ảnh cũ. Ghi xe, thay các hàng ảnh và lưu `sort_order = i + 1`. Vị trí 0 trong JavaScript tương ứng 1 trong MySQL.
5. Nếu lưu database thất bại, hàm dọn cố gắng xóa các ảnh mới tạo trong lần này. Hệ thống file không tự rollback cùng SQL. Khi bỏ ảnh cũ khỏi xe, bản hiện tại có thể giữ file cũ trên đĩa.

**[client/src/pages/Staff/VehicleEditor.jsx](client/src/pages/Staff/VehicleEditor.jsx)**

<details>
<summary>Mở mã nguồn · VehicleEditor.jsx</summary>

```jsx
import { useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router'
import { Plus } from 'lucide-react'
import { money, dateLabel } from './data'
import { saveVehicleApi } from '../../services/staffApi'
import { Badge, Title, Table } from './Parts'

const list = '/nhan-vien/doi-xe'

export default function VehicleEditor() {
    const { code } = useParams()
    const [params] = useSearchParams()
    const readOnly = params.get('xem') === '1'
    const go = useNavigate()
    const { fleet, orders, setFleet } = useOutletContext()
    const bike = fleet.bikes.find(b => b.code === code)
    const [typeId, setTypeId] = useState(bike?.typeId ?? fleet.types[0].id)
    const model = fleet.types.find(t => t.id === typeId)
    const [photos, setPhotos] = useState(bike?.photos || [])
    const [selected, select] = useState(0)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const history = orders.filter(o => o.code === code).reverse().slice(0, 5)
    if (code && !bike) return <Link to={list}>Không tìm thấy xe. Về đội xe →</Link>

    function addPhoto(e) {
        const file = e.target.files[0]
        e.target.value = ''
        if (!file) return
        if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 512000) {
            setError('Chọn một ảnh JPG hoặc PNG tối đa 500 KB.')
            return
        }
        setLoading(true)
        setError('')
        const reader = new FileReader()
        reader.onload = () => {
            setPhotos(old => [...old, reader.result])
            select(photos.length)
        }
        reader.onerror = () => setError('Không đọc được ảnh.')
        reader.onloadend = () => setLoading(false)
        reader.readAsDataURL(file)
    }

    async function submit(e) {

        e.preventDefault()

        if (readOnly || loading) return

        const fields = Object.fromEntries(
            new FormData(e.currentTarget)
        )

        if (!photos.length) {
            return setError('Vui lòng thêm ít nhất một ảnh xe.')
        }

        setLoading(true)
        setError('')

        try {

            const updatedFleet = await saveVehicleApi({

                code: fields.code.trim().toUpperCase(),

                plate: fields.plate.trim().toUpperCase(),

                typeId: Number(typeId),

                km: Number(fields.km),

                status: fields.status,

                note: fields.note.trim(),

                photos

            }, code)

            setFleet(updatedFleet)

            go(list)

        } catch (err) {

            setError(err.message)

        } finally {

            setLoading(false)
        }
    }

    return <form onSubmit={submit}>
        <Title title={readOnly ? 'Chi tiết xe' : bike ? 'Chỉnh sửa xe' : 'Thêm xe'}
            subtitle={bike ? bike.code + ' · ' + bike.plate : 'Mỗi xe có một mã và một biển số riêng.'}>
            <div className="st-actions">
                <Link className="st-btn" to={list}>{readOnly ? 'Về đội xe' : 'Hủy'}</Link>
                {readOnly ? <Link className="st-btn st-primary" to={list + '/' + code}>Chỉnh sửa</Link>
                    : <button className="st-primary" disabled={loading}>Lưu thay đổi</button>}
            </div>
        </Title>
        {error && <p role="alert">{error}</p>}
        <div className="st-columns">
            <section className="st-card">
                <h2>Thông tin xe</h2>
                <fieldset disabled={readOnly} className="st-form">
                    <div className="st-pair">
                        <label>Mã xe<input required name="code" placeholder="XE-025" readOnly={!!bike} defaultValue={code} /></label>
                        <label>Biển số<input name="plate" required maxLength={18} defaultValue={bike?.plate} /></label>
                    </div>
                    <label>Loại xe<select value={typeId} onChange={e => setTypeId(e.target.value)}>
                        {fleet.types.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select></label>
                    <div className="st-summary">
                        <div>Hãng<b>{model.brand}</b></div><div>Dung tích<b>{model.cc} cc</b></div>
                        <div>Giá / ngày<b>{money(model.dailyPrice)}</b></div>
                    </div>
                    <small>Giá thuê được quản lý tại <Link className="st-text" to="/nhan-vien/loai-xe">Loại xe</Link>.</small>
                    <div className="st-pair">
                        <label>Số km hiện tại<input type="number" name="km" required min={bike?.km ?? 0} defaultValue={bike?.km ?? 0} /></label>
                        <label>Trạng thái khai thác<select name="status" defaultValue={bike?.maintenance ? 'service' : 'ready'}>
                            <option value="ready">Đang khai thác</option><option value="service">Bảo dưỡng</option>
                        </select></label>
                    </div>
                    <label>Ghi chú nội bộ<textarea name="note" rows="3" maxLength={400} defaultValue={bike?.note} /></label>
                </fieldset>
            </section>
            <section className="st-card">
                <h2>Hình ảnh xe</h2>
                {photos.length ? <img className="st-hero" alt={model.name} src={photos[selected]} />
                    : <p className="st-empty">Thêm ảnh xe trước khi lưu.</p>}
                <div className="st-photos">
                    {photos.map((p, i) => <button type="button" key={i} aria-label={'Xem ảnh ' + (i + 1)}
                        aria-pressed={i === selected} onClick={() => select(i)}><img alt="" src={p} /></button>)}
                    {!readOnly && photos.length < 5 && <label className="st-btn"><Plus size={16} />Thêm ảnh
                        <input type="file" accept="image/png,image/jpeg" disabled={loading} onChange={addPhoto} />
                    </label>}
                </div>
                {!readOnly && <>
                    <small>Ảnh đầu làm bìa · JPG hoặc PNG, tối đa 500 KB mỗi ảnh.</small>
                    {!!photos.length && <div className="st-actions">
                        <button type="button" disabled={!selected || loading} onClick={() => {
                            setPhotos([photos[selected], ...photos.filter((_, i) => i !== selected)])
                            select(0)
                        }}>Đặt làm bìa</button>
                        <button type="button" disabled={loading} onClick={() => {
                            setPhotos(photos.filter((_, i) => i !== selected))
                            select(0)
                        }}>Bỏ ảnh này</button>
                    </div>}
                </>}
            </section>
        </div>
        {bike && <section className="st-card">
            <h2>Lịch thuê gần nhất</h2>
            <Table headings={['Mã hợp đồng', 'Khách hàng', 'Nhận xe', 'Trả xe', 'Thành tiền', 'Trạng thái']}>
                {history.map(o => <tr key={o.id}>
                    <td><Link className="st-text" to={'/nhan-vien/hop-dong/' + o.id}>{o.id}</Link></td>
                    <td>{o.renterName}</td><td>{dateLabel(o.pickup)}</td><td>{dateLabel(o.dropoff)}</td>
                    <td>{money(o.total)}</td><td><Badge status={o.status} /></td>
                </tr>)}
            </Table>
        </section>}
    </form>
}
```

</details>

**[server/services/imageService.js](server/services/imageService.js)**

<details>
<summary>Mở mã nguồn · imageService.js</summary>

```js
import sharp from 'sharp'
import { randomUUID } from 'node:crypto'
import { mkdir, unlink } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const folder = fileURLToPath(
    new URL('../uploads/vehicles/', import.meta.url)
)

// Lưu ảnh xe
export async function saveVehicleImage(image) {

    const match = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/]+={0,2})$/
        .exec(image)

    if (!match) {
        throw new Error('INVALID_IMAGE')
    }

    const buffer = Buffer.from(match[2], 'base64')

    if (buffer.length > 512000) {
        throw new Error('INVALID_IMAGE')
    }

    await mkdir(folder, { recursive: true })

    const filename = randomUUID() + '.webp'

    const filePath = path.join(folder, filename)

    try {

        const photo = sharp(buffer, {
            limitInputPixels: 25000000
        })

        const metadata = await photo.metadata()

        if (!['jpeg', 'png'].includes(metadata.format)) {
            throw new Error('INVALID_IMAGE')
        }

        await photo
            .rotate()
            .resize({
                width: 1200,
                withoutEnlargement: true
            })
            .webp({ quality: 85 })
            .toFile(filePath)

        return '/api/uploads/vehicles/' + filename

    } catch (error) {

        await unlink(filePath).catch(() => {})

        if (error.code === 'ENOSPC' || error.code === 'EACCES') {
            throw error
        }

        throw new Error('INVALID_IMAGE')
    }
}

// Dọn ảnh mới khi giao dịch thất bại
export async function removeVehicleImage(url) {

    if (!/^\/api\/uploads\/vehicles\/[a-f0-9-]{36}\.webp$/.test(url)) {
        return
    }

    await unlink(
        path.join(folder, path.basename(url))
    ).catch(() => {})
}
```

</details>

**Điểm dễ bỏ qua.** Sửa xe dùng mã trên URL làm định danh. Mã đã lưu không được đổi. Đơn pending hoặc active hạn chế đổi loại, biển và chuyển bảo dưỡng. Xe đang active còn hạn chế đổi km bên ngoài quy trình giao trả. Một biển số đã tồn tại bị MySQL chặn dù hai form cùng gửi.

```sql
SELECT v.code, t.name, v.status, i.sort_order, i.image_url
FROM rong.vehicles v
JOIN rong.vehicle_types t ON t.id = v.type_id
LEFT JOIN rong.vehicle_images i ON i.vehicle_id = v.id
WHERE v.code = 'XE-001' ORDER BY i.sort_order;
```

**Thử lại với mã vừa thêm.** Mở URL ảnh đã lưu. So sánh số hàng ảnh, ảnh bìa trong bảng nhân viên, ảnh trên thẻ và số ảnh trong gallery. Ghi riêng kết quả từng khâu để phân biệt ảnh đã lưu thành công với ảnh chưa được hiển thị.

<a id="bai-24"></a>

## 24. Quản lý hợp đồng toàn cửa hàng

Từ `/nhan-vien/hop-dong`, tìm theo tên người thuê, mã đơn hoặc mã xe. Xem hàm `Contracts` lọc ngày và trạng thái, chia sáu dòng mỗi trang. `Inspection` tìm đúng đơn và xe theo URL. `Record` chọn giao diện dựa trên trạng thái. `key={id + order.status}` tạo lại form phù hợp khi bước nghiệp vụ thay đổi.

**[client/src/pages/Staff/Contracts.jsx](client/src/pages/Staff/Contracts.jsx)**

<details>
<summary>Mở mã nguồn · Contracts.jsx</summary>

```jsx
import { saveInspection } from '../../services/staffApi'
import { useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router'
import { labels, day, dateLabel, number, money, keyOf } from './data'
import { Badge, Pager, Table, Title } from './Parts'

const list = '/nhan-vien/hop-dong'

export function Contracts() {
    const { orders, bikes } = useOutletContext()
    const [params,setParams] = useSearchParams()
    const [page,setPage] = useState(1)
    const search = params.get('q') || ''
    const code = params.get('code')
    const from = params.get('from')
    const to = params.get('to')
    const status = params.get('status') || 'all'
    const invalid = from && to && from > to
    const rows = orders.filter(o => !invalid && (!code || code === o.code) &&
        (!from || o.dropoff.slice(0,10) >= from) && (!to || o.pickup.slice(0,10) <= to) &&
        keyOf(o.id + o.renterName + o.code).includes(keyOf(search))).reverse()
    const filter = value => rows.filter(o => value === 'all' || value === o.status)
    const results = filter(status)
    const current = Math.min(page, Math.ceil(results.length / 6) || 1)

    function change(name,value) {
        const next = new URLSearchParams(params)
        if (value) next.set(name,value)
        else next.delete(name)
        setParams(next,{replace:true})
        setPage(1)
    }

    return <>
        <Title title="Hợp đồng thuê" subtitle="Tra cứu lượt thuê và xử lý bàn giao, nhận trả"/>
        <section className="st-card st-filters">
            <label>Mã thuê / khách hàng<input type="search" value={search} placeholder="Nhập mã hoặc tên khách" onChange={e => change('q',e.target.value)}/></label>
            <label>Xe<select value={code || ''} onChange={e => change('code',e.target.value)}>
                <option value="">Tất cả xe</option>
                {bikes.map(b => <option key={b.code} value={b.code}>{b.code} · {b.plate}</option>)}
            </select></label>
            <label>Từ ngày<input type="date" value={from || ''} onChange={e => change('from',e.target.value)}/></label>
            <label>Đến ngày<input type="date" value={to || ''} onChange={e => change('to',e.target.value)}/></label>
            <button onClick={() => {setParams({}); setPage(1)}}>Đặt lại</button>
        </section>
        {invalid && <p role="alert">Ngày kết thúc phải từ ngày bắt đầu trở đi.</p>}
        <div className="st-tabs">
            {Object.entries({all:'Tất cả', ...labels}).map(([key,label]) => <button key={key}
                onClick={() => change('status',key)} aria-pressed={key === status}>{label} ({filter(key).length})</button>)}
        </div>
        <section className="st-card st-wide">
            <Table headings={['Mã thuê','Khách hàng','Xe / biển số','Nhận – trả','Tổng tiền','Trạng thái','Thao tác']}>
                {results.slice((current-1)*6,current*6).map(o => <tr key={o.id}>
                    <td><b>{o.id}</b></td><td>{o.renterName}</td>
                    <td>{o.vehicleName}<small>{o.plate || bikes.find(b => b.code === o.code)?.plate} · {o.code}</small></td>
                    <td>{dateLabel(o.pickup)}<small>{dateLabel(o.dropoff)}</small></td>
                    <td>{money(o.total)}</td><td><Badge status={o.status}/></td>
                    <td><Link className={'st-btn ' + (['active','pending'].includes(o.status) ? 'st-primary' : '')} to={o.id}>
                        {o.status === 'active' ? 'Nhận trả' : o.status === 'pending' ? 'Bàn giao' : 'Chi tiết'}
                    </Link></td>
                </tr>)}
            </Table>
            <Pager page={current} count={results.length} setPage={setPage}/>
        </section>
    </>
}

export function Inspection() {
    const { id } = useParams()
    const { orders, bikes } = useOutletContext()
    const order = orders.find(o => o.id === id)
    const bike = bikes.find(b => b.code === order?.code)
    return order && bike ? <Record key={id + order.status} order={order} bike={bike}/> :
        <Link to={list}>Không tìm thấy hợp đồng hoặc xe. Về danh sách →</Link>
}

function Record({ order, bike }) {
    const [saving, setSaving] = useState(false)
    const go = useNavigate()
    const start = order.status === 'pending'
    const editable = start || order.status === 'active'
    const [now] = useState(() => new Date())
    const stamp = day(now) + 'T' + now.toTimeString().slice(0,5)
    const [km, setKm] = useState(String(bike.km))
    const [error, setError] = useState('')
    const title = !editable ? 'Chi tiết hợp đồng' : start ? 'Bàn giao xe' : 'Nhận trả xe'

    async function submit(e) {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        try {
            if (saving) return
            setSaving(true)
            await saveInspection(order.id, {
                kind: start ? 'handover' : 'return',
                km: Number(km), at: data.get('at'), condition: data.get('condition').trim(),
                maintenance: data.get('state') === 'service',
                checked: data.has('plate') && data.has('checked')
            })

            go(list, {replace:true})
        } catch (err) { setSaving(false); setError(err.message) }
    }

    return <>
        <Title title={title} subtitle={'Hợp đồng · ' + order.id}>
            <Badge status={order.status}/>
        </Title>
        <div className="st-columns st-contract">
            <section className="st-card st-info">
                <div className="st-row">
                    <img className="st-picture" src={bike.image} alt=""/>
                    <div><h2>{order.vehicleName}</h2>{order.code} · {order.plate || bike.plate}</div>
                </div>
                <p>Khách thuê <b>{order.renterName}</b></p>
                {order.phone && <p>Liên hệ <b>{order.phone}</b></p>}
                {order.license && <p>Giấy phép <b>{order.license}</b></p>}
                <p>Nhận xe <b>{dateLabel(order.pickup)}</b></p>
                <p>Trả xe <b>{dateLabel(order.dropoff)}</b></p>
                <p>Nhận tại <b>{order.location === 'rong-lang' ? 'Cửa hàng Rong' : order.location}</b></p>
                {order.note && <p>Ghi chú <b>{order.note}</b></p>}
                <p>Đơn giá đã đặt <b>{order.days} ngày × {money(order.dailyPrice)}</b></p>
                <p className="st-price">Giá trị hợp đồng <b>{money(order.total)}</b></p>
            </section>
            {editable && <form onSubmit={submit} className="st-card st-form">
                <h2>{start ? 'Ghi nhận khi bàn giao' : 'Ghi nhận khi trả'}</h2>
                {bike.maintenance && <p role="alert">Xe đang bảo dưỡng. Kiểm tra lại trước khi bàn giao.</p>}
                <label>{start ? 'Ngày giờ bàn giao' : 'Thời gian trả xe'}
                    <input name="at" type="datetime-local" required defaultValue={stamp}/>
                </label>
                <div className="st-pair">
                    <label>{start ? 'Km hiện tại' : 'Km đầu kỳ'}<input readOnly value={number(order.out?.km ?? bike.km)}/></label>
                    <label>{start ? 'Số km đầu kỳ' : 'Số km cuối kỳ'}
                        <input type="number" value={km} min={bike.km} required onChange={e => setKm(e.target.value)}/>
                    </label>
                </div>
                {!start && order.out && <p className="st-tip">Quãng đường · {number(Number(km) - order.out.km)} km</p>}
                <label>Tình trạng xe<textarea rows="3" maxLength={500} name="condition" required/></label>
                {!start && <label>Khai thác sau khi trả<select name="state">
                    <option value="ready">Tiếp tục khai thác</option><option value="service">Chuyển bảo dưỡng</option>
                </select></label>}
                <label className="st-check"><input type="checkbox" required name="plate"/>Đã đối chiếu xe và biển số</label>
                <label className="st-check"><input type="checkbox" required name="checked"/>Đã kiểm tra tình trạng cùng khách</label>
                {error && <p role="alert">{error}</p>}
                <button disabled={saving} className="st-primary">{saving ? "Đang lưu..." : start ? 'Xác nhận bàn giao' : 'Hoàn tất trả xe'}</button>
            </form>}
            <section className="st-card st-info">
                <h2>Lịch sử hợp đồng</h2>
                <p>Đặt xe <b>{dateLabel(order.createdAt)}</b></p>
                {[order.out,order.back].map((r,i) => r && <div className="st-event" key={i}>
                    <b>{i ? 'Đã trả xe' : 'Đã bàn giao'} · {dateLabel(r.at)}</b>
                    <small>{r.staff} · {number(r.km)} km</small>{r.condition}
                </div>)}
                {order.cancelledAt && <p>Đã hủy <b>{dateLabel(order.cancelledAt)}</b></p>}
            </section>
        </div>
        <Link className="st-btn" to={list}>← Về hợp đồng</Link>
    </>
}
```

</details>

**[server/services/inspectionService.js](server/services/inspectionService.js)**

<details>
<summary>Mở mã nguồn · inspectionService.js</summary>

```js
import pool from '../config/db.js'

export async function staffOrders(db = pool) {
    const [rows] = await db.query(`
        SELECT r.rental_code id, v.code, v.plate, t.name vehicleName,
            u.full_name renterName, u.phone,
            CONCAT(u.license_class, ' · ****', RIGHT(u.license_number,4)) license,
            r.status, r.note, r.pickup_location location, r.daily_price dailyPrice,
            r.rental_days days, r.total_amount total,
            DATE_FORMAT(r.pickup_time,'%Y-%m-%dT%H:%i') pickup,
            DATE_FORMAT(r.dropoff_time,'%Y-%m-%dT%H:%i') dropoff,
            DATE_FORMAT(r.created_at,'%Y-%m-%dT%H:%i:%s') createdAt,
            DATE_FORMAT(r.cancelled_at,'%Y-%m-%dT%H:%i:%s') cancelledAt,
            i.inspection_type kind, i.km, i.vehicle_condition conditionText,
            DATE_FORMAT(i.inspection_time,'%Y-%m-%dT%H:%i') atTime,
            s.full_name staff
        FROM rentals r JOIN vehicles v ON v.id=r.vehicle_id
        JOIN vehicle_types t ON t.id=v.type_id JOIN users u ON u.id=r.customer_id
        LEFT JOIN rental_inspections i ON i.rental_id=r.id
        LEFT JOIN users s ON s.id=i.staff_id ORDER BY r.id, i.id`)
    const orders = new Map()
    for (const {kind, km, conditionText, atTime, staff, ...row} of rows) {
        if (!orders.has(row.id)) orders.set(row.id, row)
        if (kind) orders.get(row.id)[kind === 'handover' ? 'out' : 'back'] = {
            km, condition: conditionText, at: atTime, staff, plate: row.plate
        }
    }
    return [...orders.values()]
}

function check(ok, message, status = 409) {
    if (!ok) throw Object.assign(new Error(message), { businessStatus: status })
}

export async function recordInspection(code, staffId, body = {}, db = pool) {
    const {kind, km, at, condition, maintenance, checked} = body ?? {}
    const start = kind === 'handover'
    check(start || kind === 'return', 'Sai loại biên bản.', 400)
    check(checked === true && typeof condition === 'string' && condition.trim() &&
        condition.length <= 500 && typeof maintenance === 'boolean' && !(start && maintenance),
        'Kiểm tra lại tình trạng xe và xác nhận.', 400)
    check(Number.isInteger(km) && km >= 0 && km <= 4294967295, 'Số km không hợp lệ.', 400)
    check(typeof at === 'string' && /^[1-9]\d{3}-\d\d-\d\dT\d\d:\d\d$/.test(at) &&
        Number.isFinite(Date.parse(at + ':00Z')) &&
        new Date(at + ':00Z').toISOString().slice(0,16) === at &&
        Date.parse(at + ':00+07:00') <= Date.now(), 'Giờ ghi nhận không hợp lệ.', 400)
    const c = await db.getConnection()
    try {
        await c.beginTransaction()
        const one = async (sql, args) => (await c.execute(sql, args))[0][0]
        const ref = await one('SELECT vehicle_id FROM rentals WHERE rental_code=?',[code])
        check(ref, 'Không tìm thấy hợp đồng.', 404)
        // Khóa xe trước hợp đồng, cùng thứ tự với chức năng đặt xe.
        const bike = await one('SELECT * FROM vehicles WHERE id=? FOR UPDATE',[ref.vehicle_id])
        const r = await one(`SELECT id,status, pickup_time <= ? AND dropoff_time > ? inWindow
            FROM rentals WHERE rental_code=? AND vehicle_id=? FOR UPDATE`, [at,at,code,bike.id])
        check(r?.status === (start ? 'pending' : 'active'), 'Trạng thái đã đổi. Hãy tải lại.')
        check(km >= bike.km, 'Số km không được giảm.')
        if (start) {
            check(r.inWindow && bike.status === 'ready', 'Xe chưa sẵn sàng hoặc ngoài giờ thuê.')
            const busy = await one("SELECT id FROM rentals WHERE vehicle_id=? AND status='active' LIMIT 1 FOR UPDATE",[bike.id])
            check(!busy, 'Xe đang được thuê.')
        } else {
            const out = await one("SELECT km, inspection_time <= ? validTime FROM rental_inspections WHERE rental_id=? AND inspection_type='handover' FOR UPDATE",[at,r.id])
            check(out?.validTime && km >= out.km, 'Kiểm tra lại giờ và số km khi bàn giao.')
        }
        await c.execute(`INSERT INTO rental_inspections
            (rental_id,staff_id,inspection_type,inspection_time,km,vehicle_condition,needs_maintenance)
            VALUES (?,?,?,?,?,?,?)`,[r.id,staffId,kind,at,km,condition.trim(),Number(maintenance)])
        await c.execute('UPDATE rentals SET status=? WHERE id=?',[start?'active':'completed',r.id])
        await c.execute('UPDATE vehicles SET km=?,status=?,note=IF(?, ?, note) WHERE id=?',
            [km,maintenance?'service':'ready',Number(maintenance),condition.trim().slice(0,400),bike.id])
        await c.commit()
    } catch (err) {
        await c.rollback()
        throw err
    } finally { c.release() }
}
```

</details>

**Đọc hàm staffOrders.** Một lần JOIN tới bảng biên bản có thể trả hai dòng cho đơn đã hoàn thành. LEFT JOIN giữ cả đơn mới chưa có biên bản. Map dùng mã đơn làm khóa và chỉ thêm đơn một lần. Biên bản handover gắn vào `out`, biên bản return gắn vào `back`. Tên người thuê lấy từ users với bí danh u. Tên người lập biên bản lấy từ chính bảng users với bí danh s.

| Dòng SQL | Sau khi gom vào Map |
|---|---|
| Mã R-X, handover, 8500 km | Một đơn R-X có out.km = 8500 |
| Cùng mã R-X, return, 8519 km | Vẫn một đơn R-X, thêm back.km = 8519 |

`R-X` chỉ dùng để minh họa cách đọc. Trên máy hãy chọn mã do server sinh. Nếu cộng tiền ngay trên hai dòng JOIN, 260.000 đồng sẽ thành 520.000 đồng. Để bảo vệ, mở `staffOrders` và chỉ ra lệnh tạo phần tử Map duy nhất.

<a id="bai-25"></a>

## 25. Bàn giao xe cho khách

**Chuẩn bị cho buổi demo.** Khách đặt xe bắt đầu sau vài phút, chọn giờ trả muộn hơn. Ghi lại mã. Chờ tới giờ nhận rồi mới mở form để thời gian mặc định nằm trong lịch. Nhân viên đối chiếu xe, biển số, tình trạng và giấy tờ theo quy trình cửa hàng. Giao diện hiển thị thông tin giấy phép khách đã nhập. Hiện server không tự xác minh giấy phép hoặc bắt buộc đủ hạng khi bàn giao.

Trong `Contracts.jsx`, `start` đúng khi pending. Khi submit, FormData đọc giờ và tình trạng, còn số km lấy từ state. `checked` chỉ đúng khi đã đánh dấu hai ô. Server gắn `req.user.id` làm nhân viên lập biên bản.

```js
await saveInspection(order.id, {
    kind: 'handover',
    km: Number(km),
    at: data.get('at'),
    condition: data.get('condition').trim(),
    maintenance: false,
    checked: data.has('plate') && data.has('checked')
})
```

Đoạn trên tách riêng nhánh bàn giao để đọc. Hàm thật dùng chung cho cả hai loại. Theo `recordInspection` ở chương 24, thời điểm nhập phải hợp lệ và không ở tương lai. Backend kiểm tra **thời gian ghi nhận** nằm trong khoảng từ giờ nhận đến trước giờ trả. Xe phải ready, chưa có hợp đồng active khác, số km không được giảm. Quy tắc này cho phép nhập một thời điểm đã qua hợp lệ, không chứng minh thời điểm nhập form trùng thời điểm thực sự giao xe.

| Bảng | Thay đổi khi commit |
|---|---|
| rental_inspections | Thêm handover, staff_id, km đầu, thời điểm và tình trạng |
| rentals | pending thành active |
| vehicles | Cập nhật km và trạng thái khai thác |

**Thử cạnh tranh.** Mở cùng một đơn ở hai cửa sổ nhân viên trước khi giao. Cửa sổ đầu ghi thành công. Cửa sổ còn lại gửi biên bản cũ phải bị từ chối. Khi giải thích, nêu thứ tự khóa xe trước đơn, đọc lại trạng thái và ràng buộc duy nhất ở bảng biên bản.

<a id="bai-26"></a>

## 26. Nhận trả xe và đối chiếu hợp đồng

Mở lại hợp đồng active. Giờ trả không được trước biên bản giao. Số km cuối không được nhỏ hơn số đầu hoặc số km xe hiện có. Kiểm tra quãng đường bằng phép trừ. Nếu trước là 8500 và sau là 8519, giao diện phải cho 19 km. Quãng đường là dữ kiện bàn giao, không phải thừa số tính giá thuê.

```sql
SELECT r.rental_code, r.status, r.total_amount,
       i.inspection_type, i.inspection_time, i.km,
       i.needs_maintenance, u.full_name AS staff_name
FROM rong.rentals r
JOIN rong.rental_inspections i ON i.rental_id = r.id
JOIN rong.users u ON u.id = i.staff_id
WHERE r.rental_code = 'THAY_MA_DON'
ORDER BY i.inspection_time, i.id;
```

**Đọc kết quả.** Sau nhận trả có hai dòng cho cùng mã đơn, mỗi dòng cho một loại biên bản. Hợp đồng completed. Xe chuyển ready nếu tiếp tục khai thác hoặc service nếu cần bảo dưỡng. Ghi chú bảo dưỡng được lấy từ tình trạng xe. Nếu có đơn pending sau đó, cần xem cảnh báo trong Tổng quan để cửa hàng chủ động xử lý.

**Phạm vi tài chính.** Hoàn thành hợp đồng ghi nhận giá trị đã chốt khi đặt. Không có giao dịch ngân hàng, bảng thanh toán riêng hay cơ chế tự thu phụ phí quá giờ. Không kết luận tiền đã chuyển thành công chỉ từ trạng thái completed.

<a id="bai-27"></a>

## 27. Tổng quan và báo cáo doanh thu

**[client/src/pages/Staff/Overview.jsx](client/src/pages/Staff/Overview.jsx)**

<details>
<summary>Mở mã nguồn · Overview.jsx</summary>

```jsx
import { useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import { Motorbike, Wrench, FileText, Plus, ChartColumn, ChevronRight, Clock3 } from 'lucide-react'
import { day } from './data'
import { Stats, Table, Title } from './Parts'

export default function Overview() {
    const { bikes, orders } = useOutletContext()
    const [today] = useState(() => day())
    const [date, setDate] = useState(today)
    const [field, select] = useState('pickup')
    const maintenance = bikes.filter(b => b.maintenance)
    const upcoming = orders.filter(o => o.status === 'pending').sort((a,b) => a.pickup.localeCompare(b.pickup))
    const active = orders.filter(o => o.status === 'active')
    const schedule = key => [...upcoming, ...active]
        .filter(o => o[key].slice(0,10) === date && (key === 'dropoff' || o.status === 'pending'))
        .sort((a,b) => a[key].localeCompare(b[key]))
    const attention = upcoming.filter(o => maintenance.some(b => b.code === o.code))
    const tabs = [['pickup','Nhận xe'], ['dropoff','Trả xe']]

    return <>
        <Title title="Tổng quan cửa hàng" subtitle={'Ngày ' + date.split('-').reverse().join('/')}>
            <input type="date" aria-label="Xem lịch ngày" value={date} onChange={e => setDate(e.target.value || today)}/>
        </Title>
        <Stats items={[
            [Motorbike, 'Tổng số xe', bikes.length, 'all'],
            [Motorbike, 'Đang khai thác', bikes.length - maintenance.length, 'ready'],
            [Wrench, 'Bảo dưỡng', maintenance.length, 'service'],
            [FileText, 'Hợp đồng đang thuê', active.length, 'active']
        ]}/>
        <div className="st-columns">
            <section className="st-card">
                <h2>Lịch nhận và trả {date === today ? 'hôm nay' : 'theo ngày'}</h2>
                <div className="st-tabs">{tabs.map(([key, label]) =>
                    <button key={key} aria-pressed={field === key} onClick={() => select(key)}>{label} ({schedule(key).length})</button>)}
                </div>
                <Table headings={['Giờ','Khách hàng','Xe','Mã thuê','Thao tác']} empty="Không có lịch vào ngày này.">
                    {schedule(field).map(o => <tr key={o.id}>
                        <td>{o[field].slice(11,16)}</td><td>{o.renterName}</td><td>{o.vehicleName}</td>
                        <td>{o.id}</td><td><Link className="st-btn st-primary" to={'hop-dong/' + o.id}>
                            {field === 'pickup' ? 'Bàn giao' : o.status === 'active' ? 'Nhận trả' : 'Xem'}
                        </Link></td>
                    </tr>)}
                </Table>
            </section>
            <section className="st-card">
                <h2>Cần chú ý</h2>
                <Link className="st-line" to="doi-xe?status=service">
                    <span className="st-icon st-service"><Wrench size={22}/></span>
                    <div><b>{maintenance.length} xe đang bảo dưỡng</b>
                        <small>{maintenance.map(b => b.code).join(', ') || 'Đội xe sẵn sàng'}</small></div>
                    <ChevronRight size={17}/>
                </Link>
                <Link className="st-line" to="hop-dong?status=pending">
                    <span className="st-icon st-ready"><Clock3 size={22}/></span>
                    <div><b>{upcoming.length} lượt chờ nhận xe</b>
                        {upcoming.slice(0,2).map(o => <small key={o.id}>{o.pickup.slice(5,10).split('-').reverse().join('/')} · {o.pickup.slice(11,16)} · {o.renterName}</small>)}</div>
                    <ChevronRight size={17}/>
                </Link>
                {attention.length > 0 && <p role="alert">Đơn chờ nhận có xe đang bảo dưỡng · {attention.map(o => o.id).join(', ')}</p>}
            </section>
            <section className="st-card">
                <h2>Xe đang bảo dưỡng</h2>
                <Table headings={['Mã xe','Loại xe','Tình trạng']} empty="Chưa có xe đang bảo dưỡng.">
                    {maintenance.map(b => <tr key={b.code}>
                        <td><Link className="st-text" to={'doi-xe/' + b.code}>{b.code}</Link></td>
                        <td>{b.name}</td><td><span className="st-badge st-service">Bảo dưỡng</span></td>
                    </tr>)}
                </Table>
            </section>
            <section className="st-card st-links">
                <h2>Truy cập nhanh</h2>
                <Link to="doi-xe/them"><Plus size={19}/>Thêm xe</Link>
                <Link to="hop-dong"><FileText size={19}/>Xem hợp đồng</Link>
                <Link to="bao-cao"><ChartColumn size={19}/>Mở báo cáo</Link>
            </section>
        </div>
    </>
}
```

</details>

**[client/src/pages/Staff/Reports.jsx](client/src/pages/Staff/Reports.jsx)**

<details>
<summary>Mở mã nguồn · Reports.jsx</summary>

```jsx
import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { CalendarCheck, Coins, CalendarDays } from 'lucide-react'
import { Title, Stats, Table } from './Parts'
import { day, money, labels, summarize } from './data'

export default function Reports() {
    const { orders } = useOutletContext()
    const [today] = useState(() => day())
    const [from, setFrom] = useState(today.slice(0,7) + '-01')
    const [to, setTo] = useState(today)
    const { rows, done, created } = summarize(orders, from, to)

    function month(value) {
        if (!value) return
        setFrom(value + '-01')
        const [y,m] = value.split('-').map(Number)
        setTo(day(new Date(y,m,0)))
    }

    return <>
        <Title title="Báo cáo cho thuê" subtitle="Theo dõi doanh thu và số ngày thuê của từng xe"/>
        <div className="st-filters">
            <label>Từ ngày<input type="date" value={from} onChange={e => setFrom(e.target.value)}/></label>
            <label>Đến ngày<input type="date" value={to} onChange={e => setTo(e.target.value)}/></label>
            <label>Chọn nhanh theo tháng<input key={from + to} type="month" onChange={e => month(e.target.value)}/></label>
            <button onClick={() => {setFrom(''); setTo('')}}>Toàn bộ</button>
        </div>
        {to && from > to ? <p role="alert">Khoảng ngày chưa hợp lệ.</p> : <>
            <Stats items={[[CalendarCheck,'Lượt thuê hoàn thành',done.count,'ready'],[Coins,'Doanh thu hoàn thành',money(done.total),'ready'],[CalendarDays,'Ngày thuê hoàn thành',done.days,'ready']]}/>
            <p className="st-caption">Tính theo thời điểm trả xe thực tế và giá trị hợp đồng đã chốt lúc đặt.</p>
            <section className="st-card st-wide">
                <h2>Theo từng xe</h2>
                <Table headings={['Xe','Biển số','Lượt hoàn thành','Ngày thuê','Đơn giá','Doanh thu']} empty="Chưa có lượt trả xe trong kỳ này.">
                    {rows.map(r => <tr key={r.code}><td>{r.name} · {r.code}</td><td>{r.plate}</td><td>{r.count}</td>
                        <td>{r.days}</td><td>{r.price}</td><td><b>{money(r.total)}</b></td></tr>)}
                </Table>
            </section>
            <section className="st-card">
                <h2>Lượt được tạo trong kỳ</h2>
                <div className="st-summary">
                    <div>Tổng số<b>{created.length}</b></div>
                    {Object.entries(labels).map(([k,label]) => <div key={k}>{label}<b>{created.filter(o => o.status === k).length}</b></div>)}
                </div>
                {orders.some(o => !o.createdAt) && <small>Đơn cũ thiếu ngày tạo được bỏ qua trong mục này.</small>}
            </section>
        </>}
    </>
}
```

</details>

`Overview` lấy danh sách chờ nhận, xe đang được thuê, xe cần bảo dưỡng, lịch nhận và trả theo ngày. Nếu xe có đơn sắp tới nhưng cần bảo dưỡng, nhà quản lý có thể xem cảnh báo. `Reports` gọi `summarize` trong `client/src/pages/Staff/data.js` ở chương 21. Mở hai file cạnh nhau.

1. `within` xét ngày có nằm giữa hai đầu mút. Bỏ trống một đầu thì không giới hạn ở phía đó.
2. `done` giữ completed theo `back.at`. `created` dùng `createdAt` để thống kê đơn tạo trong kỳ. Một đơn đặt tháng trước và trả tháng này chỉ thuộc doanh thu tháng này.
3. `reduce` đi qua từng hợp đồng, cộng số lượt, số ngày đã đặt và tổng tiền đã chốt. Set tạo danh sách mã xe riêng biệt. Cùng mã có nhiều giá thì cột giá ghi nhiều mức.
4. `month` tạo ngày đầu tháng và ngày cuối bằng ngày số 0 của tháng kế. Thử tháng 2 và tháng 12 để thấy cách Date xử lý ranh giới.

**Đối chiếu độc lập bằng SQL.** Chọn cùng tháng trên giao diện và trong truy vấn. Đổi hai ngày cho kỳ của nhóm. Dùng đầu tháng kế làm mốc loại trừ để tính cả những lượt trả vào cuối ngày cuối.

```sql
SET @tu = '2026-12-01';
SET @den = '2027-01-01';
SELECT v.code, COUNT(*) AS so_luot, SUM(r.rental_days) AS so_ngay,
       SUM(r.total_amount) AS doanh_thu
FROM rong.rentals r
JOIN rong.vehicles v ON v.id = r.vehicle_id
JOIN rong.rental_inspections i
  ON i.rental_id = r.id AND i.inspection_type = 'return'
WHERE r.status = 'completed'
  AND i.inspection_time >= @tu AND i.inspection_time < @den
GROUP BY v.code ORDER BY v.code;
```

Chỉ JOIN biên bản trả để mỗi hợp đồng đóng góp một lần. Hai đơn cùng giá vẫn là hai giao dịch riêng, do đó `SUM(DISTINCT total_amount)` sẽ tính thiếu. Báo cáo hiện tính phía React từ danh sách nhân viên, chưa có endpoint tổng hợp riêng. Biển và tên xe trong truy vấn hợp đồng đọc từ hồ sơ xe hiện tại, nên thông tin đó có thể đổi khi sửa xe sau này.

<a id="bai-28"></a>

## 28. Kiểm thử từ đầu đến cuối

Dùng database thực hành riêng. Chuẩn bị hai khách A, B và một nhân viên S. Dùng ba hồ sơ trình duyệt độc lập hoặc lần lượt đăng xuất và đăng nhập. Hai cửa sổ ẩn danh của cùng trình duyệt có thể chia sẻ cookie. Đừng chụp mật khẩu hoặc cookie trong minh chứng.

| Ca | Thao tác | Kết quả cần quan sát |
|---|---|---|
| 01 | Mở `/ho-so` khi chưa đăng nhập | Chuyển tới đăng nhập, GET me trả 401 |
| 02 | Thử điện thoại sai, mật khẩu ngắn, bỏ tích điều khoản | Chặn dữ liệu không hợp lệ |
| 03 | Đăng ký hợp lệ, đăng ký lặp lại | Lần đầu 201, lần sau 409 |
| 04 | Đăng nhập và F5, đăng xuất rồi mở lại hồ sơ | Khôi phục đúng người, sau đăng xuất không còn phiên |
| 05 | Khách mở API nhân viên, nhân viên mở API danh sách của khách | Cả hai yêu cầu sai vai trò trả 403 |
| 06 | Sửa tên, giữ số cũ, lưu giấy phép rồi đăng nhập lại | Tên, hạng, ngày và bốn số cuối khớp |
| 07 | Đổi mật khẩu, thử mật khẩu cũ và mới bằng phiên mới | Từ chối mật khẩu cũ, nhận mật khẩu mới |
| 08 | Thử cùng thời điểm nhận trả và thử thuê hơn 24 giờ một phút | Từ chối lịch sai, tính hai ngày cho lịch hợp lệ |
| 09 | A và B cùng đặt một xe một khoảng giờ | Một lần tạo thành công, lần còn lại bị chặn |
| 10 | B truy cập và hủy đơn của A | Không đọc được chi tiết, không thay đổi trạng thái |
| 11 | A hủy đúng giờ, thử lặp, tìm lại xe | Hủy một lần, xe trống nếu không còn lịch khác |
| 12 | Thêm loại, tạo xe, thử trùng mã hoặc biển | Dữ liệu lưu bền, có thông báo khi trùng |
| 13 | Đổi ảnh bìa, tải lại và xem cả phía khách | Đối chiếu sort_order và ghi nhận giới hạn gallery |
| 14 | Chuyển bảo dưỡng xe có đơn chờ | Thao tác trực tiếp bị từ chối |
| 15 | Giao trước giờ rồi giao hợp lệ, gửi lại | Chỉ một handover được ghi |
| 16 | Trả với km thấp hơn đầu kỳ, sau đó sửa đúng | Chặn lần đầu, completed và đủ hai biên bản sau lần hợp lệ |
| 17 | So sánh khoảng ngày trả với khoảng ngày tạo | Doanh thu khớp SQL chương 27 |
| 18 | Mở ở 390 và 1366 px | Kiểm tra link, nút bấm, trạng thái trống, bảng và chiều rộng |
| 19 | F5 sau đặt và kiểm tra danh sách | Chỉ có một bản ghi ứng với mã vừa nhận |
| 20 | Đổi giá loại xe rồi xem đơn đã chốt | Giá cũ vẫn được giữ trên hợp đồng |

Đây là **kịch bản để chạy lại**. Khi ghi kết quả, thêm ngày, commit, trình duyệt, mã đơn, kỳ vọng và kết quả quan sát. Không đánh dấu đạt nếu chỉ đọc code. Để xem một yêu cầu, mở F12 → Network → Fetch/XHR, xóa danh sách cũ, bấm nút một lần, đọc Method, URL, Payload, Status và Response. Dùng một mã thuê duy nhất khi đối chiếu màn hình với SQL.

<a id="bai-29"></a>

## 29. Hoàn thiện và kiểm tra bản bàn giao

Chạy trong `client`. Lệnh build tạo gói tĩnh trong dist. Lint phân tích source. Cả hai không tự thử quy trình thuê.

```powershell
npm run lint
npm run build
```

**Rà theo cây phụ thuộc.** Từ `main.jsx` tới `App.jsx`, từ trang tới component con, từ `services` tới router rồi tới truy vấn. Xóa một import chỉ sau khi đã thay hết chỗ gọi. Nếu thay đổi cách tải xe, kiểm tra lại Home, SearchResults, VehicleDetail và Booking vì chúng cùng dùng thông tin xe. Dùng `git status --short` đối chiếu thay đổi.

**Giới hạn cần nói rõ khi trình bày.**

- Trang khách có thể cần tải lại sau khi nhân viên sửa đội xe ở tab khác. Danh mục khởi tạo một lần và dữ liệu từng truy vấn tìm kiếm có thời điểm tải khác nhau.
- Trang chi tiết vẫn có thể chỉ nhận ảnh đầu tiên. Điều kiện JOIN và bước chuyển dữ liệu ở chương 16 quyết định điều này.
- `VehicleDetail` dùng điều kiện liên quan tới `Boolean(vehicle)` trong dependency của effect. Khi rà cảnh báo hook, hãy xem biến nào thực sự cần cho việc gọi lại API. Không thêm nguyên object mới được tạo qua map vào dependency mà chưa kiểm tra số request.
- Khi không còn cần chạy thử, giữ file ảnh thật ứng với database bàn giao. File đã upload trên một máy không tự đi theo lần clone. Không đóng gói phiên, thông tin đăng nhập thật hoặc dữ liệu cá nhân.
- Vite proxy áp dụng cho môi trường phát triển. Khi phục vụ bản build trên máy chủ riêng cần chuyển tiếp `/api` tới Express và trả index.html cho đường dẫn phía React nếu mở trực tiếp.

<a id="bai-30"></a>

## 30. GitHub và cách làm việc của ba thành viên

Chạy `git rev-parse --show-toplevel` ở thư mục gốc. Kết quả cần bao cả client, server, database. Trước khi stage, kiểm tra `.gitignore`, `server/.env.example` và `README.md`. `.env.example` chỉ chứa khóa cấu hình và giá trị công khai. Không thay bằng file mật khẩu của người trong nhóm.

```powershell
git status -sb
git remote -v
git check-ignore -v server/.env client/node_modules server/node_modules client/dist
git ls-files server/.env
```

Lệnh cuối cần không in gì. Nếu Git đã theo dõi file chứa bí mật, thêm vào ignore không tự loại file khỏi lịch sử. Kiểm tra lại các file được theo dõi và thay bí mật đã lộ trước khi chia sẻ.

**Ví dụ công việc cho một thành viên.** Chạy trên bản đã clone, khi working tree sạch. Tạo nhánh trước khi chỉnh sửa. Chỉ stage các file của nhiệm vụ. Dòng push bên dưới là thao tác của người có quyền đưa nhánh lên GitHub.

```powershell
git switch main
git pull --ff-only origin main
git switch -c docs/quy-trinh-rong
# Sau khi cập nhật tài liệu
git add quatrinhthuchien.md
git diff --cached --stat
git diff --cached --check
git commit -m "Bổ sung hướng dẫn học và kiểm thử Rong"
git push -u origin docs/quy-trinh-rong
```

Mở pull request, nhờ thành viên thứ hai kiểm tra code và người thứ ba thử clone vào thư mục mới. Mỗi người tự tạo .env, cài dependency cả hai thư mục, chạy schema rồi seed và tạo tài khoản thử. Nếu sửa bảng, gửi kèm thay đổi SQL và hướng dẫn cho máy đã có bảng. `CREATE TABLE IF NOT EXISTS` không sửa cấu trúc bảng cũ.

**Gợi ý chia buổi học.** Người 1 trình bày đăng nhập và hồ sơ. Người 2 trình bày tìm, đặt và hủy. Người 3 trình bày xe, biên bản và doanh thu. Lượt cuối đổi vai để mỗi người giải thích được cả giao dịch đặt xe lẫn cách đọc báo cáo.

<a id="bai-A"></a>

## A. Tra cứu API theo thao tác

Đọc cột đường dẫn từ trái sang phải. Phần đầu do server.js gắn khi đăng ký router. Phần còn lại đến từ file được liên kết ở cột cuối. Thay :code bằng mã thật trước khi gọi. Cột quyền mô tả middleware trên route. Từng hàm vẫn có thể kiểm tra phiên, chủ đơn và trạng thái.

| Phương thức | Đường dẫn | Quyền | Mở nơi khai báo |
|---|---|---|---|
| POST | `/api/auth/register` | Không bắt buộc | [Tạo khách hàng](server/routes/authRoutes.js) |
| POST | `/api/auth/login` | Không bắt buộc | [Đăng nhập](server/routes/authRoutes.js) |
| GET | `/api/auth/me` | Không bắt buộc | [Đọc phiên](server/routes/authRoutes.js) |
| POST | `/api/auth/logout` | Không bắt buộc | [Đăng xuất](server/routes/authRoutes.js) |
| PATCH | `/api/auth/profile` | Khách hàng | [Sửa tên và điện thoại](server/routes/authRoutes.js) |
| PATCH | `/api/auth/license` | Khách hàng | [Sửa giấy phép](server/routes/authRoutes.js) |
| PATCH | `/api/auth/password` | Đã đăng nhập | [Đổi mật khẩu](server/routes/authRoutes.js) |
| GET | `/api/vehicles` | Công khai | [Danh sách xe, có thể truyền pickup và dropoff](server/routes/vehicleRoutes.js) |
| GET | `/api/vehicles/:code/calendar` | Công khai | [Lịch xe theo start](server/routes/vehicleRoutes.js) |
| POST | `/api/rentals` | Khách hàng | [Đặt xe](server/routes/rentalRoutes.js) |
| GET | `/api/rentals` | Khách hàng | [Đơn của tôi](server/routes/rentalRoutes.js) |
| GET | `/api/rentals/:rentalCode` | Khách hàng | [Chi tiết đơn của tôi](server/routes/rentalRoutes.js) |
| PATCH | `/api/rentals/:rentalCode/cancel` | Khách hàng | [Hủy đơn của tôi](server/routes/rentalRoutes.js) |
| GET | `/api/staff/fleet` | Nhân viên | [Đọc đội xe](server/routes/staffRoutes.js) |
| PATCH | `/api/staff/vehicles/:code/status` | Nhân viên | [Đổi trạng thái xe](server/routes/staffRoutes.js) |
| POST | `/api/staff/types` | Nhân viên | [Tạo mẫu xe](server/routes/staffRoutes.js) |
| PATCH | `/api/staff/types/:id` | Nhân viên | [Sửa mẫu xe](server/routes/staffRoutes.js) |
| POST | `/api/staff/vehicles` | Nhân viên | [Thêm chiếc xe](server/routes/staffRoutes.js) |
| PATCH | `/api/staff/vehicles/:code` | Nhân viên | [Sửa chiếc xe](server/routes/staffRoutes.js) |
| GET | `/api/staff/rentals` | Nhân viên | [Hợp đồng toàn cửa hàng](server/routes/staffRoutes.js) |
| POST | `/api/staff/rentals/:code/inspections` | Nhân viên | [Lập biên bản giao hoặc trả](server/routes/staffRoutes.js) |

**Bài đọc Network.** Chọn một xe, ghi lại mã và khoảng thuê. Lọc Fetch/XHR rồi xác nhận đặt một lần. So sánh mã xe ở Request Payload với mã đơn trong Response. Mở lịch sử và tìm mã đơn đó trong dữ liệu GET. Sau cùng, đối chiếu bản ghi MySQL theo chương 18. Khi chia sẻ ảnh màn hình, che cookie, mật khẩu và dữ liệu cá nhân.

<a id="bai-B"></a>

## B. 50 câu hỏi tự ôn và gợi ý trả lời

Thử trả lời thành tiếng trước, sau đó mở file tương ứng ở chương đã học để chỉ ra câu lệnh làm bằng chứng.

### Giao diện và React

**1. Vite làm gì khi phát triển?**

Vite phục vụ mã nguồn, chuyển JSX thành JavaScript chạy được và cập nhật giao diện khi lưu file. Bản triển khai được tạo bằng npm run build.

**2. Trang đầu tiên được gắn vào đâu?**

Tìm phần tử root trong index.html rồi theo createRoot ở main.jsx đến App.

**3. Tại sao tên VehicleCard viết hoa?**

JSX dùng chữ hoa đầu để nhận diện component do chúng ta định nghĩa. Thẻ viết thường như article là phần tử HTML.

**4. Khi nào tách component?**

Khi một khối có nhiệm vụ riêng hoặc lặp lại với dữ liệu khác nhau. VehicleCard dùng chung cấu trúc cho nhiều chiếc xe.

**5. Props và state khác nhau thế nào?**

Props do cha truyền xuống. State lưu giá trị thay đổi qua các lần render, chẳng hạn ảnh đang chọn.

**6. Vì sao không gán thẳng biến để đổi giao diện?**

React cần nhận cập nhật qua hàm set để lên lịch render và giữ giá trị ở lần render kế tiếp.

**7. Vì sao dùng mã xe làm key?**

Khi sắp xếp lại, mã vẫn đi cùng chiếc xe. Chỉ số mảng có thể trỏ đến chiếc khác.

**8. Muốn hiện mật khẩu có cần hai input?**

Một input đổi type giữa password và text là đủ. Nút con mắt dùng type button để tránh gửi form.

**9. Vì sao footer ở cuối trang dù ít kết quả?**

Khung ngoài cao tối thiểu bằng màn hình và dùng flex theo cột. Khoảng trống được phân bổ phía trên footer.

**10. Vì sao cần thuộc tính alt?**

Khi ảnh không tải được hoặc người dùng dùng trình đọc màn hình, tên xe vẫn cung cấp thông tin về ảnh.

### Danh mục và tìm kiếm

**11. Mã xe khác tên xe ở đâu?**

Hai chiếc Vision có thể cùng tên nhưng khác biển số, số km và lịch thuê.

**12. Tại sao tách vehicle_types?**

Giá và thông số chung của một mẫu được quản lý một nơi. Từng chiếc tham chiếu mẫu tương ứng.

**13. Quan hệ xe và ảnh là gì?**

Một chiếc có thể có nhiều ảnh. Một dòng ảnh tham chiếu một chiếc.

**14. Vì sao nhiều ảnh trong bảng mà trang khách chỉ có một ảnh?**

API danh sách hiện chọn ảnh đại diện. Muốn hiện đủ phải trả thêm tập ảnh và nối dữ liệu đó vào gallery.

**15. Vì sao giữ giờ thuê trong URL?**

Khi sang chi tiết hoặc tải lại, trang có thể đọc lại khoảng thuê từ query string.

**16. Giá ngày và tổng tiền khác nhau ra sao?**

Giá ngày là đơn giá. Tổng dự kiến bằng đơn giá nhân số ngày tính phí.

**17. Thuê 48 giờ 1 phút tính mấy ngày?**

Ba ngày vì phần vượt quá hai chu kỳ 24 giờ được làm tròn lên.

**18. Có nên sort trực tiếp mảng dùng chung?**

sort thay đổi mảng tại chỗ. Tạo bản sao trước giúp giữ thứ tự gốc cho nơi khác.

**19. Chọn Honda và Yamaha cùng xe số nghĩa là gì?**

Hãng được phép là Honda hoặc Yamaha, đồng thời kiểu xe phải là xe số.

**20. Danh sách rỗng có chắc cửa hàng hết xe?**

Cần xem bộ lọc, khoảng thuê và phản hồi API. Hãy phân biệt mảng rỗng hợp lệ với yêu cầu thất bại.

### Máy chủ và tài khoản

**21. Router khác controller ở đâu?**

Router ghép phương thức và URL với hàm xử lý. Controller đọc yêu cầu, gọi nghiệp vụ và tạo phản hồi.

**22. Service có lợi gì?**

Quy tắc tính tiền và kiểm tra lịch có thể đặt cạnh truy vấn, tách khỏi việc đọc req và trả res.

**23. Dấu hỏi trong truy vấn dùng làm gì?**

Driver nhận giá trị theo thứ tự tham số, giúp tách dữ liệu đầu vào khỏi câu lệnh SQL.

**24. Tại sao số điện thoại dùng chuỗi?**

Số 0 đầu là một phần của định danh và cần được giữ nguyên.

**25. Tại sao kiểm tra trùng rồi vẫn cần UNIQUE?**

Hai yêu cầu có thể cùng vượt qua bước kiểm tra. Ràng buộc tại bảng ngăn hai dòng cùng số được lưu.

**26. Đăng nhập kiểm tra mật khẩu thế nào?**

bcrypt so sánh mật khẩu nhập với giá trị băm đã lưu. Không cần khôi phục mật khẩu gốc.

**27. Làm sao nhận ra khách khi F5?**

Trình duyệt gửi cookie phiên. App hỏi API me để khôi phục tài khoản từ phiên phía máy chủ.

**28. Tại sao ẩn menu nhân viên chưa đủ?**

Người dùng vẫn có thể gửi yêu cầu trực tiếp. Middleware phía server kiểm tra vai trò trước khi xử lý.

**29. 401 khác 403 thế nào?**

401 yêu cầu xác thực hợp lệ. 403 cho biết người dùng đã được nhận diện nhưng thiếu quyền.

**30. Vì sao để trống số giấy phép mới khi sửa hạng?**

Ô nhập trống biểu thị giữ số cũ. Chuỗi che số trên giao diện chỉ phục vụ hiển thị.

### Đặt và hủy

**31. Vì sao không nhận tổng tiền do trình duyệt tính làm giá cuối?**

Máy chủ cần đọc đơn giá từ cơ sở dữ liệu và tính lại theo thời gian đã kiểm tra.

**32. Tại sao lưu đơn giá trên đơn?**

Khi cửa hàng sửa giá mẫu xe, hợp đồng cũ vẫn cần thể hiện mức giá lúc đặt.

**33. Điều kiện hai lịch giao nhau là gì?**

Giờ nhận cũ trước giờ trả mới và giờ trả cũ sau giờ nhận mới. Cả hai điều kiện phải đúng.

**34. Trả đúng 10 giờ và đơn sau nhận 10 giờ có giao nhau?**

Theo quy tắc khoảng nửa mở thì không. Nếu cần thời gian vệ sinh, phải bổ sung quy tắc riêng.

**35. Vừa tìm thấy xe trống thì có chắc đặt được?**

Một người khác có thể đặt trước lúc chúng ta xác nhận. Server phải kiểm tra lại trong giao dịch.

**36. Khóa dòng xe có ích gì khi chưa có đơn nào?**

Dòng xe đã tồn tại để hai yêu cầu cùng khóa. Yêu cầu sau phải chờ rồi kiểm tra lại lịch.

**37. Vì sao transaction dùng cùng connection?**

Trạng thái giao dịch thuộc về kết nối. Lấy một kết nối bất kỳ cho mỗi câu SQL có thể tách chúng sang phiên khác.

**38. Rollback dùng khi nào?**

Nếu một bước ghi thất bại trước commit, rollback hủy các thay đổi trong giao dịch đó. Cuối cùng cần trả kết nối về pool.

**39. Biết mã đơn có được xem đơn người khác?**

API của khách phải đối chiếu cả mã đơn và chủ sở hữu từ phiên.

**40. Vì sao hủy vẫn thấy đơn trong lịch sử?**

Hủy đổi trạng thái để giữ lịch sử. Đơn đã hủy không còn chiếm khoảng thuê.

### Nhân viên và báo cáo

**41. Vì sao có hai loại biên bản?**

Biên bản giao ghi mốc ban đầu. Biên bản trả ghi mốc đối chiếu khi kết thúc.

**42. Ai được ghi nhận là người bàn giao?**

Route lấy id nhân viên từ req.user sau bước xác thực để xác định người lập biên bản.

**43. Số km giao 8400, trả 8545 thì đi bao xa?**

Hiệu hai mốc là 145 km. Nếu số trả thấp hơn số giao, cần kiểm tra lại dữ liệu trước khi chốt.

**44. Xe trả xong có nhất thiết sẵn sàng cho thuê?**

Xe có thể cần bảo dưỡng. Trạng thái hợp đồng và khả năng khai thác của xe cần được xét riêng.

**45. Đơn tạo tháng 11, trả tháng 12 tính ở đâu?**

Tháng 11 tăng số đơn tạo. Tháng 12 ghi nhận doanh thu khi đơn hoàn tất theo ngày trả.

**46. Vì sao JOIN cả hai biên bản dễ làm sai doanh thu?**

Mỗi hợp đồng có thể xuất hiện hai dòng. Lọc biên bản trả trước khi cộng tiền.

**47. Hai hợp đồng cùng 300000 có nên dùng SUM DISTINCT?**

Không. Hai đơn đóng góp 600000, còn loại trùng theo số tiền chỉ giữ 300000.

**48. Muốn lần theo con số doanh thu thì mở đâu?**

Bắt đầu từ Reports.jsx, tìm summarize trong data.js rồi đối chiếu các đơn completed với biên bản trả trong kỳ.

**49. Làm sao chứng minh chức năng đã lưu thật?**

Thao tác qua giao diện, kiểm tra phản hồi, truy vấn đúng bản ghi và tải lại bằng một phiên được phép đọc dữ liệu.

**50. Nhóm nên diễn tập ca nào khi bảo vệ?**

Dùng hai khách cùng chọn một xe và một lịch. Giữ một đơn thành công, sau đó dùng nhân viên giao xe, nhận trả và đối chiếu doanh thu.
