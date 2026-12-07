'use strict';

const { ALTERNATES } = require('../languages');

module.exports = {
  path: '/vi/',
  lang: 'vi',
  alternates: ALTERNATES,
  title: 'Tải video Threads — Tải video và ảnh Threads miễn phí | Threads Download',
  ogTitle: 'Tải video Threads — Threads Download',
  description: 'Tải video, ảnh và carousel từ bất kỳ bài đăng Threads công khai nào miễn phí. Không cần đăng ký, không cần ứng dụng, không có watermark. Dùng được trên iPhone, Android và máy tính.',
  webApp: { name: 'Threads Download' },
  eyebrow: 'Miễn phí • Không cần đăng ký • Không watermark',
  h1: 'Tải video Threads',
  subhead: 'Dán link của bất kỳ bài đăng Threads công khai nào để lưu video, ảnh hoặc cả carousel. Không cần ứng dụng, không cần tài khoản.',
  body: `
<h2>Cách tải video Threads</h2>
<ol>
  <li>Mở bài đăng trong ứng dụng Threads, chạm vào dấu ba chấm (⋯) hoặc biểu tượng chia sẻ, rồi chọn <strong>Sao chép liên kết</strong>.</li>
  <li>Dán link vào ô phía trên và chạm <strong>Lấy media</strong>.</li>
  <li>Chạm <strong>Tải MP4</strong> cho video, <strong>Tải ảnh</strong> cho ảnh, hoặc <strong>Tải tất cả (ZIP)</strong> cho bài đăng có nhiều mục.</li>
</ol>

<h2>Có thể tải những gì?</h2>
<p>Video, ảnh đơn và carousel (nhiều ảnh và video trong một bài đăng). File được tải về với chất lượng gốc mà Threads lưu trữ, không nén lại và không có watermark. Bài đăng chỉ có chữ thì không có gì để tải.</p>

<h2>File được lưu ở đâu?</h2>
<ul>
  <li><strong>Android:</strong> Chrome lưu file vào thư mục Download, video sẽ xuất hiện trong Google Photos hoặc thư viện sau vài giây.</li>
  <li><strong>iPhone:</strong> Safari lưu file vào ứng dụng Tệp, thư mục Tải về. Mở video, chạm Chia sẻ và chọn <strong>Lưu video</strong> để đưa vào ứng dụng Ảnh.</li>
  <li><strong>Máy tính:</strong> trong thư mục tải xuống của trình duyệt.</li>
</ul>

<h2>Có an toàn không?</h2>
<p>Có. Chúng tôi không yêu cầu đăng nhập và không lưu file hay link của bạn. File được gửi thẳng từ máy chủ của Meta đến trình duyệt của bạn. Chúng tôi chỉ dùng Google Analytics để đếm lượt truy cập.</p>

<h2>Tôn trọng người sáng tạo</h2>
<p>Mỗi bài đăng thuộc về người đã đăng. Lưu lại để xem sau thì không sao, nhưng hãy xin phép trước khi đăng lại hoặc dùng cho mục đích thương mại.</p>
`,
  faq: [
    ['Làm sao để tải video Threads?', 'Sao chép link bài đăng từ menu ba chấm hoặc biểu tượng chia sẻ, dán vào trang này, chạm Lấy media rồi chạm Tải MP4.'],
    ['Threads Download có miễn phí không?', 'Có, hoàn toàn miễn phí. Không cần tài khoản, không cần ứng dụng và file tải về không có watermark.'],
    ['Có dùng được trên iPhone và Android không?', 'Có. Dùng được trên mọi trình duyệt hiện đại, gồm Safari trên iPhone và Chrome trên Android. Không cần cài đặt gì.'],
    ['Video tải về có tiếng không?', 'Có, nếu video gốc có tiếng. Bạn nhận đúng file MP4 mà Threads cung cấp, kèm âm thanh.'],
    ['Có thể tải tất cả ảnh trong carousel cùng lúc không?', 'Có. Chạm Tải tất cả (ZIP) để nhận toàn bộ ảnh và video trong một file. Bạn cũng có thể tải từng mục riêng.'],
    ['Tại sao video Threads của tôi không tải được?', 'Nguyên nhân thường gặp: bài đăng ở chế độ riêng tư hoặc đã bị xoá, bạn sao chép link trang cá nhân thay vì link bài đăng, hoặc bản xem trước mở quá lâu nên link hết hạn. Hãy chạm Lấy media lần nữa.'],
    ['Có tải được bài đăng riêng tư không?', 'Không. Chỉ tải được bài đăng công khai, vì bài riêng tư cần đăng nhập và chúng tôi không bao giờ yêu cầu đăng nhập.'],
    ['Có giới hạn số lần tải không?', 'Để chống lạm dụng, mỗi địa chỉ IP có thể lấy 15 bài đăng mỗi phút và tải 10 file mỗi 10 phút. Dùng bình thường sẽ không chạm tới giới hạn này.']
  ]
};
