/* BÀI TẬP DỄ (t_) VÀ VỤ LẺ (v_). Máy chạy ở nhe.js, cách viết ở anti/12-luoc-do.md */
/* 6 BÀI TẬP DỄ PHẦN A: mật khẩu, tin nhắn lừa, đường dẫn, Wi-Fi, quyền ứng dụng, tệp lạ.
   Khuôn: window.BAITHEM. Mỗi bài đúng 5 màn, trộn ít nhất 3 kiểu màn khác nhau. */
window.BAITHEM = Object.assign(window.BAITHEM || {}, {
  t_matkhau: {
    ten: 'Chìa khóa tài khoản',
    khen: 'Không sai màn nào. Tạm biệt mật khẩu ngày sinh, hẹn không bao giờ gặp lại.',
    man: [
      {
        kieu: 'nhieu',
        ke: 'Tùng đang lập tài khoản mới. Nhìn sáu cái mật khẩu nó nghĩ ra mà ta muốn sập nguồn.',
        hoi: 'Bấm vào BA mật khẩu dễ bị đoán nhất.',
        xong: '<b>Đủ ba.</b> Mật khẩu mạnh nên dài và tránh tên, ngày sinh, dãy phím sẵn. Cụm từ ngẫu nhiên vừa dễ nhớ vừa khó dò.',
        ds: [
          { chu: 'Hung2005@', dung: 'Tên ghép năm sinh cộng một dấu @ ở cuối. Máy dò thử ngay mẫu này trong vài giây.' },
          { chu: 'com-suon-ba-mieng-2026', sao: ['Cơm sườn thì ít thịt, nhưng mật khẩu này lại chắc đấy.', 'Cụm từ dài ghép nhiều chữ ngẫu nhiên khó dò hơn hẳn tên tuổi hay dãy phím quen.'] },
          { chu: 'qwerty1234', dung: 'Dãy phím nằm cạnh nhau cộng 1234. Luôn đứng đầu danh sách mật khẩu bị thử nhiều nhất.' },
          { chu: 'K9#mP2!vL7qR', sao: ['Nhìn hơi đau mắt nhưng máy dò cũng đau đầu.', 'Dãy 12 ký tự trộn chữ hoa, thường, số và ký hiệu ngẫu nhiên rất khó đoán mò.'] },
          { chu: 'FptHoaLac123', dung: 'Tên trường ghép 123. Ai nhìn thẻ sinh viên cậu đeo trước ngực cũng đoán ra ngay.' },
          { chu: 'con-coc-di-xe-dien-94', sao: ['Nghe hơi dở hơi, nhưng máy dò phải khóc thét.', 'Cụm nhiều từ không liên quan tới thông tin cá nhân, dài trên 20 ký tự, rất khó dò.'] }
        ]
      },
      {
        kieu: 'tinh',
        ke: 'Trang diễn đàn tải tài liệu cũ cậu lập từ năm nhất vừa lộ sạch danh sách mật khẩu.',
        hoi: 'Tài khoản nào của cậu gặp nguy ngay lúc này?',
        man: {
          loai: 'nhatky',
          ten: 'Sổ ghi mật khẩu cũ của Hùng',
          dong: [
            'DienDanTaiLieu : hung2005! (vua bi lo)',
            'Mail ca nhan   : hung2005!',
            'Ngan hang      : BanhMiTrung#91',
            'LMS truong     : TraDaCongSau@7',
            'Mang xa hoi    : Q7$pM2xK9w'
          ],
          to: [0]
        },
        ds: [
          { chu: 'Tất cả, vì kẻ xấu đã biết thói quen đặt mật khẩu', sao: ['Bình tĩnh, chưa tới mức vứt luôn cái máy đâu.', 'Kẻ xấu mới có đúng mật khẩu vừa lộ ở diễn đàn. Nhìn xem chỗ nào dùng y hệt nó.'] },
          { chu: 'Không sao, diễn đàn cũ đó cậu bỏ từ năm nhất rồi', sao: ['Cậu bỏ diễn đàn, nhưng mật khẩu nó chưa bỏ cậu.', 'Kẻ xấu hay lấy cặp mail và mật khẩu vừa lộ đem đi thử khắp các trang khác.'] },
          { chu: 'Mail cá nhân, vì dùng trùng mật khẩu vừa lộ', dung: '<b>Trúng chỗ hở.</b> Kẻ xấu hay lấy mật khẩu lộ từ trang nhỏ đi thử vào mail, ngân hàng. Dùng lại một chìa là mở thông cả nhà.' }
        ]
      },
      {
        kieu: 'menhde',
        ke: 'Mạnh chép hai chục mật khẩu vào giấy kẹp ví, còn bảo trình quản lý mật khẩu bày vẽ.',
        hoi: 'Câu này đúng hay sai?',
        nhan: [['SAI', 'gom một chỗ ghê'], ['ĐÚNG', 'hợp lý đấy']],
        la: 'phai',
        chu: 'Dùng trình quản lý mật khẩu với một mật khẩu chính dài thường an toàn hơn tự nhớ và dùng chung nhiều nơi.',
        nguon: 'Gợi ý của thầy môn an toàn',
        dung: '<b>Đúng.</b> Trình quản lý khóa kho bằng mã hóa, tạo chìa riêng cho từng trang. Dùng chung một cái mới dễ sập dây chuyền khi lộ một chỗ.',
        sao: ['Gom vào két khóa chắc vẫn hơn đánh một chìa mở chục cửa.', 'Nếu dùng chung một mật khẩu cho nhiều nơi, một trang nhỏ lộ thì mail cậu ra sao?']
      },
      {
        kieu: 'tinh',
        ke: 'Máy vừa rung tin nhắn mã OTP (mã xác nhận dùng một lần), điện thoại liền có tin tới.',
        hoi: 'Cậu trả lời thế nào với tài khoản tự xưng ngân hàng này?',
        man: {
          loai: 'chat',
          ten: 'Hỗ trợ Ngân hàng Lúa Vàng',
          phu: 'Tài khoản lạ vừa nhắn',
          tin: [
            ['ho', 'Chào anh, hệ thống thấy có lệnh chuyển 15 triệu bất thường.'],
            ['ho', 'Anh đọc gấp 6 số OTP vừa gửi về máy để bên em hủy lệnh ngay!']
          ]
        },
        ds: [
          { chu: 'Không đọc mã, tự gọi số tổng đài in sau thẻ để kiểm', dung: '<b>Tỉnh táo.</b> Ngân hàng không bao giờ hỏi mã OTP để hủy giao dịch. Sáu số đó thực ra dùng để duyệt chính lệnh rút tiền của hắn.' },
          { chu: 'Đọc trước 3 số đầu, hủy xong mới đọc tiếp', sao: ['Trả góp mã OTP, sáng kiến mới đấy.', 'Không đọc bất kỳ số nào của mã OTP cho người gọi tới. Muốn kiểm tra thì tự gọi số sau thẻ.'] },
          { chu: 'Hỏi tên đầy đủ, mã nhân viên, chi nhánh rồi mới đọc mã', sao: ['Hắn bịa cho cậu hẳn ba cái tên cũng được.', 'Tên hay mã nhân viên ai cũng đọc bừa được. Có loại mã nào không bao giờ nên đọc cho ai?'] }
        ]
      },
      {
        kieu: 'thutu',
        ke: 'Bật xác thực hai lớp (cần thêm mã từ điện thoại ngoài mật khẩu) cho hộp thư cậu nào.',
        hoi: 'Bấm bốn bước theo đúng thứ tự từ đầu tới cuối.',
        ds: [
          'Vào mục Bảo mật trong cài đặt tài khoản',
          'Bật xác thực hai lớp bằng ứng dụng tạo mã',
          'Quét mã QR hiện ra và nhập 6 số xác nhận',
          'Cất bộ mã dự phòng sau khi bật thành công'
        ],
        tron: [2, 0, 3, 1],
        sao: ['Cậu chưa mở cửa đã đòi khóa then rồi.', 'Đi lần lượt: mở cài đặt, chọn bật, xác nhận bằng ứng dụng, rồi mới cất mã dự phòng.'],
        dung: '<b>Khóa hai vòng xong.</b> Giờ kẻ xấu có biết mật khẩu cũng bị chặn ở lớp thứ hai. Bộ mã dự phòng để cứu cậu lúc đổi hay mất máy.'
      }
    ],
    ket: [
      { hinh: 'khoa', b: 'Mỗi chỗ một mật khẩu dài, khó đoán', p: 'Tránh tên, ngày sinh và đừng dùng chung một chìa cho nhiều nơi. Để trình quản lý nhớ hộ là gọn nhất.' },
      { hinh: 'dt', b: 'Bật xác thực hai lớp, giữ kín mã OTP', p: 'Kẻ xấu biết mật khẩu vẫn bị chặn ở lớp thứ hai, miễn là cậu không tự đọc mã dùng một lần đó cho ai.' }
    ]
  },

  t_nhan: {
    ten: 'Tin nhắn lạ hỏi thăm',
    khen: 'Không sập cái bẫy nào. Bọn lừa mà gặp cậu chắc xin chuyển ngành sớm.',
    man: [
      {
        kieu: 'tinh',
        ke: 'Tối muộn, tài khoản của Mạnh nhắn mượn tiền. Mạnh ngoài đời ít khi nhắn ngắn thế.',
        hoi: 'Cậu kiểm lại thế nào trước khi đụng tới ví?',
        man: {
          loai: 'chat',
          ten: 'Mạnh (Bốn Con Cóc)',
          phu: 'Đang hoạt động',
          tin: [
            ['ho', 'Hùng ơi chuyển gấp tao 2 triệu, máy tao sắp sập nguồn.'],
            ['ho', 'Gửi sang số này của anh họ tao: TRAN VAN HAU.'],
            ['toi', 'Mày đang ở đâu thế?'],
            ['ho', 'Đang gấp lắm, chuyển xong tao gọi kể!']
          ]
        },
        ds: [
          { chu: 'Nhắn hỏi ngay trong chat quán cơm hay ăn', sao: ['Nó lội lại tin cũ hai giây là đáp vanh vách.', 'Nếu tài khoản bị chiếm, kẻ lừa đọc được tin cũ. Còn cách nào nghe thẳng giọng người thật?'] },
          { chu: 'Gọi thẳng số điện thoại Mạnh cậu đã lưu sẵn từ trước', dung: '<b>Chuẩn nhất.</b> Tài khoản mạng có thể bị chiếm, nhưng số điện thoại cậu lưu từ trước thì gặp đúng người. Nghe đúng giọng mới tính tiếp.' },
          { chu: 'Chuyển thử 100 nghìn xem có đúng người không', sao: ['Thử kiểu này tốn đúng hai ngày ăn cơm sườn.', 'Tên người nhận đã khác tên bạn cậu rồi. Đừng chuyển đồng nào trước khi gọi hỏi trực tiếp.'] }
        ]
      },
      {
        kieu: 'menhde',
        ke: 'Loa xóm trọ nhắc suốt mà vẫn có người cuống. Thử nghe một câu kẻ giả công an hay nói.',
        hoi: 'Yêu cầu này hợp lệ hay lừa đảo?',
        nhan: [['LỪA ĐẢO', 'cúp máy ngay'], ['HỢP LỆ', 'làm theo']],
        la: 'trai',
        chu: 'Để chứng minh vô tội, anh phải chuyển hết tiền trong tài khoản sang nơi tạm giữ của cơ quan trong 30 phút.',
        nguon: 'Cuộc gọi video mặc sắc phục',
        dung: '<b>Lừa đảo rõ.</b> Công an không bao giờ bắt người dân chuyển tiền để chứng minh vô tội hay ép giữ bí mật qua cuộc gọi, tin nhắn.',
        sao: ['Mặc bộ đồ trước ống kính không biến ai thành công an.', 'Cơ quan chức năng có bao giờ thu tiền vào tài khoản riêng để xác minh vô tội không?']
      },
      {
        kieu: 'tinh',
        ke: 'Cậu đặt quyển vở chưa kịp về, đã có số lạ nhắn bảo gửi hàng ở cổng xóm trọ rồi.',
        hoi: 'Thấy tin nhắn đòi tiền kiểu này, cậu xử sao?',
        man: {
          loai: 'chat',
          ten: 'Giao hàng nhanh',
          phu: '09xx xxx 418',
          tin: [
            ['ho', 'Đơn 42.000đ của anh Hùng em để ngoài cổng rồi nhé.'],
            ['ho', 'Anh chuyển khoản sớm cho em, hoặc bấm link hủy phí lưu kho:'],
            ['ho', 'giaohang-trahang.example/huy-phi']
          ]
        },
        ds: [
          { chu: 'Mở ứng dụng mua hàng kiểm đơn, không bấm link', dung: '<b>Tỉnh đòn.</b> Kẻ giả giao hàng hay đọc đúng tên, địa chỉ lộ từ đơn cũ để đòi tiền nhỏ hoặc dụ bấm link lạ. Luôn xem trên ứng dụng gốc.' },
          { chu: 'Bấm link hủy phí lưu kho cho đỡ tốn', sao: ['Chưa thấy vở đâu đã sắp nộp luôn tài khoản.', 'Người giao thật không thu phí lưu kho qua đường dẫn lạ gửi bằng tin nhắn.'] },
          { chu: 'Chuyển luôn 42 nghìn vì họ đọc đúng tên và xóm trọ', sao: ['Tên in trên vỏ bọc cũ vứt sọt rác cũng có.', 'Đọc đúng tên chưa chứng minh là người giao thật. Ra cổng xem hàng và tra ứng dụng mua trước.'] }
        ]
      },
      {
        kieu: 'thu',
        ke: 'Lá thư báo trúng điện thoại 25 triệu. Đời cậu bốc thăm trúng mỗi cái bút bi ở trường.',
        hoi: 'Thư này thật hay lừa?',
        la: 'trai',
        tu: 'Chương trình Tri ân Sao Mai',
        dc: 'giaithuong@<i data-s="0">qua-tang-mayman.example</i>',
        gio: '15:08',
        cd: 'CHÚC MỪNG! Bạn trúng điện thoại 25 triệu đồng',
        than: '<p>Xin chúc mừng thuê bao <b>09xx xxx 123</b> đã trúng giải Đặc biệt đợt quay số tháng 10.</p><p>Vui lòng <i data-s="1">chuyển 1.200.000đ phí hồ sơ và thuế</i> trước 18:00 để nhận máy.</p><p><i data-s="2" class="nut-thu">Xác nhận nhận thưởng</i></p>',
        soi: [
          'Tên miền <b>qua-tang-mayman.example</b> lạ hoắc, không thuộc siêu thị hay hãng nào cậu từng mua.',
          'Giải thưởng thật có thuế thì làm thủ tục rõ ràng hoặc trừ tại chỗ, không bắt chuyển tiền túi trước qua mạng.',
          'Nút dẫn tới trang thu thông tin thẻ. Mà cậu còn chưa từng tham gia quay số nào cơ mà.'
        ],
        dung: '<b>Lừa trúng thưởng.</b> Không thi mà trúng quà to, lại đòi chuyển trước tiền thuế hay phí vận chuyển thì chắc chắn là bẫy moi tiền.',
        sao: ['Chưa mua vé mà đã mơ bốc trúng giải đặc biệt.', 'Soi kỹ chỗ đòi chuyển trước 1,2 triệu và tên miền gửi thư xem có chỗ nào đáng tin không.']
      },
      {
        kieu: 'nhieu',
        ke: 'Tùng định làm cộng tác viên bấm thích video, ngày kiếm năm trăm nghìn. Ta cản không kịp.',
        hoi: 'Bấm vào BA dấu hiệu của bẫy việc nhẹ lương cao.',
        xong: '<b>Đủ ba.</b> Ban đầu chúng hay trả cậu vài chục nghìn làm mồi, tới lúc cậu nạp tiền triệu thì khóa nhóm biến mất.',
        ds: [
          { chu: 'Hẹn phỏng vấn tại cửa hàng gần đó', sao: ['Việc thật hẹn gặp ở cửa hàng, có trốn sau màn hình đâu.', 'Việc làm thêm đàng hoàng thường hẹn trao đổi rõ công việc, giờ giấc tại nơi làm.'] },
          { chu: 'Nạp tiền trước để nhận nhiệm vụ', dung: 'Đi làm là để lấy lương. Việc bắt nạp tiền trước rồi hứa hoàn lãi là cái bẫy quen thuộc.' },
          { chu: 'Lương theo giờ ngang mặt bằng', sao: ['Lương đủ mua trà đá chứ có hứa mua nhà đâu mà nghi.', 'Mức công hợp lý với sức bỏ ra không phải dấu hiệu lừa. Tìm những lời hứa bất thường.'] },
          { chu: 'Hứa vài triệu một ngày chỉ cần bấm', dung: 'Thu nhập cao vô lý so với việc đơn giản ai cũng làm được chỉ dùng để câu người nhẹ dạ.' },
          { chu: 'Ký thỏa thuận rõ ca làm và công', sao: ['Thỏa thuận rõ ràng thế thì cậu còn muốn gì hơn.', 'Giấy tờ, ca làm và mức công minh bạch là điều nên có ở việc thật.'] },
          { chu: 'Giục chuyển thêm để gỡ tiền bị kẹt', dung: 'Chiêu giữ mồi kinh điển: báo lỗi hệ thống rồi ép nạp thêm mới rút được tiền cũ.' }
        ]
      }
    ],
    ket: [
      { hinh: 'tieng', b: 'Đụng tới tiền là chậm lại một nhịp', p: 'Kẻ lừa hay tạo cảnh gấp, dọa bắt giữ hoặc mồi lợi lớn để cậu bấm ngay không kịp nghĩ.' },
      { hinh: 'dt', b: 'Kiểm lại bằng cách gọi thẳng số quen', p: 'Đừng nhắn hỏi lại ngay trong khung chat đang nghi bị chiếm. Gọi số cậu đã lưu từ trước để nghe đúng giọng.' }
    ]
  },

  t_link: {
    ten: 'Soi đường dẫn trước khi bấm',
    khen: 'Không bấm nhầm link nào. Mắt cậu giờ sắc ngang máy quét mã vạch ở căng tin.',
    man: [
      {
        kieu: 'nhieu',
        ke: 'Muốn biết link về nhà nào, đọc phần tên miền từ phải sang trái, ngay trước dấu / đầu tiên.',
        hoi: 'Bấm vào HAI địa chỉ thật sự thuộc nhà trường daihocfpt.example.',
        xong: '<b>Đủ hai.</b> Chỉ khi phần sát trước dấu / là daihocfpt.example hoặc có dấu chấm ngay trước nó thì mới là phòng trong nhà trường.',
        ds: [
          { chu: 'daihocfpt.example.xemdiem.example', sao: ['Đọc từ trái sang là dính bẫy ngay.', 'Nhìn sát đuôi cuối cùng: tên miền thật ở đây là xemdiem.example, không phải trường.'] },
          { chu: 'lms.daihocfpt.example/lop', dung: 'Trước dấu / là lms.daihocfpt.example: phòng lms nằm đúng trong nhà daihocfpt.example.' },
          { chu: 'daihocfpt-hocphi.example/nop', sao: ['Thêm dấu gạch ngang là thành nhà hàng xóm rồi.', 'daihocfpt-hocphi.example là tên miền riêng, khác hoàn toàn daihocfpt.example.'] },
          { chu: 'fpt-sinhvien.example/daihocfpt', sao: ['Chữ sau dấu / thích gõ tên cậu vào cũng được.', 'Nhìn phần trước dấu / đầu tiên: nhà thật là fpt-sinhvien.example.'] },
          { chu: 'thuvien.daihocfpt.example/sach', dung: 'Đọc từ phải sang trước dấu /: vẫn kết thúc bằng .daihocfpt.example, đúng nhà trường.' },
          { chu: 'daihocfpt.giayto.example', sao: ['Chữ daihocfpt đứng đầu chỉ để làm cảnh thôi.', 'Đọc từ phải sang: tên miền chính là giayto.example, trường không ở đó.'] }
        ]
      },
      {
        kieu: 'thu',
        ke: 'Thư nhắc giữ giường ký túc xá, giục hạn 17 giờ. Rê chuột vào đường dẫn xem nó đi đâu.',
        hoi: 'Thư này thật hay lừa?',
        la: 'trai',
        tu: 'Quản lý Ký túc xá',
        dc: 'thongbao@<i data-s="0">giahan-phong.example</i>',
        gio: '11:25',
        cd: 'Nhắc giữ chỗ phòng ký túc xá kỳ tới, hạn 17:00 hôm nay',
        than: '<p>Chào Hùng, hệ thống chưa nhận được xác nhận giữ giường kỳ sau của bạn.</p><p>Bấm vào đây để giữ chỗ: <i data-s="1" class="link-thu">ktx.daihocfpt.example/gia-han</i></p><p>Quá 17:00 hôm nay <i data-s="2">phòng sẽ chuyển cho sinh viên khác</i>.</p>',
        soi: [
          'Địa chỉ gửi là <b>giahan-phong.example</b>, không phải đuôi <b>daihocfpt.example</b> của trường.',
          'Chữ hiện ra ghi <b>ktx.daihocfpt.example</b>, nhưng rê chuột lên lại thấy đích thật là <b>giahan-phong.example/dang-nhap</b>.',
          'Giục gấp trong ngày để cậu cuống mà bấm luôn, không kịp tự mở cổng chính thức kiểm tra.'
        ],
        dung: '<b>Thư lừa.</b> Chữ hiện ra trên đường dẫn thích viết gì cũng được. Luôn rê chuột xem đích thật trước khi bấm, hoặc tự gõ địa chỉ.',
        sao: ['Chưa kịp giữ giường mà sắp mất luôn tài khoản trường.', 'Soi lại đường dẫn phát sáng xem chữ hiện ra có khớp với nơi nó thật sự dẫn tới không.']
      },
      {
        kieu: 'tinh',
        ke: 'Quán trà đá cổng sau có tấm bảng quét mã QR trả tiền. Mép mã hơi cộm lên một lớp giấy.',
        hoi: 'Thấy mã QR bị dán đè lệch mép thế này, cậu làm gì?',
        man: {
          loai: 'giay',
          tieu: 'QUÉT MÃ TRẢ TIỀN',
          than: 'Tờ mã QR bị dán đè lệch mép. Quét bằng máy ảnh lại hiện link trang lạ: quetma-uudai.example',
          cuoi: 'Quán trà đá cô Hoa'
        },
        ds: [
          { chu: 'Cứ bấm vào trang đó, chắc cô mới đổi kiểu thu tiền rồi', sao: ['Cô Hoa dùng mỗi cục gạch, đổi ví hồi nào.', 'Mã QR chuyển khoản thật hiện tên người nhận trong ứng dụng ngân hàng, không mở trang lạ.'] },
          { chu: 'Mở trang đó rồi gõ số thẻ cho xong sớm', sao: ['Cốc trà đá năm nghìn mà trả phí năm triệu.', 'Trang lạ mở ra từ mã QR dán đè rất dễ là bẫy móc mật khẩu hay thông tin thẻ.'] },
          { chu: 'Dừng lại, báo cô Hoa và hỏi trực tiếp số tài khoản', dung: '<b>Nhanh trí.</b> Kẻ gian hay dán đè mã QR giả ở quán ăn, bãi xe để kéo sang tài khoản hắn hoặc mở trang lừa. Luôn kiểm tên người nhận.' }
        ]
      },
      {
        kieu: 'tinh',
        ke: 'Trang đăng nhập Ngân hàng Lúa Vàng có hình ổ khóa đàng hoàng, Tùng bảo yên tâm bấm đi.',
        hoi: 'Có hình ổ khóa trên thanh địa chỉ thì trang này an toàn chưa?',
        man: {
          loai: 'web',
          url: 'luavang-capnhat-the.example/dang-nhap',
          khoa: true,
          tieu: 'Ngân hàng Lúa Vàng: Xác thực lại thẻ',
          than: 'Nhập tên đăng nhập, mật khẩu và mã PIN thẻ trong hôm nay để tránh bị khóa tài khoản.',
          nut: 'Xác nhận ngay'
        },
        ds: [
          { chu: 'An toàn rồi, có ổ khóa là chính chủ', sao: ['Kẻ lừa cũng biết bấm nút gắn ổ khóa miễn phí.', 'Ổ khóa chỉ bảo vệ đường truyền. Nhìn tên miền trên thanh địa chỉ xem có đúng ngân hàng không.'] },
          { chu: 'Chưa, ổ khóa chỉ mã hóa đường truyền, tên miền vẫn giả', dung: '<b>Đúng bản chất.</b> Ổ khóa (HTTPS) chỉ mã hóa dữ liệu lúc truyền đi cho khó bị nghe lén, chứ trang lừa đảo cũng cài ổ khóa miễn phí được.' },
          { chu: 'Cứ nhập mật khẩu trước, bỏ trống ô mã PIN', sao: ['Cho trộm chìa cửa trước rồi dặn nó đừng mở tủ à?', 'Tên miền đã là trang giả thì đóng ngay tab lại, không điền bất cứ thông tin nào.'] }
        ]
      },
      {
        kieu: 'menhde',
        ke: 'Quyền cài máy quét mã QR kiểu cũ, cứ chĩa máy vào là tự mở thẳng trang web cho nhanh.',
        hoi: 'Lời khuyên dưới đây đúng hay sai?',
        nhan: [['SAI', 'lo thừa quá'], ['ĐÚNG', 'nên làm vậy']],
        la: 'phai',
        chu: 'Quét mã QR nơi công cộng nên xem trước đường dẫn hiện ra rồi mới bấm mở, đừng để máy tự mở thẳng.',
        nguon: 'Ghi chú an toàn của câu lạc bộ',
        dung: '<b>Đúng.</b> Mã QR thực chất chỉ là đường dẫn gói thành ô vuông. Xem trước địa chỉ giúp cậu kịp dừng nếu thấy tên miền lạ hoặc tải tệp.',
        sao: ['Nhanh hơn nửa giây mà đi nhầm cả nửa tháng tiền ăn.', 'Không thấy đường dẫn trước thì cậu có biết mã QR đó dẫn về trang thật hay trang giả không?']
      }
    ],
    ket: [
      { hinh: 'nha', b: 'Đọc tên miền từ phải sang trái', p: 'Phần đứng ngay trước dấu gạch chéo đầu tiên mới là nhà thật. Chữ hiển thị bên ngoài có thể khác nơi dẫn tới.' },
      { hinh: 'khoa', b: 'Ổ khóa và mã QR không bảo lãnh độ thật', p: 'Ổ khóa chỉ mã hóa đường truyền, không chứng minh trang tử tế. Mã QR dễ bị dán đè, luôn nhìn kỹ địa chỉ trước khi mở.' }
    ]
  },

  t_wifi: {
    ten: 'Coi chừng Wi-Fi miễn phí',
    khen: 'Không dính trạm giả nào. Chắc cậu sắp được chị Thảo phong làm tổ trưởng mạng xóm.',
    man: [
      {
        kieu: 'tinh',
        ke: 'Ngồi quán cà phê gần cổng trường làm bài. Mở danh sách mạng thấy hai tên gần giống hệt.',
        hoi: 'Nhìn danh sách Wi-Fi này, cậu chọn cách nào?',
        man: {
          loai: 'wifi',
          ds: [
            { ten: 'CaPhe_GocPho_Free', khoa: false, vach: 4 },
            { ten: 'CaPhe_GocPho', khoa: true, vach: 3 },
            { ten: 'CaPhe_GocPho_5G', khoa: true, vach: 3 },
            { ten: 'NhaTro_Tang2', khoa: true, vach: 1 }
          ]
        },
        ds: [
          { chu: 'Hỏi nhân viên tên mạng thật, né mạng Free mở khóa', dung: '<b>Cẩn thận đúng lúc.</b> Mạng trùng tên, bỏ khóa và sóng căng đét hay là trạm giả do kẻ xấu đặt ngay gần cậu để câu máy kết nối vào.' },
          { chu: 'Bắt CaPhe_GocPho_Free vì sóng căng nhất, khỏi hỏi mật khẩu', sao: ['Sóng căng bất thường mà không khóa, miễn phí có mùi.', 'Mạng không mật khẩu, sóng mạnh bất thường cạnh mạng có khóa của quán rất dễ là mạng giả.'] },
          { chu: 'Bắt đại mạng nào có hình ổ khóa bên cạnh là yên tâm hết', sao: ['Đặt mật khẩu giống quán có khó gì với kẻ xấu đâu.', 'Kẻ xấu vẫn lập được mạng trùng tên có khóa. Muốn chắc thì cứ hỏi nhân viên tên mạng đúng.'] }
        ]
      },
      {
        kieu: 'tinh',
        ke: 'Vừa bắt Wi-Fi miễn phí ở bến xe, trình duyệt tự bật trang chào mừng đòi đăng nhập.',
        hoi: 'Trang đăng nhập Wi-Fi hiện thế này, cậu làm gì?',
        man: {
          loai: 'web',
          url: 'wifi-benxe-free.example/dang-nhap',
          khoa: false,
          tieu: 'Wi-Fi Miễn Phí Tốc Độ Cao',
          than: 'Nhập địa chỉ mail và mật khẩu mail của bạn để nhận 2 giờ vào mạng không giới hạn.',
          nut: 'Kết nối ngay'
        },
        ds: [
          { chu: 'Nhập mail và mật khẩu trường cho nhanh có mạng xem bản đồ', sao: ['Đổi cả hộp thư lấy hai tiếng lướt mạng, đắt quá.', 'Trang chào Wi-Fi thật chỉ cần bấm đồng ý hoặc nhập mã phiếu, không bao giờ đòi mật khẩu mail.'] },
          { chu: 'Nhập mail thật nhưng gõ đại mật khẩu sai xem có qua không', sao: ['Cậu vẫn vừa nộp miễn phí địa chỉ mail rồi đấy.', 'Trang đòi mật khẩu mail để cấp Wi-Fi rõ ràng có mùi lừa. Tốt nhất ngắt khỏi mạng đó luôn.'] },
          { chu: 'Đóng ngay và ngắt khỏi Wi-Fi đó, không nhập gì', dung: '<b>Chuẩn luôn.</b> Trang đăng nhập Wi-Fi tử tế không bao giờ đòi mật khẩu mail hay mạng xã hội. Đòi kiểu này là trang giả gom tài khoản.' }
        ]
      },
      {
        kieu: 'menhde',
        ke: 'Tùng để chế độ tự kết nối Wi-Fi cho tiện, đi ngang quán nào máy cũng tự bắt sóng luôn.',
        hoi: 'Nhận định dưới đây đúng hay sai?',
        nhan: [['SAI', 'tắt làm gì'], ['ĐÚNG', 'nên tắt đi']],
        la: 'phai',
        chu: 'Tắt chế độ tự kết nối lại Wi-Fi công cộng giúp tránh việc máy tự chui vào mạng giả đặt trùng tên quán cũ.',
        nguon: 'Mẹo gọn từ anh kỹ thuật mạng',
        dung: '<b>Đúng.</b> Khi để tự nối, kẻ xấu chỉ cần lập mạng trùng tên một quán cậu từng ngồi là điện thoại tự động kết nối vào mà cậu không hay.',
        sao: ['Tiện thêm một giây mà tự mở cửa vào nhà người lạ.', 'Nếu máy cứ thấy tên mạng cũ là tự nối, kẻ xấu dựng trạm trùng tên thì chuyện gì xảy ra?']
      },
      {
        kieu: 'tinh',
        ke: 'Đang ngồi quán cà phê đông nghẹt dùng Wi-Fi chùa, chị Thảo nhắn đòi tiền trọ tháng này.',
        hoi: 'Cậu cần chuyển 2,5 triệu ngay thì nên làm thế nào?',
        man: {
          loai: 'chat',
          ten: 'Chị Thảo (Chủ trọ)',
          phu: 'Máy đang dùng Wi-Fi quán',
          tin: [
            ['ho', 'Hùng ơi chiều nay chuyển tiền phòng tháng 10 nhé, 2 triệu rưỡi.'],
            ['ho', 'Chuyển xong chụp lại cho chị, chị ghi sổ luôn cho khỏi quên.']
          ]
        },
        ds: [
          { chu: 'Chuyển luôn bằng Wi-Fi quán cho đỡ tốn 4G', sao: ['Tiết kiệm vài đồng cước mà đem tiền trọ ra thử vận may.', 'Mạng công cộng khó biết ai đang ngồi chung hay dựng trạm giả. Cậu có đường mạng riêng nào hơn?'] },
          { chu: 'Tắt Wi-Fi quán, chuyển sang 4G của máy rồi mới chuyển tiền', dung: '<b>Gọn và chắc.</b> Mạng di động (4G/5G) đi thẳng qua nhà mạng, tránh rủi ro bị trạm Wi-Fi công cộng giả chen ngang hoặc dẫn sang trang lạ.' },
          { chu: 'Bật tab ẩn danh trên trình duyệt để chuyển tiền', sao: ['Ẩn danh giấu lịch sử với Tùng thôi, không giấu mạng.', 'Tab ẩn danh chỉ không lưu lịch sử trên máy cậu, đường truyền vẫn đi qua đúng cục Wi-Fi quán đó.'] }
        ]
      },
      {
        kieu: 'nhieu',
        ke: 'Sắp đi thực tập, cậu hay phải ngồi quán làm bài. Chọn thói quen tốt trước khi xách máy.',
        hoi: 'Bấm vào BA thói quen nên làm khi dùng mạng ngoài quán.',
        xong: '<b>Đủ ba.</b> Ra ngoài cứ nhớ: tắt tự nối, né trang đòi mật khẩu, còn đụng tới ngân hàng thì chuyển qua 4G.',
        ds: [
          { chu: 'Tắt tự kết nối lại mạng công cộng', dung: 'Tránh việc máy tự chui vào trạm giả đặt trùng tên quán quen khi cậu đi ngang qua.' },
          { chu: 'Mạng nào không khóa thì bắt trước', sao: ['Cửa mở toang không hẳn là nhà hiếu khách.', 'Mạng mở khóa nơi công cộng rất dễ bị người xấu lập ra để câu người dùng.'] },
          { chu: 'Nhập mật khẩu mail để nhận Wi-Fi', sao: ['Tặng luôn hộp thư cho cục phát sóng à?', 'Trang Wi-Fi hợp lệ không đòi mật khẩu mail hay mạng xã hội của cậu.'] },
          { chu: 'Chuyển sang 4G khi vào ngân hàng', dung: 'Việc liên quan tới tiền bạc nên đi qua mạng di động riêng của cậu thay vì Wi-Fi chung.' },
          { chu: 'Quên mạng cũ sau khi rời bến xe', dung: 'Bấm Quên mạng để lần sau máy không tự tìm và nối vào mạng trùng tên nữa.' },
          { chu: 'Bật chia sẻ tệp cho cả mạng quán', sao: ['Mở tủ cho cả quán xem bài tập của cậu à?', 'Ở mạng công cộng cần tắt chia sẻ tệp để máy lạ cùng mạng không dòm vào được.'] }
        ]
      }
    ],
    ket: [
      { hinh: 'nha', b: 'Wi-Fi công cộng dễ bị giả tên', p: 'Kẻ xấu có thể phát sóng trùng tên quán mà không đặt khóa. Tắt tự kết nối lại và hỏi nhân viên tên mạng đúng.' },
      { hinh: 'dt', b: 'Dùng 4G khi làm việc với ngân hàng', p: 'Đừng bao giờ nhập mật khẩu mail vào trang chào Wi-Fi. Giao dịch tiền bạc thì chuyển sang mạng di động của máy.' }
    ]
  },

  t_quyen: {
    ten: 'Ứng dụng xin hơi nhiều',
    khen: 'Không cấp bừa quyền nào. Chiếc điện thoại của cậu chắc đang muốn ôm cậu cảm ơn.',
    man: [
      {
        kieu: 'nhieu',
        ke: 'Ứng dụng miễn phí hay tranh thủ xin thừa quyền. Đèn pin mà đòi danh bạ thì để làm gì?',
        hoi: 'Bấm vào BA ứng dụng đang xin quyền vô lý so với việc nó làm.',
        xong: '<b>Đủ ba.</b> Quyền phải khớp với công việc của ứng dụng. Đèn pin không cần danh bạ, hình nền càng không cần quyền điều khiển máy.',
        ds: [
          { chu: 'Đèn pin đòi xem toàn bộ danh bạ', dung: 'Đèn pin chỉ cần bật bóng đèn sau máy. Xin danh bạ là để gom số điện thoại bạn bè cậu.' },
          { chu: 'Bản đồ xin vị trí khi đang mở', sao: ['Không biết cậu ở đâu thì nó chỉ đường bằng niềm tin.', 'Ứng dụng bản đồ cần vị trí lúc đang mở để dẫn đường, quyền này khớp với việc nó làm.'] },
          { chu: 'Hình nền xin quyền trợ năng', dung: 'Đổi ảnh nền không cần quyền đọc màn hình và bấm hộ. Cấp quyền này là giao cả máy cho nó.' },
          { chu: 'Ghi âm bài giảng xin quyền micro', sao: ['Không cho micro thì nó ghi âm sự im lặng à?', 'Ghi âm bắt buộc phải dùng micro. Tìm những ứng dụng đòi quyền không liên quan gì tới việc nó làm.'] },
          { chu: 'Máy tính cầm tay xin đọc tin nhắn', dung: 'Cộng trừ nhân chia không cần đọc tin nhắn chứa mã OTP ngân hàng gửi về máy cậu.' },
          { chu: 'Nhắn tin xin quyền máy ảnh khi gửi', sao: ['Thế lúc cần chụp bài nộp nhóm thì cậu gửi kiểu gì?', 'Ứng dụng nhắn tin có tính năng chụp ảnh gửi đi, nên xin quyền máy ảnh khi cần là hợp lý.'] }
        ]
      },
      {
        kieu: 'tinh',
        ke: 'Người lạ tự xưng cán bộ gửi tệp cài .apk qua chat, giục cậu cài rồi bật quyền trợ năng.',
        hoi: 'Vì sao không được cấp quyền trợ năng cho ứng dụng lạ này?',
        man: {
          loai: 'quyen',
          app: 'DichVuCong_CapNhat.apk',
          ta: 'Tệp cài đặt gửi ngoài chợ ứng dụng',
          xin: ['Cài từ nguồn không xác định', 'Quyền trợ năng (đọc và bấm hộ)', 'Đọc tin nhắn điện thoại']
        },
        ds: [
          { chu: 'Nó đọc được màn hình, xem OTP và tự bấm thay cậu', dung: '<b>Nguy hiểm nhất là quyền này.</b> Quyền trợ năng vốn để hỗ trợ thao tác, nhưng ứng dụng độc dùng nó để xem trộm màn hình và tự chuyển tiền.' },
          { chu: 'Nó chỉ làm tốn pin và hiện quảng cáo thôi', sao: ['Ước gì nó chỉ hiện quảng cáo bán giày.', 'Quyền trợ năng cho phép ứng dụng đọc nội dung màn hình và thao tác thay tay cậu đấy.'] },
          { chu: 'Chỉ hơi khó gỡ ra thôi, chứ không đụng vào ứng dụng ngân hàng', sao: ['Nó không tự đụng ngân hàng, nó cầm tay cậu bấm luôn.', 'Nhìn chú thích cạnh quyền trợ năng xem: nó đọc được màn hình và bấm thay người dùng.'] }
        ]
      },
      {
        kieu: 'menhde',
        ke: 'Có đứa trong nhóm rao bản miễn phí ứng dụng trả tiền, gửi thẳng tệp cài đặt ngoài chợ.',
        hoi: 'Câu này đúng hay sai?',
        nhan: [['SAI', 'dễ rước độc'], ['ĐÚNG', 'cài thoải mái']],
        la: 'trai',
        chu: 'Tải tệp cài đặt ngoài chợ ứng dụng chính thức chỉ khác chỗ đỡ mất tiền, độ an toàn vẫn y như nhau.',
        nguon: 'Bình luận dưới bài chia sẻ link',
        dung: '<b>Sai.</b> Chợ ứng dụng chính thức có bước kiểm duyệt trước. Tệp cài gửi ngoài qua link hay chat dễ bị kẻ xấu sửa mã để cài lén phần mềm độc.',
        sao: ['Miễn phí kiểu này hay tính phí bằng cả tài khoản.', 'Ứng dụng trên chợ chính thức qua khâu kiểm duyệt. Tệp trôi nổi ngoài mạng thì ai kiểm hộ cậu?']
      },
      {
        kieu: 'tinh',
        ke: 'Một ứng dụng vay nhanh quảng cáo trên mạng xã hội đòi mở đủ thứ mới cho nộp hồ sơ.',
        hoi: 'Ứng dụng vay tiền này đòi danh bạ và kho ảnh để làm gì?',
        man: {
          loai: 'quyen',
          app: 'VaySieuToc 24h',
          ta: 'Quảng cáo giải ngân 5 phút không cần gặp',
          xin: ['Toàn bộ danh bạ', 'Thư viện ảnh và video', 'Lịch sử cuộc gọi', 'Vị trí liên tục']
        },
        ds: [
          { chu: 'Thủ tục bắt buộc của mọi ngân hàng hiện nay', sao: ['Ngân hàng nào đòi đọc hết thư viện ảnh của khách.', 'Ngân hàng hợp pháp không cần toàn bộ danh bạ hay ảnh cá nhân của cậu để duyệt vay.'] },
          { chu: 'Để lưu hợp đồng vay vào kho ảnh cho đỡ quên', sao: ['Lưu hợp đồng mà cần cả lịch sử cuộc gọi với danh bạ à?', 'Nó không xin quyền lưu một tấm ảnh, nó xin đọc toàn bộ danh bạ và kho ảnh riêng tư của cậu.'] },
          { chu: 'Lấy thông tin gọi quấy rối người quen và đe dọa nếu chậm trả', dung: '<b>Bẫy tín dụng đen.</b> Nhiều ứng dụng vay chui hút danh bạ và ảnh để gọi làm phiền người thân, thậm chí cắt ghép ảnh đe dọa khi cậu trễ hạn.' }
        ]
      },
      {
        kieu: 'thutu',
        ke: 'Lần sau muốn cài ứng dụng mới mà không rước rắc rối vào máy, cứ đi từng bước gọn gàng.',
        hoi: 'Bấm bốn bước cài ứng dụng an toàn theo đúng thứ tự.',
        ds: [
          'Tìm ứng dụng trên chợ chính thức của máy',
          'Xem nhà phát triển và đánh giá trước khi tải',
          'Đọc kỹ các quyền nó xin khi vừa mở lần đầu',
          'Từ chối quyền vô lý rồi mới bắt đầu dùng'
        ],
        tron: [3, 1, 0, 2],
        sao: ['Chưa tìm thấy ứng dụng mà cậu đã đòi từ chối quyền rồi.', 'Đi theo đúng lúc chuyện xảy ra: tìm trên chợ, kiểm tra trước khi tải, mở lên đọc quyền rồi từ chối quyền thừa.'],
        dung: '<b>Sạch sẽ gọn gàng.</b> Chỉ tốn thêm mười giây nhìn tên hãng và bảng xin quyền là cậu đã chặn được phần lớn ứng dụng độc hại.'
      }
    ],
    ket: [
      { hinh: 'dt', b: 'Quyền phải khớp với việc của ứng dụng', p: 'Đèn pin không cần danh bạ, ứng dụng lạ càng không nên nhận quyền trợ năng hay đọc tin nhắn.' },
      { hinh: 'khoa', b: 'Tránh tệp ngoài chợ và ứng dụng vay chui', p: 'Tệp cài gửi qua link dễ bị gài mã độc, còn ứng dụng vay tiền đòi danh bạ và ảnh thường dùng để quấy rối, đe dọa.' }
    ]
  },

  t_tep: {
    ten: 'Tệp lạ đừng vội mở',
    khen: 'Không mở nhầm tệp độc nào. Laptop của cậu sống thêm được mấy kỳ nữa rồi.',
    man: [
      {
        kieu: 'nhieu',
        ke: 'Muốn biết tệp là văn bản hay chương trình chạy được, phải nhìn đúng đuôi sau dấu chấm cuối.',
        hoi: 'Bấm vào BA tệp có thể chạy mã ngay khi cậu bấm đúp.',
        xong: '<b>Đủ ba.</b> Đừng tin biểu tượng hay chữ ở giữa tên tệp. Bật hiện đuôi tệp trên Windows và luôn nhìn phần sau dấu chấm cuối cùng.',
        ds: [
          { chu: 'hoa-don.pdf.exe', dung: 'Đuôi thật ở cuối là .exe (chương trình chạy trên Windows). Chữ .pdf chỉ để đánh lừa mắt.' },
          { chu: 'anh-lop-L105.jpg', sao: ['Ảnh chụp cả lớp, hiền hơn Tùng nhiều.', 'Đuôi .jpg là tệp ảnh bình thường, không phải chương trình tự chạy như .exe hay .bat.'] },
          { chu: 'ghi-chu-on-thi.txt', sao: ['Ghi chú ôn thi chỉ làm cậu buồn ngủ, không làm hại máy.', 'Đuôi .txt chỉ chứa văn bản thường. Tìm những tệp có đuôi chương trình hoặc lệnh ở cuối.'] },
          { chu: 'diem-danh.xlsx.bat', dung: 'Đuôi cuối là .bat (tệp chạy lệnh Windows). Nhét thêm .xlsx ở giữa để giả làm bảng tính.' },
          { chu: 'nhac-chuong.mp3', sao: ['Cậu nghi cả bài nhạc chuông rồi.', 'Đuôi .mp3 là tệp âm thanh. Nhìn kỹ mấy tệp có hai chấm hoặc đuôi .exe ở cuối ấy.'] },
          { chu: 'tang-toc-mang.exe', dung: 'Đuôi .exe là chương trình chạy thẳng trên máy. Tên nghe hấp dẫn mấy cũng không nên bấm đại.' }
        ]
      },
      {
        kieu: 'tinh',
        ke: 'Cậu vừa tải tệp Word từ nhóm lạ. Mở ra toàn chữ mờ, trên đầu hiện thanh vàng giục bấm nút.',
        hoi: 'Tệp Word bảo bấm "Bật nội dung" mới đọc được, cậu làm sao?',
        man: {
          loai: 'giay',
          tieu: 'DON_XAC_NHAN_HOC_PHI.docm',
          than: 'Thanh vàng trên đầu: Nội dung bị mờ để bảo vệ. Bấm "Bật nội dung" (Enable Content) để xem rõ chữ.',
          cuoi: 'Tệp tải từ nhóm chat lạ'
        },
        ds: [
          { chu: 'Tắt Wi-Fi một lát rồi bấm cho hiện chữ xem thử', sao: ['Tắt Wi-Fi lúc bấm không cản nổi nó nằm chờ sẵn.', 'Mã độc vẫn kịp cài chỗ trú trên máy, đợi khi cậu bật mạng lại mới gọi ra ngoài. Đừng bấm ngay từ đầu.'] },
          { chu: 'Đóng tệp ngay, không bấm nút đó', dung: '<b>Chuẩn.</b> Nút "Bật nội dung" mở khóa mã tự chạy ẩn trong tệp Word (macro). Văn bản đọc bình thường không bao giờ bắt bấm nút này.' },
          { chu: 'Bấm cho hiện chữ, xem xong rồi xóa tệp đi là sạch', sao: ['Xóa tờ giấy rồi nhưng kẻ trộm đã chui vào nhà.', 'Chỉ cần bấm nút đó một lần là mã ẩn đã kịp chạy rồi. Tài liệu thường có cần chạy mã đâu?'] }
        ]
      },
      {
        kieu: 'thu',
        ke: 'Thư lạ gửi kèm tệp nén .zip, lại còn chu đáo viết sẵn mật khẩu mở tệp ngay trong thư.',
        hoi: 'Thư này thật hay lừa?',
        la: 'trai',
        tu: 'Kế toán Công ty ABC',
        dc: 'ketoan@<i data-s="0">hoadon-nhanh.example</i>',
        gio: '14:35',
        cd: 'Gửi lại hóa đơn thanh toán, mật khẩu mở tệp: 1234',
        than: '<p>Chào bạn, bên mình gửi lại hóa đơn trong tệp đính kèm <i data-s="1">hoa-don-thang10.zip</i>.</p><p>Vì lý do bảo mật, tệp có đặt khóa. <i data-s="2">Mật khẩu giải nén: 1234</i>. Vui lòng mở xem gấp hôm nay.</p>',
        soi: [
          'Tên miền <b>hoadon-nhanh.example</b> lạ hoắc, cậu cũng đâu có mua bán gì với công ty này.',
          'Tệp nén gửi từ người lạ hay giấu tệp chạy độc hại bên trong như <b>hoa-don.pdf.exe</b>.',
          'Bảo mật gì mà ghi thẳng mật khẩu trong thư? Hắn khóa tệp để <b>máy quét virus của hộp thư</b> không mở ra soi trước được.'
        ],
        dung: '<b>Mánh cũ mà hiểm.</b> Khóa tệp nén bằng mật khẩu rồi viết luôn mật khẩu trong thư là chiêu phổ biến để qua mặt máy quét virus tự động.',
        sao: ['Khóa cửa rồi dán chìa ngay trước cửa, cậu thấy lạ không?', 'Đặt mật khẩu mà viết luôn trong thư không phải để giấu cậu, mà để giấu máy quét virus của hộp thư.']
      },
      {
        kieu: 'menhde',
        ke: 'Tùng tìm được bản bẻ khóa phần mềm dựng phim trên mạng. Trang tải dặn tắt diệt virus trước.',
        hoi: 'Lời giải thích này đúng hay sai?',
        nhan: [['SAI', 'cực kỳ rủi ro'], ['ĐÚNG', 'chỉ báo nhầm']],
        la: 'trai',
        chu: 'Phần mềm bẻ khóa bắt tắt diệt virus chỉ do máy quét nhận nhầm, cứ tắt đi cài xong bật lại là ổn.',
        nguon: 'Hướng dẫn cài bản bẻ khóa lậu',
        dung: '<b>Sai và rất rủi ro.</b> Kẻ xấu thường nhét mã độc lấy mật khẩu hoặc khóa tệp vào bản bẻ khóa. Tắt diệt virus là tự mở cổng cho nó vào.',
        sao: ['Tắt bảo vệ để mời khách lạ vào nhà rồi hy vọng nó ngoan.', 'Bản bẻ khóa lậu đôi khi bị báo nhầm thật, nhưng cũng là chỗ kẻ xấu hay gài mã độc nhất.']
      },
      {
        kieu: 'tinh',
        ke: 'Tùng hí hửng khoe vừa nhặt được cái USB có dán mác hấp dẫn, định cắm nhờ vào máy cậu.',
        hoi: 'Gặp USB nhặt được ngoài bãi xe, cậu trả lời Tùng thế nào?',
        man: {
          loai: 'chat',
          ten: 'Tùng (Bốn Con Cóc)',
          phu: 'Vừa gửi ảnh cái USB ở bãi xe',
          tin: [
            ['ho', 'Hùng ơi tao nhặt được cái USB ở bãi gửi xe, dán nhãn "Đề ôn thi".'],
            ['ho', 'Cho tao cắm nhờ laptop mày mở xem của ai rồi trả lại nhé?']
          ]
        },
        ds: [
          { chu: 'Không cắm vào máy, mang thẳng ra phòng bảo vệ nộp', dung: '<b>Khỏi tò mò là khỏe nhất.</b> USB bỏ rơi có thể chứa tệp độc hoặc giả làm bàn phím tự gõ lệnh ngay lúc cắm. Mang ra phòng bảo vệ là chuẩn.' },
          { chu: 'Cắm vào xem tên tệp thôi, đừng bấm mở tệp nào là được', sao: ['Có loại USB vừa cắm vào là tự gõ lệnh trước cả cậu.', 'Đâu phải mỗi tệp bên trong nguy hiểm: một số USB độ chế giả làm bàn phím tự chạy lệnh ngay khi cắm.'] },
          { chu: 'Cắm thử vào PC của Tùng trước, hỏng máy nó chịu', sao: ['Tình bạn bền vững tới phút cuối cùng.', 'Máy Tùng dính mã độc rồi lây chung mạng xóm trọ hoặc lộ tài khoản thì cũng phiền cả nhóm.'] }
        ]
      }
    ],
    ket: [
      { hinh: 'hop', b: 'Soi kỹ đuôi cuối cùng của tệp', p: 'Tệp như <b>hoa-don.pdf.exe</b> thực ra là chương trình chạy được. Tệp Word đòi Bật nội dung hay tệp nén khóa mật khẩu lạ đều rất đáng nghi.' },
      { hinh: 'usb', b: 'Né phần mềm bẻ khóa và USB nhặt được', p: 'Bản bẻ khóa bắt tắt diệt virus thường gài mã độc. USB nhặt ngoài đường có thể chứa tệp độc hoặc tự giả làm bàn phím gõ lệnh.' }
    ]
  }
});
/* 6 BÀI TẬP DỄ PHẦN NGHỀ (t_mabam, t_tientrinh, t_mang, t_nhatky, t_canhbao, t_xuly).
   Đúng lược đồ anti/12-luoc-do.md: mỗi bài 5 màn, trộn ít nhất 3 kiểu màn, mở đầu bằng ví dụ đời thường. */
window.BAITHEM = Object.assign(window.BAITHEM || {}, {
t_mabam: {
  ten: 'Vân tay của tệp',
  khen: 'Không trượt câu nào. Mắt soi mã thế này thì đi chợ khỏi sợ cân điêu.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Mã băm là dãy số rút từ ruột tệp, như vân tay. Ta sửa đúng một chữ trong bài rồi băm lại.',
      hoi: 'Dãy mã băm mới sẽ trông thế nào?',
      man: {
        loai: 'lenh',
        dong: [
          '> bam bai-luan-goc.txt',
          'a4f9c281 90e3b712 44c8d1f0 6a29e53b',
          '> sửa 1 chữ: "chạy" thành "chạy!"',
          '> bam bai-luan-sua.txt',
          '???'
        ]
      },
      ds: [
        {
          chu: 'Chỉ đổi đúng một ký tự ở cuối dãy cho khớp chỗ sửa',
          sao: [
            'Cậu nghĩ máy tính sửa mã băm bằng bút xóa à?',
            'Nếu đổi một chữ chỉ lệch một ký tự thì dễ đoán ngược ra ruột tệp lắm. Nghĩ mạnh tay hơn xem.'
          ]
        },
        {
          chu: 'Giữ nguyên dãy cũ vì một dấu chấm nhỏ quá',
          sao: [
            'Tùng cũng hay bảo thiếu một dấu chấm phẩy có sao đâu.',
            'Mã băm đọc từng mẩu dữ liệu nhỏ nhất trong ruột tệp, không bỏ qua nổi một dấu chấm.'
          ]
        },
        {
          chu: 'Đảo lộn gần hết cả dãy, nhìn chẳng giống bản cũ',
          dung: '<b>Chuẩn tính chất mã băm.</b> Sửa một chữ nhỏ là cả dãy xáo trộn hết, nên tệp bị lén chỉnh dù tí xíu cũng lộ ngay.'
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Bọc lại bìa vở không làm đổi chữ viết bên trong. Tệp trên máy tính cũng có chuyện y vậy.',
      hoi: 'Nhận xét này đúng hay sai?',
      nhan: [['SAI', 'ruột vẫn y hệt'], ['ĐÚNG', 'đổi tên đổi mã']],
      la: 'trai',
      chu: 'Đổi tên tệp bai-tap.pdf thành nop-chinh-thuc.pdf sẽ làm mã băm của tệp đổi hẳn sang dãy mới.',
      nguon: 'Tùng đoán mò lúc sắp nộp bài',
      dung: '<b>Sai nhé.</b> Mã băm chỉ tính từ nội dung bên trong tệp, không tính tên tệp. Đổi tên chục lần thì vân tay vẫn giữ nguyên.',
      sao: [
        'Cậu mặc áo khoác mới xong tưởng mình đổi luôn dấu vân tay à?',
        'Mã băm soi phần ruột bên trong tệp hay soi cái nhãn tên dán ngoài? Nghĩ kỹ lại xem.'
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Chuyển khoản mà chỉ liếc mấy số đầu tài khoản thì tiền bay nhà ai? So mã băm cũng vậy.',
      hoi: 'Cậu nhắn lại cho Tùng thế nào?',
      man: {
        loai: 'chat',
        ten: 'Tùng',
        phu: 'Đang tải phần mềm vẽ sơ đồ',
        tin: [
          ['ho', 'Trang gốc ghi mã 9e4a12f0...88c1b0.'],
          ['ho', 'Tao băm tệp tải về thấy đầu cũng 9e4a12f0.'],
          ['ho', 'Trùng tận tám ký tự đầu, yên tâm cài rồi nhé?']
        ]
      },
      ds: [
        {
          chu: 'Chưa được, phải so khớp cả dãy từ đầu tới cuối',
          dung: '<b>Chuẩn bài.</b> Kẻ xấu có thể tạo tệp giả trùng vài ký tự đầu để đánh lừa mắt lướt. Nên dùng lệnh hoặc công cụ so cả dãy.'
        },
        {
          chu: 'Trùng tám ký tự đầu là chắc ăn lắm rồi, cứ bấm cài đi',
          sao: [
            'Tùng đọc xong câu này là bấm Cài trong nửa giây.',
            'Kẻ cố tình giả mạo không chờ ăn may, chúng có cách ép mấy ký tự đầu trùng nhau đấy.'
          ]
        },
        {
          chu: 'So thêm ba ký tự cuối nữa là đủ yên tâm, khỏi xem giữa',
          sao: [
            'Đọc đề chỉ xem mở bài với kết bài là dễ lạc đề lắm.',
            'Nếu chỉ liếc hai đầu dãy, chỗ lệch nằm ở khúc giữa sẽ lọt qua mắt cậu ngay.'
          ]
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cân đúng một ký chỉ biết hàng chưa bị rút bớt trên đường, không biết hàng ngon hay ôi.',
      hoi: 'Tải về băm thấy khớp đúng dãy trên trang lạ này. Yên tâm chưa?',
      man: {
        loai: 'web',
        url: 'tai-phanmem.example/bo-go-mien-phi',
        khoa: true,
        tieu: 'Bộ gõ bản bẻ khóa miễn phí',
        than: 'Tải ngay kèm mã băm SHA-256: 4d8f90c2...e1a7. Cam kết kiểm tra khớp mã một trăm phần trăm.',
        nut: 'Tải bộ cài'
      },
      ds: [
        {
          chu: 'Yên tâm rồi, khớp SHA-256 là tệp sạch',
          sao: [
            'Chủ sạp tự cân rồi tự khen đủ lạng, cậu tin liền à?',
            'Khớp mã cho biết tệp chưa bị đổi dọc đường tải, chứ không chứng minh người đăng nó tử tế.'
          ]
        },
        {
          chu: 'Chưa, khớp mã chỉ nói tệp giống đúng bản trang đó đăng',
          dung: '<b>Tỉnh táo.</b> Khớp mã chứng minh tệp còn nguyên so với bản gốc họ đăng, không nói bản gốc đó sạch. Muốn tin phải lấy mã từ nguồn đáng tin.'
        },
        {
          chu: 'Yên tâm, vì thanh địa chỉ trang này có ổ khóa',
          sao: [
            'Ổ khóa chỉ khóa đường đi, đâu chấm đạo đức chủ trang.',
            'Kẻ đăng tệp độc cũng tự băm tệp của nó rồi dán dãy lên trang có ổ khóa được mà.'
          ]
        }
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Cầm căn cước ra chợ hỏi thật giả thì lộ hết số. Tải tệp riêng lên web quét công cộng cũng thế.',
      hoi: 'Cần soi tệp chứa ảnh căn cước. Bấm vào HAI cách làm an toàn.',
      xong: '<b>Đủ hai cách kín đáo.</b> Web quét công cộng có thể cho người khác tải lại tệp cậu gửi. Băm ở máy rồi mang mã đi tra mới giữ được ruột tệp.',
      ds: [
        {
          chu: 'Tải thẳng tệp lên web quét mạng',
          sao: [
            'Tiện một phút, lộ giấy tờ cả năm.',
            'Nhiều trang quét công cộng lưu và chia sẻ mẫu tệp đã tải lên. Có cách tra mà không gửi ruột tệp.'
          ]
        },
        {
          chu: 'Băm tệp ở máy rồi dán mã lên tra',
          dung: '<b>Chuẩn kín.</b> Dãy mã băm không lộ chữ hay ảnh bên trong, vẫn tra xem tệp từng bị báo độc chưa.'
        },
        {
          chu: 'Đổi tên tệp cho gọn rồi tải lên',
          sao: [
            'Đổi chữ ngoài phong bì đâu giấu được tờ giấy bên trong.',
            'Trang quét nhận cả ruột tệp, đổi tên không che được ảnh căn cước nằm trong đó.'
          ]
        },
        {
          chu: 'Nhờ bạn trong lớp tải hộ lên web',
          sao: [
            'Chưa kịp quét đã thêm một người cầm ảnh căn cước của cậu.',
            'Ai tải lên cũng đưa ruột tệp ra ngoài mạng. Nên giữ tệp riêng tư lại trên máy mình.'
          ]
        },
        {
          chu: 'Dùng diệt virus cài sẵn trên máy',
          dung: '<b>Hợp lý.</b> Phần mềm trong máy quét tại chỗ, giữ tệp riêng tư không bị đẩy ra ngoài mạng.'
        },
        {
          chu: 'Chụp ảnh ruột tệp đăng hỏi nhóm',
          sao: [
            'Cậu vừa biến ảnh căn cước thành ảnh chuyền tay cả lớp.',
            'Cái cần tránh là đưa dữ liệu riêng ra ngoài. Hãy chọn cách chỉ tra mã hoặc quét ngay tại máy.'
          ]
        }
      ]
    }
  ],
  ket: [
    {
      hinh: 'van',
      b: 'Mã băm là vân tay của ruột tệp',
      p: 'Đổi một chữ là đổi hết cả dãy, đổi tên không đổi mã, và phải <b>so cả dãy</b> chứ đừng liếc mấy ký tự đầu.'
    },
    {
      hinh: 'khoa',
      b: 'Khớp mã chưa nói tệp sạch, tệp riêng chỉ tra mã',
      p: 'Khớp chỉ chứng tỏ giống bản gốc ở nguồn đó. Với tệp nhạy cảm, hãy <b>băm ở máy rồi tra mã</b> thay vì tải tệp lên mạng.'
    }
  ]
},

t_tientrinh: {
  ten: 'Soi bảng tiến trình',
  khen: 'Tròn điểm. Từ nay quạt máy kêu to cậu không còn bấm tắt nguồn theo phản xạ nữa.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Mở Task Manager giống nhìn vào bếp căng tin: mỗi người đang nấu một món là một tiến trình.',
      hoi: 'Nói gọn, một tiến trình trong máy tính là gì?',
      man: {
        loai: 'nhatky',
        ten: 'Task Manager (Bảng việc máy đang chạy)',
        dong: [
          'Tên tiến trình      CPU     RAM',
          'chrome.exe          14%    1.2 GB',
          'UniKeyNT.exe         0%      8 MB',
          'WINWORD.EXE          4%    180 MB',
          'explorer.exe         1%     95 MB'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Một tệp tài liệu nằm yên trong ổ chưa ai mở',
          sao: [
            'Sách dạy nấu nằm trên kệ chưa tự nấu ra bát phở nào.',
            'Phân biệt tệp cất sẵn trong ổ với chương trình đang thực sự chạy lúc này.'
          ]
        },
        {
          chu: 'Một chương trình đang được máy mở lên và chạy thực sự',
          dung: '<b>Đúng nghĩa.</b> Tệp cài trong ổ như công thức nấu ăn, còn khi chạy nó mới thành tiến trình hiện trong Task Manager.'
        },
        {
          chu: 'Chỉ các ứng dụng hiện cửa sổ to rõ trên màn hình chính',
          sao: [
            'Còn khối đứa làm việc sau cánh gà không mở cửa sổ đâu.',
            'Nhìn lại bảng kìa: bộ gõ hay dịch vụ hệ thống chạy ngầm vẫn là tiến trình dù không mở cửa sổ to.'
          ]
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Thấy ai thở dốc ngoài hành lang chưa chắc vừa chạy trốn. Biết đâu đang chạy kịp điểm danh.',
      hoi: 'Câu này đúng hay sai?',
      nhan: [['SAI', 'cứ ngốn là độc'], ['ĐÚNG', 'phải soi tiếp']],
      la: 'phai',
      chu: 'Một tiến trình ăn nhiều sức máy (CPU) trong Task Manager chưa chắc là mã độc, có thể đang chạy việc nặng.',
      nguon: 'Câu hỏi nhỏ trong giờ thực hành',
      dung: '<b>Đúng thế.</b> Chạy bài tập nặng, xuất video hay mở ba chục tab Chrome đều kéo máy thở dốc. Phải xem nó là ai và đang làm gì.',
      sao: [
        'Nghe xong câu này, phần mềm dựng video xin nghỉ việc luôn.',
        'Trình duyệt mở nhiều tab hay chương trình nén tệp lớn có ăn nhiều CPU không? Nghĩ lại xem.'
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Tiến trình Windows thật ở thư mục Windows hay System32. Trùng tên mà nằm chỗ khác rất lạ.',
      hoi: 'Bấm vào BA tiến trình mang tên hệ thống nhưng nằm sai chỗ.',
      xong: '<b>Đủ ba đứa mạo danh.</b> Kẻ viết mã độc hay đặt tên giống tiến trình Windows cho đỡ bị để ý. Luôn soi đường dẫn gốc của nó.',
      ds: [
        {
          chu: 'svchost.exe ở C:\\Windows\\System32',
          sao: [
            'Đúng hộ khẩu rồi, đừng bắt oan nhân viên thật.',
            'Thư mục System32 là nhà gốc của nhiều tiến trình Windows. Tìm đứa trốn ở chỗ khác.'
          ]
        },
        {
          chu: 'svchost.exe ở thư mục Temp',
          dung: '<b>Lộ mặt một!</b> svchost thật ở System32, không chui vào thư mục tạm Temp.'
        },
        {
          chu: 'explorer.exe ở C:\\Windows',
          sao: [
            'Chủ nhà quản lý cửa sổ Windows nằm đúng phòng mà.',
            'explorer.exe vốn ở ngay C:\\Windows. Soi các dòng chạy từ thư mục tải về hay ổ ngoài xem.'
          ]
        },
        {
          chu: 'taskmgr.exe ở thư mục Downloads',
          dung: '<b>Lộ mặt hai!</b> Task Manager gốc nằm ở System32, không chạy từ thư mục Downloads.'
        },
        {
          chu: 'notepad.exe ở C:\\Windows\\System32',
          sao: [
            'Cậu định còng tay cả tờ giấy nháp đứng đúng bàn à?',
            'Notepad gốc nằm trong System32. Đừng nhìn mỗi cái tên, soi kỹ đường dẫn phía sau.'
          ]
        },
        {
          chu: 'svchost.exe ở ổ USB (E:\\)',
          dung: '<b>Lộ mặt ba!</b> Tiến trình hệ thống Windows không bao giờ chạy từ một cái USB cắm ngoài.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Tiến trình mở ra đứa khác gọi là cha con. Bác bảo vệ mở cổng thì thường, mở két sắt là lạ.',
      hoi: 'Nhìn cây tiến trình bên trái, cặp cha con nào bất thường nhất?',
      man: {
        loai: 'cay',
        nut: [
          [0, 'explorer.exe', 'cửa sổ màn hình chính'],
          [1, 'chrome.exe', 'trình duyệt web'],
          [1, 'WINWORD.EXE', 'mở tệp don-hoc-bong.docm'],
          [2, 'powershell.exe', 'chạy lệnh ẩn tải tệp từ mạng']
        ]
      },
      ds: [
        {
          chu: 'WINWORD.EXE tự mở powershell.exe chạy lệnh ẩn',
          dung: '<b>Đúng chỗ có mùi.</b> Word chỉ để gõ văn bản, hiếm khi tự mở cửa sổ lệnh powershell kéo tệp từ mạng. Rất hay gặp ở tệp cài bẫy.'
        },
        {
          chu: 'explorer.exe đứng làm cha của cả chrome.exe lẫn Word',
          sao: [
            'Mở hai phần mềm từ màn hình nền mà cậu cũng nghi à?',
            'explorer.exe quản lý màn hình chính, nó mở các ứng dụng cậu nháy đúp là bình thường.'
          ]
        },
        {
          chu: 'explorer.exe mở ra WINWORD.EXE để đọc đơn học bổng',
          sao: [
            'Nháy đúp tệp văn bản thì explorer phải gọi Word chứ.',
            'Nhánh giữa màn hình nền và Word không có gì lạ. Nhìn sâu thêm một bậc phía dưới Word xem.'
          ]
        }
      ]
    },
    {
      kieu: 'thutu',
      ke: 'Thấy kẻ lạ trong Task Manager đang tuồn dữ liệu ra. Tắt nguồn ngay là mất dấu bộ nhớ tạm (RAM).',
      hoi: 'Xếp thứ tự 4 việc cần làm từ đầu tới cuối.',
      ds: [
        'Ngắt Wi-Fi hoặc rút dây mạng để chặn gửi tiếp',
        'Giữ máy bật để ghi lại tên, đường dẫn tiến trình',
        'Báo người phụ trách hỗ trợ lấy dấu vết trong RAM',
        'Chỉ tắt và cài lại máy sau khi lấy xong dấu vết'
      ],
      tron: [2, 0, 3, 1],
      sao: [
        'Vội sai nhịp là hoặc lộ thêm đồ, hoặc mất sạch vết.',
        'Nhớ nguyên tắc: chặn đường tuồn dữ liệu trước, giữ máy chạy để giữ dấu vết trong RAM, lấy xong mới tắt.'
      ],
      dung: '<b>Đúng bài.</b> Ngắt mạng trước để khóa van, giữ máy bật vì bộ nhớ tạm (RAM) sẽ mất sạch nếu tắt nguồn, lấy xong dấu mới dọn máy.'
    }
  ],
  ket: [
    {
      hinh: 'laptop',
      b: 'Soi tiến trình phải nhìn đường dẫn và cha con',
      p: 'Ngốn máy chưa chắc là xấu. Đáng ngờ là <b>trùng tên hệ thống nhưng sai thư mục</b> hoặc Word tự mở cửa sổ lệnh.'
    },
    {
      hinh: 'khoa',
      b: 'Ngắt mạng trước, khoan tắt máy',
      p: 'Tắt nguồn làm bay sạch dấu vết đang nằm trong <b>bộ nhớ tạm (RAM)</b>. Cắt mạng trước để chặn rò rỉ mà vẫn giữ hiện trường.'
    }
  ]
},

t_mang: {
  ten: 'Bản đồ đường mạng',
  khen: 'Đúng sạch năm màn. Số nhà, danh bạ, số phòng rõ hết, giờ đi mạng hết lạc đường.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Đặt trà sữa phải ghi địa chỉ phòng trọ. Trên mạng, địa chỉ IP chính là số nhà của từng máy.',
      hoi: 'Dãy số như 198.51.100.25 dùng để làm gì?',
      man: {
        loai: 'giay',
        tieu: 'PHIẾU GIAO GÓI TIN MẠNG',
        than: 'Từ máy: 192.168.1.14 gửi tới máy chủ: 198.51.100.25',
        cuoi: 'Thiếu số này, bưu tá mạng chịu chết không biết giao đi đâu.'
      },
      ds: [
        {
          chu: 'Làm mật khẩu bí mật khóa máy chủ khỏi người lạ',
          sao: [
            'Mật khẩu mà ai đi ngang đường cũng thấy thì khóa gì nổi.',
            'Nghĩ chuyện gửi thư: ngoài bì thư cần ghi thứ gì để bưu điện mang tới đúng nơi?'
          ]
        },
        {
          chu: 'Đo xem tốc độ đường truyền mạng máy chủ nhanh cỡ nào',
          sao: [
            'Số nhà lớn đâu có nghĩa là ngõ rộng hơn.',
            'Con số này giúp các máy nhận ra nơi gửi và nơi nhận dữ liệu, không phải thước đo tốc độ.'
          ]
        },
        {
          chu: 'Đánh số địa chỉ để dữ liệu gửi tới đúng máy cần liên lạc',
          dung: '<b>Chuẩn như bưu tá.</b> Địa chỉ IP giúp thiết bị trên mạng biết chính xác gửi dữ liệu tới máy nào và trả lời về đâu.'
        }
      ]
    },
    {
      kieu: 'thutu',
      ke: 'Không ai nhớ nổi mấy chục số điện thoại, nên cần danh bạ. Trên mạng, danh bạ đó gọi là DNS.',
      hoi: 'Xếp 4 bước từ lúc gõ daihocfpt.example tới lúc web hiện ra.',
      ds: [
        'Cậu gõ tên daihocfpt.example vào trình duyệt',
        'Máy hỏi danh bạ DNS xem tên đó ứng với IP nào',
        'DNS trả về địa chỉ IP của máy chủ nhà trường',
        'Trình duyệt kết nối tới IP đó rồi tải trang web'
      ],
      tron: [3, 0, 2, 1],
      sao: [
        'Chưa mở danh bạ tìm số mà cậu đã bấm nút gọi rồi à?',
        'Theo đúng nhịp gọi điện: gõ tên trước, hỏi danh bạ DNS, nhận về địa chỉ IP rồi mới kết nối.'
      ],
      dung: '<b>Mượt như mạng lúc 3 giờ sáng.</b> DNS dịch tên miền dễ nhớ thành địa chỉ IP bằng số. Nếu danh bạ bị sửa lén, cậu dễ đi nhầm nhà giả.'
    },
    {
      kieu: 'tinh',
      ke: 'IP là địa chỉ cả tòa nhà, còn cổng mạng giống số từng căn phòng cho mỗi dịch vụ riêng.',
      hoi: 'Vì sao người quản trị thường khóa bớt cổng không dùng tới?',
      man: {
        loai: 'lenh',
        dong: [
          '> xem cổng đang mở trên 198.51.100.25',
          'Cổng 443   Trang web (HTTPS)        ĐANG MỞ',
          'Cổng 22    Điều khiển từ xa (SSH)   ĐANG MỞ',
          'Cổng 3306  Kho dữ liệu              ĐANG ĐÓNG'
        ]
      },
      ds: [
        {
          chu: 'Giảm bớt cửa mở mà kẻ lạ có thể thử gõ hoặc lẻn vào',
          dung: '<b>Chuẩn dân giữ nhà.</b> Mỗi cổng mở là một dịch vụ đang chờ khách. Khóa bớt phòng không dùng giúp thu hẹp lối kẻ xấu có thể thử xâm nhập.'
        },
        {
          chu: 'Vì mỗi máy chủ chỉ mở được tối đa hai cổng',
          sao: [
            'Chung cư có hàng trăm phòng, ai cấm mở quá hai phòng đâu.',
            'Máy tính có hàng chục nghìn cổng. Khóa bớt là để an toàn hơn, không phải vì hết chỗ.'
          ]
        },
        {
          chu: 'Để đường mạng cả tòa nhà chạy nhanh gấp đôi bình thường',
          sao: [
            'Khóa cửa phòng kho đâu làm thang máy chạy nhanh gấp đôi.',
            'Đóng cổng thừa chủ yếu giúp giảm bề mặt bị tấn công, không phải mẹo tăng tốc mạng.'
          ]
        }
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Phòng 204 chỉ hiểu trong xóm. IP trong nhà hay mở đầu 10. hay 192.168., khác IP ngoài phố.',
      hoi: 'Bấm vào BA địa chỉ IP thuộc mạng trong nhà (nội bộ).',
      xong: '<b>Đủ ba địa chỉ trong nhà.</b> Gặp đầu 10.x hay 192.168.x là biết kết nối từ mạng nội bộ, còn IP công cộng đi từ ngoài Internet.',
      ds: [
        {
          chu: '192.168.1.14',
          dung: '<b>Đúng một.</b> Dải 192.168.x.x là IP nội bộ quen thuộc của Wi-Fi gia đình và xóm trọ.'
        },
        {
          chu: '203.0.113.88',
          sao: [
            'Địa chỉ này đứng ngoài mặt đường Internet rồi.',
            'Nó không mở đầu bằng 10. hay 192.168., đây là địa chỉ công cộng ngoài mạng.'
          ]
        },
        {
          chu: '10.8.0.12',
          dung: '<b>Đúng hai.</b> Dải 10.x.x.x thường dùng cho mạng nội bộ lớn như trường học, công ty.'
        },
        {
          chu: '198.51.100.25',
          sao: [
            'Đây là số nhà ngoài phố, không phải số phòng trong nhà.',
            'So lại hai đầu số nội bộ phổ biến vừa nhắc: 10.x và 192.168.x.'
          ]
        },
        {
          chu: '192.0.2.40',
          sao: [
            'Bẫy kinh điển: vừa liếc thấy 192 là bấm vội ngay.',
            'Nhìn kỹ số thứ hai: IP trong nhà là 192.168, không phải 192.0 đâu nhé.'
          ]
        },
        {
          chu: '192.168.1.1',
          dung: '<b>Đúng ba.</b> Nhiều cục phát Wi-Fi lấy chính số 192.168.1.1 làm cửa ngõ cho cả nhà.'
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Người thật lướt mạng lúc nhanh lúc dừng ăn mì. Đều chằn chặn từng phút là chuyện khác.',
      hoi: 'Nhận định này đúng hay sai?',
      nhan: [['SAI', 'chắc người bấm'], ['ĐÚNG', 'nhịp của máy']],
      la: 'phai',
      chu: 'Máy gửi tin tới một IP lạ đều tăm tắp 60 giây một lần suốt 3 tiếng đêm: khả năng cao là phần mềm tự gọi.',
      nguon: 'Bản ghi Wi-Fi xóm trọ lúc 2 giờ',
      dung: '<b>Đúng.</b> Người thật không bấm đều từng giây suốt mấy tiếng. Nhịp đều như đồng hồ thường là chương trình tự động hoặc mã độc báo danh.',
      sao: [
        'Trừ khi Tùng nối đồng hồ bấm giờ thẳng vào ngón tay trỏ.',
        'Tự bấm đúng 60 giây một lần trong 10 phút đã khó, huống chi đều suốt 3 tiếng đêm.'
      ]
    }
  ],
  ket: [
    {
      hinh: 'nhat',
      b: 'IP là số nhà, DNS là danh bạ, cổng là số phòng',
      p: 'Phân biệt được <b>IP nội bộ</b> (như 10.x, 192.168.x) với IP công cộng giúp biết kết nối đi từ trong nhà hay ngoài mạng.'
    },
    {
      hinh: 'nha',
      b: 'Gọi đều như đồng hồ là dấu của máy',
      p: 'Người thật dùng mạng thất thường, còn kết nối lặp đều từng phút tới địa chỉ lạ thường do <b>chương trình tự động</b> chạy ngầm.'
    }
  ]
},

t_nhatky: {
  ten: 'Đọc sổ đăng nhập',
  khen: 'Năm trên năm. Đọc sổ cổng tinh thế này, trộm đi nhón chân cũng để lại dấu.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Nhật ký đăng nhập như sổ cổng ký túc: Failed là sai bị chặn, Accepted là mở khóa vào được.',
      hoi: 'Đọc 4 dòng sổ bên trái, sáng nay chuyện gì đã xảy ra?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký đăng nhập cổng trường',
        dong: [
          '08:02 Failed   user=hung  ip=10.8.0.14',
          '08:03 Accepted user=hung  ip=10.8.0.14',
          '08:15 Failed   user=tung  ip=10.8.0.21',
          '08:16 Failed   user=tung  ip=10.8.0.21'
        ],
        to: [0, 1]
      },
      ds: [
        {
          chu: 'Cả cậu lẫn Tùng đều bị khóa cửa và không ai vào được hết',
          sao: [
            'Đọc mỗi chữ Failed dòng đầu rồi đóng sổ luôn à?',
            'Soi lại dòng thứ hai xem: chữ Accepted đi kèm tên tài khoản nào đang đứng đó?'
          ]
        },
        {
          chu: 'Cậu nhầm 1 lần rồi vào được, Tùng sai 2 lần chưa vào',
          dung: '<b>Đọc sổ chuẩn đấy.</b> Một lần Failed rồi Accepted ngay từ máy quen thường chỉ là gõ nhầm phím. Còn Tùng chắc lại quên tắt Caps Lock.'
        },
        {
          chu: 'Tùng đăng nhập thành công hai lần, còn cậu bị chặn ở cửa',
          sao: [
            'Đọc ngược bảng điểm thế này thì rớt môn thành thủ khoa.',
            'Nhớ lại chú thích: Failed là thất bại bị chặn, còn Accepted mới là được chấp nhận cho vào.'
          ]
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Thử 45 chiếc chìa ngoài bãi xe rồi bỗng mở được một chiếc: hiếm khi là chủ xe quên chìa.',
      hoi: 'Hai dòng tô sáng lúc 14:22 và 14:24 báo hiệu điều gì?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký máy chủ clb01',
        dong: [
          '14:10 Accepted user=quyen ip=10.8.0.5',
          '14:22 Failed   user=admin ip=192.0.2.77 (x45)',
          '14:24 Accepted user=admin ip=192.0.2.77',
          '15:00 Failed   user=manh  ip=10.8.0.9',
          '15:01 Accepted user=manh  ip=10.8.0.9'
        ],
        to: [1, 2]
      },
      ds: [
        {
          chu: 'Quản trị viên gõ nhầm mật khẩu nhiều lần rồi chợt nhớ ra',
          sao: [
            'Gõ sai 45 lần trong hai phút, tay nhanh hơn máy in à?',
            '45 lần Failed dồn dập trong 2 phút từ IP ngoài mạng không giống nhịp gõ tay bình thường.'
          ]
        },
        {
          chu: 'Hệ thống lỗi chữ thôi, vào được rồi là không sao',
          sao: [
            'Cửa đã mở toang mà cậu còn khen không sao thì chịu.',
            'Sai nhiều mà vẫn chặn được còn đỡ; sai dồn dập rồi bỗng Accepted mới là lúc đáng lo nhất.'
          ]
        },
        {
          chu: 'Dấu hiệu dò mật khẩu liên tục rồi trúng và vào được',
          dung: '<b>Đúng điểm nóng.</b> Chuỗi Failed dồn dập kết thúc bằng một dòng Accepted thường là dấu hiệu dò mật khẩu thành công, phải kiểm tra ngay.'
        }
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Đọc sổ phải đặt vào thói quen: bình thường ai dùng, giờ nào, ngồi từ máy nào.',
      hoi: 'Bấm vào BA dòng nhật ký có dấu hiệu giờ lạ hoặc địa chỉ lạ.',
      xong: '<b>Đủ ba dòng đáng soi.</b> Giờ lạ và IP lạ chưa kết tội ngay, vì có khi họ thức khuya hay dùng 4G, nhưng luôn đáng kiểm tra lại.',
      ds: [
        {
          chu: '09:15 quyen 10.8.0.5 (giờ học)',
          sao: [
            'Đúng giờ học, đúng máy phòng thực hành, bắt Quyền tội gì?',
            'Tìm dòng lệch giờ sinh hoạt thường ngày hoặc đến từ IP công cộng lạ ngoài trường.'
          ]
        },
        {
          chu: '03:18 admin 203.0.113.44',
          dung: '<b>Đáng ngờ một.</b> Ba giờ sáng mà lại từ IP ngoài Internet vào tài khoản quản trị.'
        },
        {
          chu: '14:30 thaytuan 10.8.0.2',
          sao: [
            'Giờ làm việc, đúng bàn thầy mà cậu cũng đòi mời lên phường.',
            'Dòng này đúng giờ hành chính và đúng IP nội bộ 10.8.0.2 quen thuộc của thầy.'
          ]
        },
        {
          chu: '02:45 hung 198.51.100.91',
          dung: '<b>Đáng ngờ hai.</b> Gần ba giờ sáng, IP công cộng lạ hoắc trong lúc cậu đang ngủ say.'
        },
        {
          chu: '10:05 quyen 192.0.2.66 (lúc học)',
          dung: '<b>Đáng ngờ ba.</b> Quyền đang ngồi mạng nội bộ ở lớp mà lại có IP ngoài Internet đăng nhập.'
        },
        {
          chu: '16:10 manh 192.168.1.18 (xóm trọ)',
          sao: [
            'Chiều về phòng trọ mở máy xem bài thì có gì lạ đâu.',
            'Giờ bình thường, IP nội bộ xóm trọ quen thuộc. Soi các dòng giờ khuya hoặc IP ngoài mạng.'
          ]
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Thẻ ký túc của cậu mở được cửa lúc nửa đêm. Chắc chắn cậu là người đi chơi về muộn?',
      hoi: 'Kết luận này đúng hay sai?',
      nhan: [['SAI', 'chưa đủ kết tội'], ['ĐÚNG', 'sổ ghi rõ rồi']],
      la: 'trai',
      chu: 'Nhật ký ghi Accepted user=manh lúc 23:40 nghĩa là chắc chắn chính Mạnh đang ngồi gõ bàn phím.',
      nguon: 'Tùng phán sau 3 giây liếc màn hình',
      dung: '<b>Sai.</b> Nhật ký chỉ biết tài khoản nào mở khóa và từ máy nào, không có mắt nhìn mặt người ngồi gõ. Tài khoản có thể đã lộ mật khẩu.',
      sao: [
        'Ai nhặt thẻ của cậu là cậu tự dưng biết phân thân à?',
        'Nhật ký chỉ ghi tên tài khoản vào được, đâu chứng minh được ai đang cầm mật khẩu lúc đó.'
      ]
    },
    {
      kieu: 'thutu',
      ke: 'Thấy dòng Accepted lúc 3 giờ sáng từ IP lạ: khoan vội buộc tội, cứ lần từng bước bình tĩnh.',
      hoi: 'Xếp 4 bước kiểm tra một dòng đăng nhập lạ từ đầu tới cuối.',
      ds: [
        'Đọc kỹ thời gian, tên tài khoản và địa chỉ IP',
        'So xem giờ đó và IP đó có khác thói quen không',
        'Hỏi lại chủ tài khoản xem lúc đó có tự vào không',
        'Nếu không phải họ, khóa tài khoản và đổi mật khẩu'
      ],
      tron: [1, 3, 0, 2],
      sao: [
        'Nhảy cóc thế dễ bắt oan người thức khuya chạy hạn nộp.',
        'Đọc đủ thông tin trước, đối chiếu thói quen, hỏi chủ tài khoản xác nhận rồi mới xử lý.'
      ],
      dung: '<b>Gọn gàng.</b> Đọc kỹ, so thói quen, hỏi xác nhận rồi mới khóa. Nhiều khi chủ tài khoản thức đêm dùng 4G thật, hỏi một câu đỡ oan.'
    }
  ],
  ket: [
    {
      hinh: 'la',
      b: 'Soi Failed, Accepted, giờ lạ và IP lạ',
      p: 'Sai nhiều lần dồn dập rồi bỗng <b>Accepted</b>, hoặc vào lúc khuya từ IP ngoài mạng, là dấu hiệu cần kiểm tra ngay.'
    },
    {
      hinh: 'khoa',
      b: 'Tài khoản không phải là con người',
      p: 'Nhật ký chỉ ghi <b>tài khoản nào đã mở khóa</b>, không nhìn thấy mặt người gõ. Luôn xác minh trước khi kết luận ai làm.'
    }
  ]
},

t_canhbao: {
  ten: 'Canh chuông cảnh báo',
  khen: 'Không phán trượt phát nào. Chuông kêu loạn xạ mà tay cậu vẫn bình tĩnh chọn đúng việc.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Chuông báo cháy kêu có ba kiểu: cháy thật, hơi mì báo nhầm, hoặc diễn tập có báo trước.',
      hoi: 'Cảnh báo bên trái thuộc loại nào trong ba loại trên?',
      man: {
        loai: 'nhatky',
        ten: 'Cảnh báo trên máy chủ thư viện',
        dong: [
          'Cảnh báo: Có máy gõ thử loạt cổng (quét cổng)',
          'Nguồn quét: 10.8.0.3 (máy phòng kỹ thuật)',
          'Sổ trực: Anh kỹ thuật báo kiểm tra định kỳ',
          'Khung giờ đã xin phép: 21:50 tới 22:30'
        ],
        to: [2, 3]
      },
      ds: [
        {
          chu: 'Được phép, vì có quét cổng thật nhưng đã báo lịch trước',
          dung: '<b>Đúng loại.</b> Hành động quét cổng có xảy ra thật nên không phải báo nhầm, nhưng do người phụ trách làm đúng lịch đã đăng ký.'
        },
        {
          chu: 'Báo nhầm, vì anh kỹ thuật là người quen nên bỏ qua',
          sao: [
            'Báo nhầm là khi chuông kêu mà chẳng có chuyện gì xảy ra.',
            'Ở đây có quét cổng thật, chỉ là người làm có quyền và đã ghi vào sổ trực từ trước.'
          ]
        },
        {
          chu: 'Tấn công thật, vì quét cổng buổi tối chắc chắn là xấu',
          sao: [
            'Anh kỹ thuật đang tăng ca mà bị cậu báo bảo vệ còng tay.',
            'Đọc kỹ hai dòng tô sáng trong sổ trực xem: việc này có nằm trong lịch kiểm tra không?'
          ]
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Hơi nước nồi lẩu làm còi hú không biến nồi lẩu thành đám cháy. Còi máy tính cũng thế.',
      hoi: 'Đóng dấu cho cảnh báo này: báo nhầm hay tấn công?',
      nhan: [['BÁO NHẦM', 'không có độc thật'], ['TẤN CÔNG', 'kẻ xấu đang làm']],
      la: 'trai',
      chu: 'Còi báo tệp ghi-chu-on-thi.txt có mã độc. Mở kiểm thấy chỉ có chữ thường, 0 trên 70 máy quét báo đỏ.',
      nguon: 'Báo cáo kiểm tra máy bạn Mạnh',
      dung: '<b>Báo nhầm.</b> Còi có kêu, nhưng kiểm lại thì tệp chỉ là chữ thuần, không chứa mã độc. Chỉ kết luận báo nhầm sau khi đã kiểm chứng.',
      sao: [
        'Mạnh mất luôn bộ đề cương vì một chữ trong ghi chú.',
        'Tệp văn bản thuần chỉ có chữ và không máy quét nào thấy độc: có thật là tấn công không?'
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Sáu cái chuông cùng reo một sáng. Lọc kỹ kẻo bỏ sót trộm thật mà bắt nhầm người nhà.',
      hoi: 'Bấm vào HAI cảnh báo có dấu hiệu tấn công thật.',
      xong: '<b>Đủ hai vụ thật.</b> Đừng thấy còi là hoảng, cũng đừng thấy quen mà bỏ qua. Luôn tách rõ: thật, báo nhầm hay được phép.',
      ds: [
        {
          chu: 'Kỹ thuật sao lưu đúng lịch 23:00',
          sao: [
            'Đúng giờ hẹn, đúng người làm mà cậu cũng tuýt còi.',
            'Đây là việc được phép theo lịch định kỳ, không phải tấn công.'
          ]
        },
        {
          chu: 'Báo độc nhầm vào tệp .txt ôn thi',
          sao: [
            'Chuông nhạy quá hóa giật mình thôi.',
            'Tệp văn bản thuần bị báo nhầm không phải là tấn công thật.'
          ]
        },
        {
          chu: 'IP lạ gõ sai 50 lần rồi vào được',
          dung: '<b>Tấn công thật một!</b> Dò mật khẩu liên tục rồi vào lọt là dấu hiệu xâm nhập rõ ràng.'
        },
        {
          chu: 'Thầy đăng nhập giờ dạy ở máy lớp',
          sao: [
            'Thầy lên lớp mở bài giảng mà cậu định chặn thầy à?',
            'Đúng người, đúng giờ, đúng máy: hoạt động bình thường được phép.'
          ]
        },
        {
          chu: 'Bạn cùng phòng bật cục Wi-Fi mới',
          sao: [
            'Nó vừa mua cục mới khoe cả dãy trọ xong mà.',
            'Có thiết bị mới nhưng là việc được phép của người quen, chưa phải tấn công.'
          ]
        },
        {
          chu: 'Word tự chạy lệnh tải tệp từ IP lạ',
          dung: '<b>Tấn công thật hai!</b> Tệp văn bản kích chạy lệnh kéo tệp từ ngoài về rất hay là bẫy mã độc.'
        }
      ]
    },
    {
      kieu: 'thutu',
      ke: 'Bác sĩ cấp cứu không khám theo ai kêu to hơn, mà theo ai nguy nhất. Trực cảnh báo cũng vậy.',
      hoi: 'Xếp 4 cảnh báo từ việc phải xử lý TRƯỚC nhất tới sau cùng.',
      ds: [
        'Kẻ lạ vừa vào được tài khoản quản trị máy chủ',
        'Một máy sinh viên có cảnh báo lạ đang chờ kiểm tra',
        'Cảnh báo báo nhầm quen thuộc do tệp bài tập',
        'Thông báo sao lưu định kỳ đã chạy xong bình thường'
      ],
      tron: [3, 1, 0, 2],
      sao: [
        'Cháy kho tiền mà cậu đi xem sổ sao lưu trước à?',
        'Ưu tiên theo độ nguy hiểm: xâm nhập đang xảy ra trước, nghi ngờ chưa rõ kế tiếp, báo nhầm và tin thường để sau.'
      ],
      dung: '<b>Phân luồng chuẩn bác sĩ trực.</b> Việc đang gây hại lớn phải chặn đầu tiên, rồi tới nghi ngờ cần soi, cuối cùng mới chỉnh báo nhầm.'
    },
    {
      kieu: 'tinh',
      ke: 'Chuông báo cháy đặt sát bếp cứ kêu nhầm. Rút pin vứt đi cho yên thì cháy thật ai gọi dậy?',
      hoi: '90 lần kêu có 88 lần báo nhầm. Nên làm gì với luật đó?',
      man: {
        loai: 'chat',
        ten: 'Nam (CLB Tin học)',
        phu: 'Cùng trực máy chủ câu lạc bộ',
        tin: [
          ['ho', 'Cái luật báo đăng nhập lạ tuần này kêu 90 lần.'],
          ['ho', 'Trong đó 88 lần là báo nhầm do sinh viên dùng 4G.'],
          ['ho', 'Tắt phứt cái luật này đi cho đỡ đau đầu nhé?']
        ]
      },
      ds: [
        {
          chu: 'Tắt hẳn luật đó đi, 88 lần nhầm thì coi như hỏng rồi',
          sao: [
            'Chúc mừng, hai vụ thật vừa đi qua cổng êm ru không ai hay.',
            '90 trừ 88 vẫn còn 2 lần không phải nhầm. Tắt luôn cái chuông là tự bịt mắt mình.'
          ]
        },
        {
          chu: 'Giữ nguyên không sửa gì, cứ ráng mở đọc hết cả 90 lần',
          sao: [
            'Cậu rảnh hơn cả bảo vệ trực ca đêm không có Wi-Fi à?',
            'Quá nhiều báo nhầm làm người trực mệt và dễ lờ luôn vụ thật. Có cách chỉnh nó bớt ồn.'
          ]
        },
        {
          chu: 'Chỉnh lại luật cho bớt báo nhầm, không tắt hẳn',
          dung: '<b>Chuẩn nghề trực hệ thống.</b> Còn 2 lần là thật đấy! Chỉnh điều kiện cho khôn hơn để bớt ồn mà vẫn bắt kẻ gian, rồi ghi chú lại lý do.'
        }
      ]
    }
  ],
  ket: [
    {
      hinh: 'tieng',
      b: 'Tách rõ thật, báo nhầm, được phép và xử việc nguy trước',
      p: 'Kiểm chứng để xếp đúng loại, rồi chặn <b>vụ xâm nhập đang gây hại lớn nhất</b> trước tiên.'
    },
    {
      hinh: 'hoi',
      b: 'Tắt luôn chuông hay kêu là dại',
      p: 'Luật báo nhầm nhiều thì <b>chỉnh cho sát hơn</b> chứ đừng tắt hẳn, kẻo bỏ lọt những lần tấn công thật.'
    }
  ]
},

t_xuly: {
  ten: 'Cứu máy khi gặp nạn',
  khen: 'Trọn vẹn cả năm. Gặp sự cố không cuống, có sao lưu phòng thân, thế mới yên cái bụng.',
  man: [
    {
      kieu: 'thutu',
      ke: 'Vỡ ống nước thì khóa van trước, rồi gọi thợ xem chỗ vỡ. Máy dính mã độc cũng cần đúng nhịp.',
      hoi: 'Xếp 4 việc cần làm khi phát hiện máy ở trường nghi dính mã độc.',
      ds: [
        'Ngắt mạng máy đang nhiễm, giữ nguyên máy bật',
        'Chụp màn hình, giữ dấu vết, không tự xóa tệp vội',
        'Báo người phụ trách, dùng máy sạch đổi mật khẩu',
        'Cài lại máy sau khi đã kiểm xong dấu vết'
      ],
      tron: [2, 3, 0, 1],
      sao: [
        'Chữa cháy sai nhịp là vừa mất dấu vừa chưa chặn được lửa.',
        'Nhớ thứ tự: cắt mạng trước, giữ dấu vết, báo người phụ trách và đổi mật khẩu ở máy sạch, cuối cùng mới cài lại.'
      ],
      dung: '<b>Chuẩn quy trình ứng cứu.</b> Cắt mạng để chặn rò rỉ, giữ nguyên hiện trường, báo người có trách nhiệm, đổi mật khẩu từ máy sạch rồi mới dọn.'
    },
    {
      kieu: 'tinh',
      ke: 'Đổi mật khẩu ngay trên máy đang dính mã độc giống thay ổ khóa trước mặt kẻ trộm đang nhìn.',
      hoi: 'Nên đổi mật khẩu tài khoản bị nghi lộ bằng cách nào?',
      man: {
        loai: 'web',
        url: 'mail.daihocfpt.example/doi-mat-khau',
        khoa: true,
        tieu: 'Đổi mật khẩu tài khoản sinh viên',
        than: 'Trang đang mở trên chính laptop vừa báo dính mã độc. Nhập mật khẩu cũ và mật khẩu mới để lưu.',
        nut: 'Lưu mật khẩu mới'
      },
      ds: [
        {
          chu: 'Cắm mạng lại một phút trên laptop đó rồi gõ thật nhanh',
          sao: [
            'Mã độc đọc phím nhanh hơn ngón tay cậu cả nghìn lần.',
            'Nếu máy còn phần mềm ghi phím, mở mạng lên là cậu vừa nộp luôn mật khẩu mới cho kẻ xấu.'
          ]
        },
        {
          chu: 'Để laptop ngắt mạng, lấy điện thoại sạch đổi mật khẩu',
          dung: '<b>Đúng cách.</b> Máy đang nhiễm có thể còn chương trình ghi lại phím gõ. Dùng một thiết bị sạch khác để đổi mật khẩu và đăng xuất phiên cũ.'
        },
        {
          chu: 'Tắt laptop đi ngủ một giấc, mai bật lại là tự hết',
          sao: [
            'Ngủ dậy mà mã độc tự biến thì ngành an ninh mạng nghỉ sớm.',
            'Tắt máy không xóa được mã độc trong ổ đĩa, cũng không đổi mật khẩu đã bị lộ từ trước.'
          ]
        }
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Đừng để hết trứng một giỏ. Sao lưu 3-2-1: 3 bản, 2 loại nơi lưu, 1 bản tách rời ngoài máy.',
      hoi: 'Bấm vào BA cách làm đúng tinh thần sao lưu 3-2-1.',
      xong: '<b>Đủ bộ 3-2-1.</b> Ba bản dữ liệu, hai loại nơi lưu khác nhau, một bản tách rời khỏi chỗ ở. Hỏng ổ hay dính mã độc vẫn còn đường về.',
      ds: [
        {
          chu: 'Lưu bản chính trên laptop đang làm',
          dung: '<b>Bản thứ nhất.</b> Đây là bản làm việc hằng ngày trên máy tính của cậu.'
        },
        {
          chu: 'Chép thêm 2 thư mục cùng ổ C:',
          sao: [
            'Hỏng ổ cứng là cả ba thư mục rủ nhau đi chung chuyến.',
            'Để nhiều bản trên cùng một ổ không cứu được khi ổ hỏng hoặc bị mã độc khóa cả ổ.'
          ]
        },
        {
          chu: 'Chép thêm 1 bản ra ổ cứng rời',
          dung: '<b>Loại nơi lưu thứ hai.</b> Khác thiết bị với laptop, rút ra cất tủ giúp tránh mã độc lây theo.'
        },
        {
          chu: 'Cắm luôn ổ sao lưu vào máy cả ngày',
          sao: [
            'Cắm cả ngày thì mã độc đòi chuộc khóa luôn ổ dự phòng.',
            'Bản dự phòng tách rời cần rút ra hoặc tách mạng để không dính đòn chung với máy chính.'
          ]
        },
        {
          chu: 'Lưu 1 bản trên kho đám mây riêng',
          dung: '<b>Bản ngoài chỗ ở.</b> Lỡ mất laptop hay hỏng ổ ở phòng trọ vẫn còn bản trên mạng lấy về.'
        },
        {
          chu: 'Đợi máy bắt đầu đơ mới sao lưu',
          sao: [
            'Nước tới cổ mới đi mua áo phao thì hơi muộn rồi.',
            'Ổ cứng có thể hỏng đột ngột không báo trước. Sao lưu cần làm đều đặn từ lúc máy còn khỏe.'
          ]
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Bánh mì đã mốc mà bỏ sang hộp sạch thì vẫn là bánh mốc. Bản sao lưu đôi khi cũng dính đòn.',
      hoi: 'Nhận xét này đúng hay sai?',
      nhan: [['SAI', 'sao lưu là sạch'], ['ĐÚNG', 'vẫn có thể dính']],
      la: 'phai',
      chu: 'Bản sao lưu trên ổ rời vẫn có thể mang mã độc nếu cậu chép nó sau thời điểm máy đã bị nhiễm.',
      nguon: 'Thắc mắc trong nhóm ôn thi',
      dung: '<b>Đúng, đừng chủ quan.</b> Nếu sao lưu sau lúc máy đã dính độc hoặc cắm ổ vào máy bệnh, mã độc có thể theo sang. Hãy quét kỹ và chọn bản cũ hơn.',
      sao: [
        'Ổ rời không có phép màu tự gột sạch mã độc đâu.',
        'Thử nghĩ: tệp gốc đã nhiễm từ hôm qua mà hôm nay mới chép ra ổ rời, thì trong ổ đó có gì?'
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Đổ nước lên máy phòng thực hành mà lặng lẽ bỏ về thì hỏng cả dàn. Lỡ bấm tệp lạ cũng thế.',
      hoi: 'Cậu nhắn ngay cho Mạnh làm gì?',
      man: {
        loai: 'chat',
        ten: 'Mạnh',
        phu: 'Vừa mở tệp lạ trên máy phòng CLB',
        tin: [
          ['ho', 'Hùng ơi cứu tao! Tao lỡ bấm mở tệp hoa-don.pdf.exe rồi.'],
          ['ho', 'Màn hình nháy đen một cái xong im re.'],
          ['ho', 'Tao sợ thầy mắng quá, hay giả vờ không biết rồi về nhé?']
        ]
      },
      ds: [
        {
          chu: 'Ngắt mạng máy đó và báo ngay cho thầy hoặc ban kỹ thuật',
          dung: '<b>Chuẩn người có trách nhiệm.</b> Ai cũng có lúc bấm nhầm. Báo sớm giúp khoanh vùng trước khi mã độc lan sang máy khác, giấu mới toang.'
        },
        {
          chu: 'Xóa tệp tải về trong thùng rác rồi tắt máy đi về',
          sao: [
            'Đóng cửa phòng lại thì lửa bên trong có tự tắt không?',
            'Xóa tệp tải về không chắc gỡ được mã độc đã chạy, còn im lặng bỏ về dễ làm hại cả phòng máy.'
          ]
        },
        {
          chu: 'Ngồi yên chờ tới mai xem máy có hiện lỗi gì không',
          sao: [
            'Chờ tới mai thì mã độc đã đi tham quan khắp phòng máy rồi.',
            'Xử lý sự cố tính bằng phút. Màn hình nháy rồi im là kiểu chạy ngầm rất hay gặp, đừng chờ.'
          ]
        }
      ]
    }
  ],
  ket: [
    {
      hinh: 'dt',
      b: 'Ngắt mạng, giữ dấu vết, đổi mật khẩu từ máy sạch, báo ngay',
      p: 'Đã lỡ bấm tệp lạ thì <b>báo ngay cho người có trách nhiệm</b>, đừng giấu vì sợ mắng mà để sự cố lan rộng.'
    },
    {
      hinh: 'hop',
      b: 'Sao lưu 3-2-1 và nhớ bản sao lưu cũng có thể nhiễm',
      p: 'Giữ <b>3 bản, 2 loại nơi lưu, 1 bản tách rời</b>. Khi khôi phục, quét kỹ và chọn bản trước thời điểm máy dính độc.'
    }
  ]
}
});
/* 12 VỤ LẺ QUANH TRƯỜNG ĐẠI HỌC FPT HÒA LẠC. Dùng chung máy chạy chế độ dễ / bài thêm (window.BAITHEM). */
window.BAITHEM = Object.assign(window.BAITHEM || {}, {
v_qr: {
  ten: 'Mã QR ở bến xe điện',
  khen: 'Không sập bẫy phát nào. Mắt cậu giờ sáng hơn đèn pha xe điện rồi đấy.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Xe điện nội khu xưa nay miễn phí, tự dưng sáng nay cột bến dán giấy đòi 10.000đ.',
      hoi: 'Chi tiết nào trên tờ giấy lật tẩy ngay chuyện mờ ám?',
      man: {
        loai: 'giay',
        tieu: 'THU PHÍ XE ĐIỆN NỘI KHU 10.000Đ',
        than: 'Áp dụng từ hôm nay cho mọi sinh viên. Quét QR trả trước khi lên xe. Xem quy định tại: daihocfpt.example.ve-xe.example',
        cuoi: 'Đóng dấu tròn đỏ hơi nhòe. Đường dây nóng: 09xx xxx 204'
      },
      ds: [
        {
          chu: 'Con dấu tròn bị nhòe mực, giấy tờ trường không bao giờ nhòe',
          sao: ['Đóng dấu vội thì ai chả nhòe tay một tí.', 'Dấu nhòe chưa nói lên gì. Soi kỹ đuôi địa chỉ trang web trên tờ giấy xem nó thuộc nhà nào.']
        },
        {
          chu: 'Số hỗ trợ 09xx xxx 204 là di động chứ không phải máy bàn',
          sao: ['Tổ xe điện chạy ngoài đường chứ ôm máy bàn sao kịp.', 'Dùng số di động là bình thường. Đọc từ phải sang trái cái địa chỉ trang quy định đi.']
        },
        {
          chu: 'Trang quy định thực chất thuộc tên miền ve-xe.example',
          dung: '<b>Chuẩn mắt cáo.</b> Đọc từ phải sang: nhà thật là <b>ve-xe.example</b>. Khúc daihocfpt phía trước ai gõ ghép vào cũng được.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cậu giơ máy quét thử xem nó dẫn đi đâu. Bạn năm nhất bên cạnh thấy ổ khóa xanh liền tin.',
      hoi: 'Chỉ ra lý do trang này vẫn giả dù hiện đủ ổ khóa.',
      man: {
        loai: 'web',
        url: 've-xe.example/nop-phi',
        khoa: true,
        tieu: 'CỔNG THU PHÍ XE ĐIỆN ĐH FPT',
        than: 'Mức thu: 10.000đ/lượt. Nhập tài khoản và mật khẩu ngân hàng để trừ tự động, miễn phí 7 ngày tiếp theo.',
        nut: 'Đăng nhập ngân hàng'
      },
      ds: [
        {
          chu: 'Thanh địa chỉ thiếu ổ khóa nên dữ liệu gửi đi sẽ lộ hết',
          sao: ['Cậu nhìn nhầm thanh địa chỉ rồi, ổ khóa lù lù kia kìa.', 'Trên màn hình trang này CÓ ổ khóa. Vấn đề nằm ở ý nghĩa của ổ khóa và tên miền kia.']
        },
        {
          chu: 'Ổ khóa chỉ mã hóa đường truyền, ve-xe.example vẫn là trang giả',
          dung: '<b>Chính xác.</b> Kẻ lừa cũng bật ổ khóa miễn phí được. Đường truyền có khóa kín tới đâu mà gửi thẳng vào túi kẻ gian thì vẫn mất.'
        },
        {
          chu: 'Trang này đúng của trường nhưng ghi sai mức thu thành 10.000đ',
          sao: ['Chưa xem chủ nhà đã nhận họ hàng rồi.', 'Trường cậu dùng daihocfpt.example. Nhìn lại tên miền trên thanh địa chỉ đi.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Gỡ tờ giấy thấy biển gốc "XE MIỄN PHÍ". Nhưng bạn năm nhất đứng cạnh lỡ gõ mật khẩu rồi!',
      hoi: 'Đọc đoạn nhắn của số hỗ trợ rồi khuyên bạn ấy làm gì ngay?',
      man: {
        loai: 'chat',
        ten: 'Hỗ trợ 09xx xxx 204',
        phu: 'Vừa nhắn cho bạn năm nhất',
        tin: [
          ['toi', 'Anh ơi em lỡ gõ mật khẩu ngân hàng ở ve-xe.example, chưa gõ OTP!'],
          ['ho', 'Bình tĩnh, đọc anh 6 số OTP xác nhận để hệ thống kịp hủy lệnh 10k.'],
          ['ho', 'Anh là sinh viên K18 trực bến Alpha, làm nhanh kẻo bị trừ tiền oan.'],
          ['ho', 'Nhanh em nhé, bác lái xe điện đang đi ra cổng phụ nhìn sang anh kìa.']
        ]
      },
      ds: [
        {
          chu: 'Cấm đưa OTP, mở ứng dụng ngân hàng thật đổi mật khẩu ngay',
          dung: '<b>Chuẩn bài cứu nguy.</b> Mật khẩu đã lộ nên phải đổi ngay, cấm đưa OTP. Còn tay "K18" ngồi cổng phụ vừa bị bác lái xe đuổi chạy rớt cả dép.'
        },
        {
          chu: 'Tắt web là xong, chưa gửi OTP thì mật khẩu còn nguyên',
          sao: ['Cậu để trộm cầm sẵn chìa cửa ngoài mà ngủ ngon thế à?', 'Đọc dòng đầu của bạn ấy: mật khẩu đã gõ vào trang giả rồi, chỉ còn mỗi lớp OTP chặn thôi.']
        },
        {
          chu: 'Đọc 6 số OTP cho anh K18 kia để kịp bấm hủy lệnh trừ 10.000đ',
          sao: ['Đưa OTP xong không mất 10k đâu, bay sạch cả ví luôn.', 'Không có hệ thống ngân hàng nào đòi đọc mã OTP cho người lạ để "hủy lệnh" cả.']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'khoa', b: 'QR dán đè và cái bẫy ổ khóa xanh', p: 'Đọc tên miền từ phải sang trái; ổ khóa chỉ mã hóa đường truyền, không bảo kê trang <b>ve-xe.example</b> là thật.' }
  ]
},

v_toroi: {
  ten: 'Tờ rơi ở cột căng tin',
  khen: 'Tỉnh như sáo. Kèo việc nhẹ lương cao gặp cậu chỉ có nước dẹp tiệm sớm.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Đi ăn trưa ngang căng tin, thấy tờ rơi hứa trả 400 nghìn mỗi tối dán ngay cột lớn.',
      hoi: 'Chi tiết nào trên tờ rơi tố cáo đây là kèo lừa chốt đơn?',
      man: {
        loai: 'giay',
        tieu: 'VIỆC NHẸ LƯƠNG CAO - CHỐT ĐƠN TẠI NHÀ',
        than: 'Làm 30 phút tối, nhận 400.000đ/ngày. Cọc 200.000đ giữ suất, hoàn 250.000đ sau đơn đầu. Đăng ký: vieclam-fpt.example',
        cuoi: 'Liên hệ chị Linh tuyển dụng: 09xx xxx 719. Không cần kinh nghiệm.'
      },
      ds: [
        {
          chu: 'Bắt cọc 200.000đ hứa hoàn lời qua vieclam-fpt.example',
          dung: '<b>Bắt đúng mạch.</b> Việc thật trả lương cho cậu, không bắt cậu nạp tiền để làm nhiệm vụ, lại còn mượn chữ fpt lập miền ngoài.'
        },
        {
          chu: 'Làm 30 phút buổi tối, việc thật lúc nào cũng bắt đủ 8 tiếng',
          sao: ['Làm thêm 8 tiếng một ngày thì cậu chỉ còn nước học lại.', 'Việc bán thời gian làm ít giờ là có thật. Đọc kỹ phần điều kiện nhận suất và đường dẫn đăng ký.']
        },
        {
          chu: 'Dán giấy ở căng tin, nơi tử tế chỉ tuyển qua web',
          sao: ['Quán cơm cổng trường dán giấy tuyển người đầy ra đấy thôi.', 'Hình thức tờ rơi không đủ kết tội. Đọc kỹ điều kiện "cọc" và địa chỉ đăng ký trên giấy.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Bên kia gửi tệp cài đặt ngoài chợ ứng dụng. Ta mở thử bảng xin quyền lên cho cậu soi.',
      hoi: 'Hai quyền nào giúp nó đọc trộm mã OTP và tự bấm thay cậu?',
      man: {
        loai: 'quyen',
        app: 'ChotDonNhanh.apk',
        ta: 'Tệp cài ngoài chợ ứng dụng để bấm nhận đơn mẫu',
        xin: [
          'Thông báo',
          'Quyền Trợ năng (đọc màn hình, bấm thay)',
          'Đọc tin nhắn SMS',
          'Danh bạ điện thoại',
          'Bộ nhớ ảnh'
        ]
      },
      ds: [
        {
          chu: 'Thông báo và Bộ nhớ ảnh',
          sao: ['Ảnh chụp bảng điểm của cậu nó lấy làm gì, đem đi khoe hộ à?', 'Hai quyền này không giúp nó đọc tin nhắn OTP hay tự bấm nút trên màn hình đâu.']
        },
        {
          chu: 'Quyền Trợ năng và Đọc tin nhắn SMS',
          dung: '<b>Trúng phóc.</b> Đọc SMS để chộp mã OTP, còn Quyền Trợ năng cho phép ứng dụng nhìn màn hình và bấm chuyển tiền thay cậu luôn.'
        },
        {
          chu: 'Danh bạ điện thoại và Bộ nhớ ảnh để tự mở ngân hàng',
          sao: ['Danh bạ chỉ để gọi đòi nợ hộ, chưa bấm nút thay được.', 'Đọc lại phần giải thích trong ngoặc ở danh sách quyền kia, có hai quyền nguy hiểm trực tiếp.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Một bạn cùng bàn lỡ nạp 200k và vừa nhận thật 250k! Bạn ấy định nạp tiếp đơn VIP 5 triệu.',
      hoi: 'Đọc đoạn nhắn của chị Linh, cậu kết luận kèo này ra sao?',
      man: {
        loai: 'chat',
        ten: 'Chị Linh tuyển dụng',
        phu: 'Vừa chuyển 250.000đ cho bạn kia',
        tin: [
          ['ho', 'Em thấy chưa, nạp 200k nhận về 250k sau 5 phút, uy tín 100%!'],
          ['ho', 'Giờ mở đơn VIP 5 triệu, hoàn 6 triệu. Chuyển luôn kẻo mất suất!'],
          ['toi', 'Em lấy 50k lời rồi dừng ngang đi ăn phở được không chị?'],
          ['ho', 'Không nạp đơn VIP là khóa tài khoản, còn báo nhà trường phạt đấy!']
        ]
      },
      ds: [
        {
          chu: 'Đã trả 250k thật rồi nên đơn 5 triệu sau chắc chắn cũng về',
          sao: ['Cá cắn câu bao giờ cũng thấy miếng mồi đầu thơm phức.', 'Trả lãi nhỏ ở lượt đầu là chiêu quen để tạo lòng tin. Nhìn cái mức tiền nhảy vọt lên 5 triệu kìa.']
        },
        {
          chu: 'Nạp nốt 5 triệu cho xong lượt rồi rút sạch vốn lẫn lời về',
          sao: ['Nạp xong đơn 5 triệu sẽ đẻ ra đơn siêu VIP 20 triệu ngay.', 'Khi đã lên mức tiền lớn, chúng sẽ viện đủ lỗi hệ thống để cậu không bao giờ rút ra được.']
        },
        {
          chu: 'Thả 50k làm mồi câu 5 triệu, dọa báo trường chỉ là hù suông',
          dung: '<b>Đọc vị chuẩn luôn.</b> Bạn kia nghe lời cậu rút êm, mang 50 nghìn đi ăn phở. Còn xấp tờ rơi ngoài căng tin vừa bị cô bán cơm gỡ sạch đem lót rổ rau.'
        }
      ]
    }
  ],
  ket: [
    { hinh: 'dt', b: 'Mồi chốt đơn và tệp cài ngoài đòi quá quyền', p: 'Trả lời nhỏ ở đơn đầu là mồi câu tiền lớn; tránh cài tệp ngoài chợ xin <b>Quyền Trợ năng</b> và <b>Đọc SMS</b>.' }
  ]
},

v_maytv: {
  ten: 'Máy thư viện chậm như rùa',
  khen: 'Soi ra tận gốc mà không bắt oan nhân viên Windows. Thư viện Delta nợ cậu một lời cảm ơn.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Máy bàn TV-04 ở thư viện Delta chỉ mở slide mà quạt kêu như máy cắt cỏ. Ta mở cây tiến trình.',
      hoi: 'Nhìn kỹ cây tiến trình, đứa nào đang bất thường nhất?',
      man: {
        loai: 'cay',
        nut: [
          [0, 'explorer.exe', 'màn hình Windows, 1% CPU'],
          [1, 'chrome.exe', 'mở 3 tab slide bài giảng, 5% CPU'],
          [0, 'services.exe', 'dịch vụ hệ thống, 1% CPU'],
          [1, 'svchost.exe', 'C:\\Windows\\System32, 2% CPU'],
          [0, 'wscript.exe', 'chạy kịch bản lúc đăng nhập'],
          [1, 'winupdate_hl.exe', 'C:\\Users\\Public\\Fonts, 89% CPU']
        ]
      },
      ds: [
        {
          chu: 'svchost.exe, vì tên này lúc nào cũng là kẻ giả mạo Windows',
          sao: ['Oan cho nhân viên gương mẫu, thẻ còn đeo ngay ngắn kia kìa.', 'Nhìn đường dẫn và cha nó: svchost.exe này chạy từ services.exe trong System32, hoàn toàn bình thường.']
        },
        {
          chu: 'chrome.exe, vì trình duyệt luôn là thứ làm chậm máy thư viện',
          sao: ['Chrome hay ăn RAM thật, nhưng hôm nay nó ngồi ngoan lắm.', 'Nhìn phần trăm CPU từng dòng đi, Chrome mới tốn có 5% thôi.']
        },
        {
          chu: 'winupdate_hl.exe trốn ở thư mục Public, ngốn 89% CPU',
          dung: '<b>Bắt tận tay!</b> Cập nhật Windows thật không chui vào thư mục Public\\Fonts, càng không do wscript.exe gọi lên để ăn 89% CPU.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Ta moi dòng lệnh khởi chạy của winupdate_hl.exe ra xem nó đang bắt máy TV-04 làm trò gì.',
      hoi: 'Đọc các tham số dòng lệnh, chương trình này đang làm gì?',
      man: {
        loai: 'lenh',
        dong: [
          '> xem-lenh winupdate_hl.exe',
          'Duong dan: C:\\Users\\Public\\Fonts\\winupdate_hl.exe',
          'Tham so: -pool 198.51.100.44:3333 -luong 6',
          'Vi nhan: XMR_hoa_lac_09',
          'Tu chay: Task Scheduler moi khi dang nhap',
          'Nguon cai: chay "Xem_Phim_4K.exe" ngay 02/10'
        ]
      },
      ds: [
        {
          chu: 'Đào tiền ảo lén rồi gửi về địa chỉ 198.51.100.44',
          dung: '<b>Đúng y boong.</b> Tham số -pool, chia 6 luồng tính toán và ví nhận tiền ảo XMR lộ rõ mồn một. Máy thư viện bị biến thành cu li đào tiền ảo.'
        },
        {
          chu: 'Cập nhật bản vá Windows qua cổng 3333',
          sao: ['Windows cập nhật mà đòi ví tiền ảo XMR thì hơi lạ đấy.', 'Đọc kỹ dòng Tham so và dòng Vi nhan ngay phía dưới đi cậu.']
        },
        {
          chu: 'Nén bộ phim 4K từ hôm 02/10 để lần sau mở xem đỡ giật',
          sao: ['Nén phim cả chục ngày chưa xong thì chắc phim dài nghìn tập.', 'Xem_Phim_4K.exe chỉ là cái vỏ lừa bấm cài đặt. Soi dòng -pool và Vi nhan kia kìa.']
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Soi thêm sổ thống kê: máy gồng mười mấy ngày mới đào được 900 đồng, chưa đủ mua nổi gói tăm!',
      hoi: 'Nhận định sau đúng hay sai?',
      nhan: [['SAI', 'chưa tới đâu'], ['ĐÚNG', 'làm cho dứt']],
      la: 'phai',
      chu: 'Dù chỉ đào được 900 đồng, vẫn phải nhờ kỹ thuật gỡ tác vụ tự khởi động thay vì chỉ bấm tắt tiến trình.',
      nguon: 'Lời nhắn gửi phòng máy Delta',
      dung: '<b>Đúng.</b> Tắt tay một lần thì hôm sau tác vụ tự chạy lại gọi nó dậy. Chủ USB xem phim lậu hôm 02/10 chắc cũng bỏ về sớm vì máy giật tung nóc.',
      sao: ['Cậu định nuôi nó thêm ba tuần cho đủ tiền mua kẹo cao su à?', 'Ở màn trước có dòng lịch tự chạy khi đăng nhập. Chỉ tắt tiến trình một lần là chưa hết gốc.']
    }
  ],
  ket: [
    { hinh: 'pc', b: 'Đừng chỉ nhìn tên, hãy soi đường dẫn', p: 'Kiểm vị trí tệp và tiến trình cha để phát hiện mã đào tiền ảo, đồng thời gỡ cả <b>lịch tự chạy</b> cho sạch.' }
  ]
},

v_manhinh: {
  ten: 'Màn hình sảnh Beta bật game đêm',
  khen: 'Phá án gọn ơ, giải oan luôn cho lời đồn sảnh Beta có ma lúc nửa đêm.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Nửa đêm mà màn hình lịch thi ở sảnh tòa Beta tự mở trò chơi. Ta chụp cây tiến trình lúc 00:10.',
      hoi: 'Nhìn thứ bậc cha con, trò CoCaro_Pro.exe được mở kiểu gì?',
      man: {
        loai: 'cay',
        nut: [
          [0, 'explorer.exe', 'màn hình chính, chạy từ 07:00'],
          [1, 'SlideThongBao.exe', 'chiếu lịch thi, bị thu nhỏ 00:05'],
          [0, 'TeamDeskSvc.exe', 'dịch vụ điều khiển máy từ xa'],
          [1, 'TeamDeskUI.exe', 'phiên nối từ 10.8.0.47 lúc 00:04'],
          [2, 'CoCaro_Pro.exe', 'mở lúc 00:05, phóng toàn màn hình']
        ]
      },
      ds: [
        {
          chu: 'Do SlideThongBao.exe bị lỗi giờ nên tự nhảy sang trò chơi',
          sao: ['Phần mềm lịch thi có sẵn cờ ca rô thì sinh viên mừng quá.', 'Nhìn bậc thụt vào của cây tiến trình: CoCaro_Pro.exe nằm dưới nhánh nào?']
        },
        {
          chu: 'Mở qua phiên điều khiển từ xa TeamDeskUI.exe lúc 00:04',
          dung: '<b>Chuẩn nhánh rồi.</b> CoCaro_Pro.exe là con trực tiếp của TeamDeskUI.exe, vừa mở xong một phút sau khi có phiên nối từ 10.8.0.47.'
        },
        {
          chu: 'Có người đứng ngay sảnh Beta bấm chuột mở từ explorer.exe',
          sao: ['Đứng sảnh 85 inch đánh cờ một mình giữa đêm thì hơi rợn đấy.', 'Nếu bấm trực tiếp trên màn hình chính, tiến trình cha sẽ là explorer.exe chứ không nằm dưới TeamDeskUI.exe.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Sảnh đồn ầm lên là tin tặc nước ngoài chiếm màn hình trường. Ta tra sâu phiên 00:04 xem sao.',
      hoi: 'Đọc kết quả kiểm tra, tin tặc ngoài Internet đã vào đúng không?',
      man: {
        loai: 'lenh',
        dong: [
          '> xem-phien TeamDeskSvc 00:04',
          'Dia chi nguon: 10.8.0.47 (mang noi bo toa Beta)',
          'Xac thuc: mat khau "beta2026", vao khong can duyet',
          'May nguon: PC-KYTHUAT-B1 (phong truc tang 1)',
          'Lich su 17:30: may nay vua cap nhat lich thi'
        ]
      },
      ds: [
        {
          chu: 'Đúng, vì phần mềm điều khiển từ xa chỉ chạy qua Internet',
          sao: ['Ngồi cùng tòa nhà vẫn điều khiển trong mạng nội bộ ngon ơ.', 'Đọc dòng Dia chi nguon và May nguon xem 10.8.0.47 nằm ở đâu.']
        },
        {
          chu: 'Đúng, vì mật khẩu "beta2026" đã bị phát tán ra ngoài trường',
          sao: ['Nhảy cóc tới kết luận rồi, có dòng nào bảo lộ ra ngoài đâu.', 'Soi lại địa chỉ 10.8.0.47 và tên máy PC-KYTHUAT-B1 đi cậu.']
        },
        {
          chu: 'Chưa chắc từ ngoài, vì 10.8.0.47 là máy nội bộ phòng kỹ thuật',
          dung: '<b>Tỉnh táo đấy.</b> Dải 10.8.0.x là mạng trong nhà trường, máy nguồn còn chính là máy chiều nay vừa lên lịch thi cho màn hình này.'
        }
      ]
    },
    {
      kieu: 'menhde',
      ke: 'Hóa ra anh trực kỹ thuật đêm đánh cờ ca rô, quên tắt cửa sổ điều khiển TV sảnh Beta!',
      hoi: 'Đề xuất chốt hạ dưới đây đúng hay sai?',
      nhan: [['SAI', 'lại hở sườn'], ['ĐÚNG', 'xong chuyện']],
      la: 'trai',
      chu: 'Vì là anh kỹ thuật bấm nhầm, chỉ cần nhắc anh thoát cửa sổ, giữ nguyên mật khẩu "beta2026" cho tiện.',
      nguon: 'Đề xuất cho đỡ tốn công cài lại',
      dung: '<b>Sai.</b> Mật khẩu yếu lại bật vào không cần duyệt thì mai người khác trong mạng cũng chiếu được. Anh kỹ thuật đỏ mặt, tắt vội ván cờ đang thua dở.',
      sao: ['Cậu tính mở giải cờ ca rô 85 inch toàn tòa Beta à?', 'Hôm nay là anh kỹ thuật bấm nhầm, nhưng mật khẩu dễ đoán và chế độ tự vào vẫn là lỗ hổng thật.']
    }
  ],
  ket: [
    { hinh: 'laptop', b: 'Soi tiến trình cha con và quyền từ xa', p: 'Nhìn nhánh cha con để biết lệnh đến từ phiên điều khiển từ xa; tắt <b>tự vào không cần duyệt</b> và bỏ mật khẩu yếu.' }
  ]
},

v_usbroi: {
  ten: 'USB rơi bên bờ hồ',
  khen: 'Vững tay trước chữ "ĐỀ THI FE". Cả khóa chắc chỉ lác đác vài đứa tỉnh được như cậu.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Nhặt được USB ở bờ hồ dán chữ "ĐỀ THI FE, ĐỪNG MỞ". Ta cắm vào máy thử không mạng để soi.',
      hoi: 'Tệp nào trong USB đang giả làm đề thi nhưng thật ra là tệp chạy?',
      man: {
        loai: 'lenh',
        dong: [
          '> dir E:\\ (may thu cach ly, tat mang)',
          'De_Thi_FE_2026.pdf.exe      384 KB  Ung dung',
          'Huong_Dan_On.pdf             42 KB  Tep PDF',
          'Lich_Thi_Mau.jpg            118 KB  Anh JPEG',
          'Ghi_Chu_Nhat_Duoc.txt         1 KB  Van ban'
        ]
      },
      ds: [
        {
          chu: 'De_Thi_FE_2026.pdf.exe, vì đuôi thật đứng cuối là .exe',
          dung: '<b>Mắt tinh đấy.</b> Chữ .pdf đứng giữa chỉ để đánh lừa mắt, nhất là trên máy mặc định ẩn phần đuôi .exe cuối cùng.'
        },
        {
          chu: 'Huong_Dan_On.pdf, vì 42 KB quá nhẹ để chứa đề thi',
          sao: ['Đề vài trang chữ thì 42 KB là thường, có nhét phim đâu.', 'Nhìn kỹ phần đuôi và cột phân loại ở bên phải từng tệp đi cậu.']
        },
        {
          chu: 'Lich_Thi_Mau.jpg, vì ảnh 118 KB là dấu hiệu chứa mã tự chạy',
          sao: ['Ảnh chụp màn hình bình thường còn nặng gấp mấy lần thế.', 'Tìm tệp có đuôi cuối cùng là tệp thực thi (ứng dụng) trong danh sách kia kìa.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Không chạy tệp .exe. Ta tính vân tay tệp (mã băm SHA-256) rồi mang dãy chữ sang máy khác tra.',
      hoi: 'So kỹ toàn bộ dãy mã băm, tệp trong USB khớp với mẫu nào?',
      man: {
        loai: 'lenh',
        dong: [
          '> bam-sha256 E:\\De_Thi_FE_2026.pdf.exe',
          'Tep trong USB:    6b4f21a9...44c8d10a',
          'Mau A (ma doc):   6b4f8c03...99f0e21b',
          'Mau B (bai test): 6b4f21a9...44c8d10a',
          'Quet virus:       0/72 may bao doc'
        ]
      },
      ds: [
        {
          chu: 'Khớp Mẫu A, vì bốn ký tự đầu 6b4f giống hệt nhau',
          sao: ['Đọc lướt bốn chữ đầu là kiểu đọc đề xong ra cửa mới tiếc.', 'Mã băm phải khớp trọn cả dãy. So kỹ đoạn giữa và đoạn đuôi của ba dòng kia đi.']
        },
        {
          chu: 'Khớp Mẫu B, trùng khớp trọn vẹn cả đoạn đầu lẫn đoạn đuôi',
          dung: '<b>Chuẩn từng ký tự.</b> So vân tay tệp là phải so cả dãy, nhìn lướt mấy chữ đầu rất dễ bắt oan hoặc bỏ lọt.'
        },
        {
          chu: 'Không khớp mẫu nào, vì 0/72 máy quét virus báo có độc',
          sao: ['Cậu đang trộn số máy quét virus với việc so mã băm rồi.', '0/72 là kết quả quét độc, không nói hai mã băm có bằng nhau hay không. So lại ba dãy chữ đi.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Mở tệp văn bản thuần Ghi_Chu_Nhat_Duoc.txt trên máy cách ly ra đọc, cậu chuẩn bị bật cười đi.',
      hoi: 'Hóa ra là USB diễn tập vô hại. Lần sau nhặt USB ở sân cậu làm sao?',
      man: {
        loai: 'giay',
        tieu: 'CHÚC MỪNG DÍNH BẪY DIỄN TẬP AN TOÀN MẠNG!',
        than: 'Nhóm 4 lớp ATTT thả 5 USB mồi quanh bờ hồ làm bài tập. Tệp .exe chỉ bật hộp chữ "Lêu lêu" và đếm số người cắm thử.',
        cuoi: 'Thống kê sáng nay: đã có 11 sinh viên dính bẫy. Cậu thoát!'
      },
      ds: [
        {
          chu: 'Xóa bớt chữ .exe ở cuối tên tệp rồi mở như PDF bình thường',
          sao: ['Đội mũ bảo hiểm cho con hổ thì nó vẫn là con hổ thôi.', 'Đổi tên tệp không hề đổi nội dung bên trong nó. Với USB lạ, nguyên tắc đầu tiên là gì?']
        },
        {
          chu: 'Cắm thử vào máy mình xem có phải khóa dưới đang làm bài tập',
          sao: ['Khóa dưới diễn một lần, kẻ gian diễn thật một lần là toang.', 'Cậu đâu thể biết trước USB nhặt được là đồ diễn tập hay mã độc thật.']
        },
        {
          chu: 'Vẫn không cắm vào máy cá nhân, mang giao lại phòng quản lý',
          dung: '<b>Tỉnh đòn đấy!</b> Hôm nay là hộp chữ "Lêu lêu" của nhóm 4, mai gặp mã độc thật thì hết cười. Còn 11 bạn dính bẫy sáng nay chắc đang ngượng chín mặt.'
        }
      ]
    }
  ],
  ket: [
    { hinh: 'usb', b: 'USB nhặt được và đuôi tệp ngụy trang', p: 'Không cắm USB lạ vào máy cá nhân; cảnh giác đuôi kép <b>.pdf.exe</b> và luôn so trọn dãy mã băm.' }
  ]
},

v_decuong: {
  ten: 'Ba bản đề cương ở phố Hàng Cóc',
  khen: 'Không nhầm bản nào. Cậu mà đi thi mang được cái đầu tỉnh thế này thì qua môn chắc.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Tiệm in phố Hàng Cóc có ba tệp đề cương trùng môn. Ta lấy vân tay (mã băm) cả ba so với LMS.',
      hoi: 'Tệp nào ở tiệm in đúng y nguyên bản thầy đăng trên LMS trường?',
      man: {
        loai: 'lenh',
        dong: [
          'Ma goc tren LMS:       4c9e81a0...f31d7b20',
          '1) DeCuong_Final.pdf   9f10b7c2...1e8a40d5',
          '2) DeCuong_MoiNhat.pdf 8a12cc04...901e5a11',
          '3) nhap_in_thu.pdf     4c9e81a0...f31d7b20',
          'Ghi chu: tep 1 va 2 co ngay sua moi hon tep 3'
        ]
      },
      ds: [
        {
          chu: 'Tệp 1 DeCuong_Final.pdf, vì tên Final là bản chốt',
          sao: ['Sinh viên đặt tên Final, Final2 rồi vẫn sửa tiếp đầy ra.', 'Tên tệp ai sửa cũng được. So dãy mã băm của từng tệp với dòng LMS ở trên cùng đi.']
        },
        {
          chu: 'Tệp 3 nhap_in_thu.pdf, tên cũ nhưng khớp trọn mã băm LMS',
          dung: '<b>Chuẩn xác.</b> Cô chủ tiệm đổi tên tệp cho dễ nhớ thôi. Đổi tên không làm đổi nội dung, nên vân tay tệp vẫn khớp 100% với bản LMS.'
        },
        {
          chu: 'Tệp 2 DeCuong_MoiNhat.pdf, vì ngày sửa mới nhất trong ba tệp',
          sao: ['Mới nhất cũng có thể là mới bị ai sửa bậy nhất.', 'Ngày sửa và tên tệp không bảo chứng bản gốc. Tìm tệp có mã băm trùng với LMS.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cô tiệm in bảo tệp 2 lấy từ trang chia sẻ ngoài, có ghi sẵn mã băm để sinh viên tự kiểm.',
      hoi: 'Tệp 2 khớp 100% với mã trên trang này. Sao cậu vẫn chưa tin?',
      man: {
        loai: 'web',
        url: 'tailieu-nhanh.example/de-cuong-fe',
        khoa: true,
        tieu: 'ĐỀ CƯƠNG FE MỚI NHẤT (ĐÃ KIỂM MÃ)',
        than: 'Tải DeCuong_MoiNhat.pdf. Mã SHA-256 kiểm chứng: 8a12cc04...901e5a11. Băm ra khớp là đúng bản thầy gửi!',
        nut: 'Tải bản mới nhất'
      },
      ds: [
        {
          chu: 'Ai đăng tệp sửa cũng tự ghi mã băm của chính tệp đó lên trang',
          dung: '<b>Rất tỉnh.</b> Khớp mã chỉ chứng minh tệp khớp với dãy chữ bên cạnh. Muốn tin bản gốc, phải lấy mã từ nguồn chính thức như LMS trường.'
        },
        {
          chu: 'Mã băm tệp PDF của trường bắt buộc phải bắt đầu bằng số 4',
          sao: ['Nếu thế thì mã băm có thêm chức năng xem phong thủy rồi.', 'Mã băm trông ngẫu nhiên, không có quy định chữ đầu. Nghĩ xem mã kiểm chứng kia do ai viết ra.']
        },
        {
          chu: 'Trang này bật ổ khóa xanh nên mã băm chỉ dùng cho bản cũ',
          sao: ['Ổ khóa xanh chẳng liên quan gì tới cũ hay mới của đề cương.', 'Vấn đề là cả tệp lẫn mã băm đều nằm trên cùng một trang lạ tailieu-nhanh.example.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Tò mò mở trang cuối tệp 1 DeCuong_Final.pdf xem ai sửa mà lệch mã băm khỏi LMS.',
      hoi: 'Bạn kia chỉ thêm đúng một câu đùa. Mã băm tệp 1 thay đổi thế nào?',
      man: {
        loai: 'giay',
        tieu: 'TRANG 14 - DECUONG_FINAL.PDF',
        than: 'Câu 28: Cổng mặc định HTTPS là 443. (Nhắn từ Nam bàn cuối: Ai in bản này nhớ mua Nam ly trà sữa ít đá, không là thi trúng câu này!)',
        cuoi: 'Sửa lúc 21:40 tại máy số 2 tiệm in, đổi tên Final cho oai.'
      },
      ds: [
        {
          chu: 'Giữ nguyên như cũ vì phần câu hỏi ôn thi không bị sửa',
          sao: ['Máy băm cả tệp chứ có lọc riêng câu xin trà sữa ra đâu.', 'Nhìn lại màn 1: mã của tệp 1 có còn giống bản LMS chút nào không?']
        },
        {
          chu: 'Chỉ đổi vài ký tự ở đoạn cuối vì câu đùa nằm tận trang 14',
          sao: ['Nghe xuôi tai đấy, nhưng mã băm không chạy kiểu cắt khúc.', 'So lại dãy 9f10b7c2... của tệp 1 với 4c9e81a0... của bản gốc LMS xem.']
        },
        {
          chu: 'Đổi sạch cả dãy, nhìn không còn họ hàng gì với bản gốc LMS',
          dung: '<b>Đổi sạch không chừa một chữ.</b> Chỉ thêm câu đòi trà sữa mà vân tay tệp đã khác hẳn. Nhờ so mã băm mà cả lớp khỏi in nhầm lời nhắn của ông Nam.'
        }
      ]
    }
  ],
  ket: [
    { hinh: 'van', b: 'Mã băm đổi sạch dù chỉ thêm một câu', p: 'Đổi tên không đổi mã băm, sửa một chữ là đổi hết; luôn lấy mã gốc từ kênh chính thức như <b>LMS trường</b>.' }
  ]
},

v_wifigia: {
  ten: 'Wi-Fi lạ bên bờ hồ',
  khen: 'Không dính bẫy Wi-Fi miễn phí. Tiện thể cậu vừa đi dạo bờ hồ có ích nhất tuần.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Ngồi ghế đá bờ hồ mở danh sách Wi-Fi, thấy bốn mạng hiện lên như thế này.',
      hoi: 'Mạng nào đáng nghi là trạm phát giả dựng ngay sát bờ hồ?',
      man: {
        loai: 'wifi',
        ds: [
          { ten: 'FPTU_Student', khoa: true, vach: 2 },
          { ten: 'FPTU_Staff', khoa: true, vach: 2 },
          { ten: 'FPTU_Free_5G', khoa: false, vach: 4 },
          { ten: 'TraDa_BoHo', khoa: true, vach: 1 }
        ]
      },
      ds: [
        {
          chu: 'FPTU_Free_5G, không khóa mà sóng mạnh vượt xa mạng trường',
          dung: '<b>Đúng đích.</b> Hai mạng thật của trường đều có khóa và ra tới hồ chỉ còn hai vạch. Tự dưng mọc ra mạng miễn phí căng đét 4 vạch là quá lộ.'
        },
        {
          chu: 'TraDa_BoHo, vì chỉ có một vạch sóng nên chắc chắn bị nghe lén',
          sao: ['Một vạch chỉ là cục phát quán trà đá đặt hơi xa ghế cậu.', 'Mạng yếu chưa phải mạng giả. So sánh cột ổ khóa và số vạch sóng giữa các mạng mang tên trường xem.']
        },
        {
          chu: 'FPTU_Student, vì sóng hai vạch nên đang bị giả mạo',
          sao: ['Ngồi xa tòa nhà thì sóng yếu đi là chuyện vật lý thôi mà.', 'Mạng trường vẫn có ổ khóa. So sánh nó với cái mạng 4 vạch mở toang kia xem.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cậu dùng máy thử trống nối vào FPTU_Free_5G. Trang đăng nhập bật ngay lên như thế này.',
      hoi: 'Chi tiết nào phơi bày rõ nhất đây là trang câu tài khoản?',
      man: {
        loai: 'web',
        url: '192.168.1.1/dang-nhap-fpt',
        khoa: false,
        tieu: 'KÍCH HOẠT WI-FI MIỄN PHÍ 5G',
        than: 'Nhập mail @daihocfpt.example, mật khẩu mail và mã xác minh 2 bước để xác thực sinh viên và lướt tốc độ cao.',
        nut: 'Đăng nhập nhận 5G'
      },
      ds: [
        {
          chu: 'Địa chỉ 192.168.1.1 là máy chủ nước ngoài nên không thể tin',
          sao: ['Cậu vừa trục xuất cục Wi-Fi trong nhà ra nước ngoài rồi.', '192.168.1.x là địa chỉ mạng cục bộ trong nhà. Đọc kỹ những thứ trang này đang đòi cậu gõ vào.']
        },
        {
          chu: 'Trang hiện tiếng Việt, còn cổng Wi-Fi trường chỉ có tiếng Anh',
          sao: ['Trường Việt Nam viết tiếng Việt thì có tội tình gì đâu.', 'Ngôn ngữ không phải dấu hiệu lừa. Xem trang này đòi những thông tin nhạy cảm nào kìa.']
        },
        {
          chu: 'Đòi mật khẩu mail và mã xác minh 2 bước chỉ để vào Wi-Fi',
          dung: '<b>Lộ nguyên hình.</b> Cổng Wi-Fi tử tế không bao giờ đòi mật khẩu hộp thư cùng mã xác minh 2 bước của cậu, nhất là trên trang không khóa.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Ta bật máy đo sóng (số dBm càng gần 0 sóng càng mạnh) đi dọc bờ hồ tìm trạm phát.',
      hoi: 'Đọc số đo dBm, nguồn phát FPTU_Free_5G đang nằm sát chỗ nào?',
      man: {
        loai: 'lenh',
        dong: [
          '> do-song "FPTU_Free_5G" quanh bo ho',
          'Ghe da so 1 (gan Alpha):  -74 dBm',
          'Cau go ra Dao Coc:        -61 dBm',
          'Ghe da so 4 (goc cay si): -28 dBm',
          'Thiet bi: DienThoai_Phat4G (chua bat 4G)'
        ]
      },
      ds: [
        {
          chu: 'Ghế đá số 1, vì trị số 74 là lớn nhất trong ba chỗ đo được',
          sao: ['Quên dấu trừ rồi, thầy toán thấy là mời cậu lên bảng ngay.', 'Là số âm: -74 nằm xa 0 hơn nhiều so với -28. Tìm số càng gần 0 càng mạnh.']
        },
        {
          chu: 'Ghế đá số 4, vì -28 dBm gần 0 nhất nên sóng mạnh nhất',
          dung: '<b>Ghế đá số 4!</b> Tới nơi thấy kẻ lập trạm ngủ gật quên bật 4G, còn đang bị hai con ngỗng vây kín vì tưởng cục sạc dự phòng của hắn là bánh mì.'
        },
        {
          chu: 'Cầu gỗ ra Đảo Cóc, vì -61 dBm nằm đúng trung bình ba điểm',
          sao: ['Bắt nguồn phát sóng chứ có tính điểm trung bình học kỳ đâu.', 'Càng đứng gần nguồn phát, cường độ sóng càng mạnh (số dBm càng gần 0).']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'nha', b: 'Trạm Wi-Fi giả và trang câu mật khẩu', p: 'Cảnh giác mạng miễn phí không khóa mượn tên trường, nhất là khi trang đăng nhập đòi <b>mật khẩu mail và mã 2 bước</b>.' }
  ]
},

v_camera: {
  ten: 'Camera ký túc xá gọi ra ngoài',
  khen: 'Truy vết gọn gàng. Hành lang Dom B từ nay hết làm phim truyền hình miễn phí rồi.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Quản lý Dom B nhờ soi nhật ký cục mạng tầng 2. Đêm nào cũng có thiết bị gửi dữ liệu ra ngoài.',
      hoi: 'Máy nào đang đều đặn gửi lượng dữ liệu lớn tới một địa chỉ lạ?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký mạng Dom B tầng 2 (đêm qua)',
        dong: [
          '22:15 192.168.1.14 -> 198.51.100.9:443 (2 MB)',
          '23:00 192.168.1.50 -> 203.0.113.45:554 (14 MB)',
          '23:30 192.168.1.50 -> 203.0.113.45:554 (14 MB)',
          '00:00 192.168.1.50 -> 203.0.113.45:554 (14 MB)',
          '00:12 192.168.1.22 -> 192.0.2.15:443 (120 KB)',
          '00:30 192.168.1.50 -> 203.0.113.45:554 (14 MB)'
        ],
        to: []
      },
      ds: [
        {
          chu: '192.168.1.14, vì tải 2 MB qua cổng 443 lúc 22:15',
          sao: ['Mười giờ tối mở trang web 2 MB là chuyện thường ở ký túc.', 'Cổng 443 là duyệt web bình thường. Tìm máy gọi lặp lại đều đặn với dung lượng lớn.']
        },
        {
          chu: '192.168.1.22, vì gửi 120 KB lúc 00:12 sau nửa đêm',
          sao: ['Nửa đêm điện thoại sinh viên còn thức khuya hơn chủ nó.', '120 KB qua cổng 443 chỉ bằng vài tin nhắn. Soi cái máy gửi đều tăm tắp mỗi 30 phút kìa.']
        },
        {
          chu: '192.168.1.50, cứ đúng 30 phút đẩy 14 MB ra 203.0.113.45',
          dung: '<b>Bắt đúng nhịp!</b> Đúng 23:00, 23:30, 00:00, 00:30, đều đặn đẩy 14 MB qua cổng 554 (cổng truyền hình camera) ra ngoài.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: '192.168.1.50 là camera hành lang tầng 2 Dom B. Ta kiểm tra cấu hình bên trong nó xem sao.',
      hoi: 'Lỗ hổng nào khiến người ngoài dễ dàng kéo hình từ camera này?',
      man: {
        loai: 'lenh',
        dong: [
          '> kiem-tra camera 192.168.1.50',
          'Ten: Cam-HanhLang-DomB-T2 (mua thanh ly 2024)',
          'Quan tri: admin / admin123 (mat khau mac dinh)',
          'Day hinh (cong 554): BAT -> 203.0.113.45',
          'Dia chi 203.0.113.45: mang ngoai truong'
        ]
      },
      ds: [
        {
          chu: 'Vẫn giữ mật khẩu mặc định admin123 và bật luồng ra ngoài',
          dung: '<b>Đích thị nó.</b> Thiết bị mua thanh lý mà không đặt lại mật khẩu gốc thì ai biết tài khoản cũ hoặc đoán bừa admin123 đều vào kéo hình được.'
        },
        {
          chu: 'Gán địa chỉ 192.168.1.50 là IP công cộng nên ai cũng truy cập',
          sao: ['192.168.1.x là địa chỉ trong nhà, đâu phải ngoài đường.', 'Nhìn lại dòng Quan tri và dòng Day hinh trong kết quả kiểm tra đi cậu.']
        },
        {
          chu: 'Cổng 554 bị lỗi phần cứng nên tự gửi nhầm sang 203.0.113.45',
          sao: ['Phần cứng hỏng mà tự thuộc cả một IP ngoài mạng thì giỏi.', 'Cấu hình đang chủ động bật đẩy luồng và để mật khẩu mặc định kia kìa.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Gọi theo tem bảo hành cũ trên thân máy, hóa ra 203.0.113.45 là nhà anh chủ cũ ở Cầu Giấy!',
      hoi: 'Anh chủ cũ bảo chỉ ngắm ké con mèo Mướp. Cậu xử lý sao cho đúng?',
      man: {
        loai: 'chat',
        ten: 'Chủ cũ camera (Cầu Giấy)',
        phu: 'Bán thanh lý camera năm ngoái',
        tin: [
          ['toi', 'Anh ơi camera hành lang Dom B cứ 23 giờ là đẩy hình về nhà anh à?'],
          ['ho', 'Ôi chết! Hôm bán cho trường anh quên gỡ phần mềm xem trên máy!'],
          ['ho', 'Cứ đêm phần mềm tự quay cảnh con mèo Mướp ngủ ngoài hành lang Dom B...'],
          ['ho', 'Em cứ để yên mật khẩu cũ nhé, anh chỉ ngắm mèo một tẹo thôi mà!']
        ]
      },
      ds: [
        {
          chu: 'Thôi kệ, anh ấy chỉ thích mèo chứ có làm hại ai đâu',
          sao: ['Anh ấy ngắm mèo, còn kẻ xấu dùng admin123 sẽ ngắm tầng 2.', 'Dù người hiện tại vô hại, lỗ hổng mật khẩu mặc định và đẩy luồng ra ngoài vẫn còn nguyên.']
        },
        {
          chu: 'Đổi mật khẩu quản trị, tắt đẩy luồng ra 203.0.113.45 ngay',
          dung: '<b>Khóa ngay không nể nang.</b> Hôm nay anh chủ cũ ngắm ké mèo Mướp, mai là người lạ ngắm cả Dom B. Mua đồ cũ nhớ đặt lại mật khẩu gốc trước tiên.'
        },
        {
          chu: 'Chỉ cần xoay ống kính lên trần nhà là địa chỉ kia hết kết nối',
          sao: ['Quay trần nhà thì người ngoài vẫn còn chìa vào camera.', 'Xoay hướng không khóa được tài khoản hay ngắt luồng mạng. Phải xử lý tận cấu hình.']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'la', b: 'Đổi mật khẩu gốc khi dùng thiết bị cũ', p: 'Thấy thiết bị đều đặn đẩy dữ liệu ra địa chỉ lạ thì kiểm ngay <b>mật khẩu mặc định</b> và tắt luồng gửi ra ngoài.' }
  ]
},

v_congtu: {
  ten: 'Cổng từ Dom C lúc 03:12 sáng',
  khen: 'Giải oan ngoạn mục. Nhật ký vào tay cậu là nói ra hết sự thật, không ai cãi nổi.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Bạn Minh phòng 305 đang ở quê mà hệ thống báo thẻ HE180412 quẹt vào Dom C lúc 03:12 sáng.',
      hoi: 'Dòng nào cho thấy thẻ HE180412 vốn đang ở sẵn trong ký túc xá?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký cổng từ Dom C (sáng Chủ nhật)',
        dong: [
          '02:58 HE180412 | Cong RA  | Khop',
          '03:12 HE180412 | Cong VAO | Khop',
          '03:12 HE180905 | Cong VAO | Khop',
          '03:13 HE180412 | Cong VAO | Loi: da o trong',
          '06:40 HE180905 | Cong RA  | Khop'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Lúc 03:13 báo lỗi vì máy chủ cổng từ tự cộng sai múi giờ',
          sao: ['Sai múi giờ mà biết báo "da o trong" ngay sau khi quẹt à?', 'Đọc từ dòng đầu tiên trở xuống xem trước 03:12 cái thẻ HE180412 đã làm gì.']
        },
        {
          chu: 'Lúc 02:58 thẻ HE180412 quẹt cổng RA rồi mới quay vào 03:12',
          dung: '<b>Tinh mắt lắm!</b> Quẹt RA lúc 02:58 rồi 14 phút sau quẹt VÀO cùng phút với thẻ HE180905, chứng tỏ thẻ nằm sẵn trong Dom C từ trước.'
        },
        {
          chu: 'Lúc 06:40 thẻ HE180905 quẹt ra sớm hơn giờ học bình thường',
          sao: ['Sáu giờ bốn mươi ra ăn sáng cho kịp slot 1 có gì lạ đâu.', 'Đừng soi giờ đi ăn sáng, nhìn các mốc giờ ngay trước 03:12 của thẻ HE180412.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Minh về quê từ chiều thứ Sáu. Ta lật sổ quẹt thẻ suốt cuối tuần của cả phòng 305.',
      hoi: 'Ghép chuỗi mốc giờ trên, chuyện gì hợp lý nhất đã xảy ra?',
      man: {
        loai: 'nhatky',
        ten: 'Sổ quẹt thẻ phòng 305 (T6 tới CN)',
        dong: [
          'T6 17:08 HE180905 | Cong RA  | Khop',
          'T6 17:10 HE180412 | Cong RA  | Minh ra ben xe',
          'T6 17:12 HE180905 | Cong VAO | Khop',
          'T6 17:13 HE180412 | Cong VAO | Khop',
          'T7 21:30 HE180412 | May giat | Tru 15.000d',
          'CN 02:58 HE180412 | Cong RA  | Khop'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Minh bắt xe quay lại trường tối thứ Bảy chỉ để giặt đồ',
          sao: ['Bắt xe từ quê lên trường chỉ để giặt mẻ đồ 15k thì rảnh.', 'Nhìn lại mốc T6 17:13 xem thẻ HE180412 quay lại cổng từ bao giờ.']
        },
        {
          chu: 'Kẻ xấu sao chép thẻ từ xa qua mạng vào sáng Chủ nhật',
          sao: ['Chưa tới Chủ nhật thì thẻ đã đi giặt đồ từ tối thứ Bảy rồi.', 'So kỹ các mốc giờ chiều thứ Sáu ngay sau lúc Minh ra bến xe xem chiếc thẻ đi đâu.']
        },
        {
          chu: 'Có người cầm thẻ HE180412 quay lại cổng từ 17:13 thứ Sáu',
          dung: '<b>Chuẩn mạch thời gian!</b> Chỉ 3 phút sau khi Minh ra bến xe và đúng 1 phút sau bạn cùng phòng HE180905, thẻ đã vào lại cổng, tối thứ Bảy còn đi giặt đồ.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Minh lục ví ở quê thấy thiếu thẻ, nhắn hỏi Khánh cùng phòng (HE180905) thì mọi chuyện vỡ lở.',
      hoi: 'Nhật ký ghi thẻ HE180412 quẹt lúc 03:12. Kết luận nào mới đúng?',
      man: {
        loai: 'chat',
        ten: 'Khánh (phòng 305)',
        phu: 'Vừa tỉnh ngủ sau đêm đi mua mì',
        tin: [
          ['ho', 'Ôi chết! Thứ Sáu mày nhờ tao cầm thẻ qua cổng lấy gói hàng, tao nhét túi quên trả.'],
          ['ho', 'Tối qua tao quẹt nhầm thẻ mày giặt đồ, 3 giờ sáng đi mua mì lại quẹt nhầm tiếp!'],
          ['ho', 'Mà quản lý bảo sổ máy ghi mã thẻ mày lúc 03:12 nên vẫn phạt mày, đúng không?']
        ]
      },
      ds: [
        {
          chu: 'Nhật ký chỉ chứng minh cái thẻ được quẹt, chưa nói ai cầm',
          dung: '<b>Thẻ là thẻ, người là người.</b> Không có ma nào lúc 3 giờ sáng, chỉ có bạn cùng phòng quẹt nhầm thẻ đi mua mì, tiện giặt luôn đồ bằng tiền của Minh.'
        },
        {
          chu: 'Nhật ký máy luôn đúng, nên Minh chắc chắn về lúc 03:12',
          sao: ['Cậu tin cái máy hơn cả việc Minh đang ngồi ăn cơm ở quê à?', 'Máy chỉ đọc con chip trong thẻ, không biết khuôn mặt người đưa thẻ vào đầu đọc.']
        },
        {
          chu: 'Phải tháo hẳn cổng từ đi vì nó không tự nhận diện mặt người',
          sao: ['Tháo cổng ra thì tối đến ngỗng cũng vào ngủ chung ký túc xá.', 'Cổng từ vẫn có ích, chỉ cần hiểu đúng giới hạn bằng chứng của nhật ký và đối chiếu thêm.']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'nhat', b: 'Nhật ký ghi chiếc thẻ, không ghi người', p: 'Ghép mốc giờ trên nhật ký lần ra đường đi của chiếc thẻ <b>HE180412</b>, nhưng phải đối chiếu thêm trước khi kết tội chủ thẻ.' }
  ]
},

v_maynuoc: {
  ten: 'Máy bán nước nuốt tiền ở Beta',
  khen: 'Phân xử nét căng. Cả sảnh Beta hết đổ lỗi cho nhau rồi.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Máy bán nước tòa Beta bị tố nuốt tiền, ai cũng đổ lỗi cho nhau. Mở sổ giao dịch xem đã.',
      hoi: 'Đọc nhật ký giao dịch, vì sao khách mua ngăn A2 mất tiền?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký giao dịch máy VN-BETA-02',
        dong: [
          '09:10 #401 QR 10k -> DA TRA -> Ngan B3: OK',
          '09:14 #402 QR 12k -> DA TRA -> Ngan A2: KET',
          '09:14 #402 Tu hoan tien -> LOI: mat mang',
          '09:20 #403 QR 10k -> DA TRA -> Ngan B3: OK',
          '09:22 #404 QR 12k -> DA TRA -> Ngan A2: KET',
          '09:22 #404 Tu hoan tien -> LOI: mat mang'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Kẻ xấu dán đè mã QR nên tiền không vào hệ thống của máy',
          sao: ['Đoán theo quán tính vụ xe điện rồi, nhìn màn hình đi cậu.', 'Cả hai đơn #402 và #404 đều ghi DA TRA, nghĩa là máy đã nhận báo thanh toán thành công.']
        },
        {
          chu: 'Mọi ngăn đều kẹt nên máy không nhả được chai nước nào',
          sao: ['Bắt oan cả cái ngăn B3 đang làm việc chăm chỉ kìa.', 'Nhìn lại dòng 09:10 và 09:20 xem ngăn B3 có nhả nước bình thường không.']
        },
        {
          chu: 'Ngăn A2 bị kẹt, còn lệnh tự hoàn tiền báo lỗi mất mạng',
          dung: '<b>Đọc chuẩn từng dòng.</b> Ngăn B3 chạy ngon lành, chỉ riêng ngăn A2 kẹt hai lần và cả hai lệnh hoàn tiền tự động đều trượt vì báo mất mạng.'
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Lạ quá: vừa nhận báo QR thành công, ba giây sau hoàn tiền lại bảo mất mạng? Soi nhật ký mạng!',
      hoi: 'Nguyên nhân thật sự khiến lệnh tự hoàn tiền thất bại là gì?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký mạng máy VN-BETA-02',
        dong: [
          '09:14:02 Nhan QR #402 (cong 443): CHO QUA',
          '09:14:05 Hoan #402 (cong 8443): BI CHAN',
          '09:14:05 Tuong lua: mo cong 443, chan 8443',
          '09:22:01 Nhan QR #404 (cong 443): CHO QUA',
          '09:22:04 Hoan #404 (cong 8443): BI CHAN',
          '09:22:04 Phan mem ghi chung: "LOI: mat mang"'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Tường lửa mở cổng 443 nhận tiền nhưng chặn cổng 8443 hoàn',
          dung: '<b>Trúng tim đen!</b> Tường lửa chặn cổng hoàn tiền 8443, còn phần mềm máy viết cẩu thả gom mọi lỗi kết nối thành câu "mất mạng" làm ai cũng hiểu nhầm.'
        },
        {
          chu: 'Mạng tòa Beta tự ngắt đúng một giây vào phút 14 và phút 22',
          sao: ['Mạng trường mà canh giờ đứt đúng phút 14, 22 thì tài quá.', 'Đọc dòng Tuong lua ngay giữa nhật ký xem hai cổng 443 và 8443 khác nhau chỗ nào.']
        },
        {
          chu: 'Có người lén rút dây mạng máy bán nước đúng lúc nước sắp rơi',
          sao: ['Rút dây thì sao ba giây trước cổng 443 vẫn qua ngon lành?', 'Dây mạng còn nguyên, vấn đề nằm ở quy tắc chặn mở từng cổng mạng của tường lửa.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Kỹ thuật mở tủ kính gỡ vật kẹt ngăn A2 ra. Ngoài hành lang có tới 5 bạn xếp hàng đòi hoàn 12k!',
      hoi: 'Năm bạn đều kêu bị nuốt 12k sáng nay. Dựa vào sổ máy, xử lý sao?',
      man: {
        loai: 'giay',
        tieu: 'BIÊN BẢN MỞ MÁY VN-BETA-02',
        than: 'Gỡ được 1 thước kẻ nhựa mắc cứng lò xo ngăn A2 (ai đó định khều chai trà đào). Trên thước dán tem "K22 - Cấm mượn".',
        cuoi: 'Sổ máy sáng nay chỉ ghi 2 đơn kẹt: #402 (09:14) và #404 (09:22).'
      },
      ds: [
        {
          chu: 'Hoàn luôn cả 5 bạn cho êm, máy đã kẹt thì ai đòi cũng đúng',
          sao: ['Hào phóng bằng tiền người khác thì cả trường ra xếp hàng.', 'Nhìn dòng cuối biên bản xem sáng nay máy thật sự nuốt mấy giao dịch.']
        },
        {
          chu: 'So biên lai ngân hàng với 2 mã #402, #404 rồi mới hoàn',
          dung: '<b>Công bằng, hết cãi.</b> Nghe đòi biên lai, ba bạn kêu oan lặng lẽ rút lui. Còn chủ cái thước kẻ kẹt ngăn A2 đang đứng ngoài giả vờ ngắm trần nhà.'
        },
        {
          chu: 'Không hoàn ai cả, vì lỗi tại cái thước kẻ chứ không tại máy',
          sao: ['Hai bạn mua thật có nhét thước đâu mà bắt chịu oan.', 'Đơn #402 và #404 đã trả tiền thật mà không nhận được nước. Phải hoàn đúng người.']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'ghep', b: 'Đừng tin vội dòng thông báo lỗi chung', p: 'Soi sâu nhật ký mạng mới thấy tường lửa chặn <b>cổng hoàn tiền 8443</b>, còn đối chiếu mã giao dịch giúp hoàn tiền đúng người.' }
  ]
},

v_baochay: {
  ten: 'Chuông báo cháy tòa Beta kêu oan',
  khen: 'Giữ đầu lạnh cực chuẩn. Tòa Beta giữ được chuông báo cháy, thầy cũng giữ được ấm trà.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Chuông báo cháy tầng 3 tòa Beta réo ba lần trong ngày, thầy trực tòa bực quá định tháo pin.',
      hoi: 'Đọc nhật ký, vì sao cậu cản thầy tháo pin báo cháy tầng 3?',
      man: {
        loai: 'nhatky',
        ten: 'Nhật ký cảm biến khói tầng 3 tòa Beta',
        dong: [
          '08:15 S301 (hanh lang): 10% | Im lang',
          '11:32 S304 (canh phong nghi): 68% | BAO CHAY!',
          '13:45 S304 (canh phong nghi): 71% | BAO CHAY!',
          '16:20 S304 (canh phong nghi): 65% | BAO CHAY!',
          '16:20 S301, S302, S303: duoi 12% | Im lang'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Cả bốn cảm biến tầng 3 đều báo loạn, tháo pin cũng vô ích',
          sao: ['Đọc dòng cuối đi, ba đứa S301, S302, S303 im re kia kìa.', 'Chỉ có duy nhất một mã cảm biến kêu ba lần, không phải cả tầng cùng hỏng.']
        },
        {
          chu: 'Tắt đi lỡ cháy thật thì nguy, cần kiểm tra riêng mã S304',
          dung: '<b>Chuẩn đầu lạnh.</b> Chỉ riêng S304 nhảy số ba lần còn ba cảm biến khác im re. Tháo pin tắt chuông là tự bịt tai khi cháy thật.'
        },
        {
          chu: 'Mức trên 65% chứng tỏ chắc chắn có lửa ngầm trong tường rồi',
          sao: ['Cháy âm ỉ cả buổi mà ba cảm biến bên cạnh vẫn dưới 12% à?', 'Cảm biến khói quang có thể bị đánh lừa bởi bụi hoặc hơi nước. Cần kiểm tra tận nơi đã.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cậu leo lên đọc thông số chi tiết của riêng cảm biến S304 đúng ba khung giờ nó hú còi.',
      hoi: 'Nhiệt độ 27 độ, khí CO bằng 0 nhưng độ ẩm 96%. S304 gặp gì?',
      man: {
        loai: 'lenh',
        dong: [
          '> xem-chi-tiet cam-bien S304',
          'Vi tri: tran sat cua phong nghi tang 3',
          'Nhiet do luc bao: 27 do C (khong tang)',
          'Khi CO do chay:   0 ppm (khong co khoi)',
          'Do am cuc bo:     96% (hoi nuoc day dac)',
          'Luat bao:         mo quang > 60% la hu coi'
        ]
      },
      ds: [
        {
          chu: 'Báo nhầm vì hơi nước dày làm mờ mắt quang của S304',
          dung: '<b>Bắt đúng bệnh!</b> Nhiệt không tăng, khí CO bằng 0, chỉ có hơi nước dày đặc 96% làm mờ tia quang vượt ngưỡng 60% khiến chuông kêu oan.'
        },
        {
          chu: 'Cháy thật nhưng là loại lửa lạnh không sinh nhiệt hay khí CO',
          sao: ['Lửa lạnh không nóng không khói chỉ có trong phim chưởng.', 'Nhìn lại dòng Do am cuc bo 96% và dòng Luat bao ngay bên dưới đi cậu.']
        },
        {
          chu: 'Bị tin tặc gửi tín hiệu giả từ xa đẩy độ ẩm tầng 3 lên 96%',
          sao: ['Điều khiển được độ ẩm không khí thì mở tiệm xông hơi rồi.', 'Đọc kỹ vị trí cảm biến và các chỉ số nhiệt độ, khí CO, độ ẩm xem thủ phạm tự nhiên là gì.']
        }
      ]
    },
    {
      kieu: 'nhieu',
      ke: 'Hóa ra ấm siêu tốc thầy pha trà đặt ngay dưới S304! Chính thầy làm chuông kêu ba lần.',
      hoi: 'Bấm vào BA việc đúng để xử lý cảnh báo hay báo nhầm này.',
      xong: '<b>Đủ ba việc chuẩn!</b> Không tắt chuông, chỉ gỡ nguồn gây nhầm, chỉnh luật và ghi sổ. Thầy cười trừ, bê cái ấm sang tận góc kia phòng.',
      ds: [
        {
          chu: 'Dời ấm siêu tốc ra xa S304',
          dung: '<b>Chuẩn.</b> Bỏ đúng nguồn hơi nước làm mờ cảm biến là cắt gọn báo nhầm.'
        },
        {
          chu: 'Tháo pin S304 cho yên tĩnh',
          sao: ['Lỡ cháy thật ai gọi sinh viên chạy xuống sân?', 'Tắt hẳn cảnh báo vì nó ồn là cách nhanh nhất để bỏ lỡ sự cố thật.']
        },
        {
          chu: 'Chỉnh luật xét thêm nhiệt và CO',
          dung: '<b>Đúng bài.</b> Kết hợp thêm nhiệt độ hoặc khí CO giúp phân biệt hơi nước với khói cháy.'
        },
        {
          chu: 'Ghi lý do chỉnh vào sổ trực',
          dung: '<b>Tinh tế.</b> Ca sau mở sổ sẽ biết vì sao chỉnh ngưỡng, không tưởng máy bị phá.'
        },
        {
          chu: 'Nhắn cả tòa mặc kệ còi tầng 3',
          sao: ['Quen tai tới lúc cháy thật lại tưởng diễn tập thì xong.', 'Dặn mọi người lờ đi cảnh báo cũng nguy hiểm chẳng kém gì tháo pin.']
        },
        {
          chu: 'Cấm uống nước nóng cả tòa Beta',
          sao: ['Mùa đông Hòa Lạc mà cấm nước nóng thì cả tòa khóc thét.', 'Chỉ cần dời nguồn hơi nước ra xa cảm biến, không cần cấm oan cả tòa.']
        }
      ]
    }
  ],
  ket: [
    { hinh: 'thay', b: 'Chỉnh cảnh báo chứ không tắt chuông', p: 'Khi cảm biến báo nhầm liên tục, hãy tìm nguyên nhân gốc, <b>tinh chỉnh ngưỡng báo</b> và ghi sổ trực thay vì tháo pin.' }
  ]
},

v_catruc: {
  ten: 'Mười phút trực thay chú Bảy',
  khen: 'Đầu lạnh như đá. Chú Bảy đang tính viết đơn đề nghị tuyển cậu làm đội phó bảo vệ.',
  man: [
    {
      kieu: 'tinh',
      ke: 'Chú Bảy đau bụng chạy mười phút, nhờ "thằng Hưng" canh bảng trực. Năm báo động nổ dồn dập!',
      hoi: 'Năm báo động hiện lúc 14:05. Cậu phải kiểm tra vụ nào trước tiên?',
      man: {
        loai: 'nhatky',
        ten: 'Bảng cảnh báo chốt bảo vệ (14:05)',
        dong: [
          '1) Bai xe: cam bien rung, cam thay bai trong',
          '2) Phong may C1: dang day 8 GB ra 192.0.2.66',
          '3) Cong Alpha: tho dien vao (co phieu hen)',
          '4) Thu vien: 1 ban sai mat khau Wi-Fi 1 lan',
          '5) Tang 4 Beta: hong 1 den hanh lang (troi sang)'
        ],
        to: []
      },
      ds: [
        {
          chu: 'Vụ 2 ở phòng máy C1 vì 8 GB đang chảy ra địa chỉ ngoài',
          dung: '<b>Ưu tiên chuẩn!</b> Vụ 1 bãi trống, vụ 3 có phiếu hẹn, vụ 4 và 5 không gấp. Chỉ vụ 2 có nguy cơ tuồn dữ liệu lớn ra ngoài ngay lúc này.'
        },
        {
          chu: 'Vụ 1 ở bãi xe vì chuông rung ngoài cổng kêu to nhất chốt',
          sao: ['Chuông bãi xe kêu to vì chú Bảy vặn loa hết cỡ thôi.', 'Camera bãi xe đã thấy trống không. Đọc hết năm dòng xem vụ nào có nguy cơ mất mát ngay lúc này.']
        },
        {
          chu: 'Vụ 3 ở cổng Alpha vì có người ngoài bước vào khu phòng học',
          sao: ['Cậu định bắt luôn bác thợ điện có lịch hẹn sửa cầu dao à?', 'Vụ 3 đã ghi rõ "co phieu hen". Tìm báo động vừa bất thường vừa gấp nhất ngay lúc này.']
        }
      ]
    },
    {
      kieu: 'tinh',
      ke: 'Cậu nhắn gấp kỹ thuật phòng C1 kiểm tra vụ 8 GB. Một phút sau bên kia nhắn lại như thế này.',
      hoi: 'Đọc phản hồi từ kỹ thuật, vụ phòng máy C1 xếp vào loại nào?',
      man: {
        loai: 'chat',
        ten: 'Kỹ thuật phòng máy C1',
        phu: 'Đã kiểm tra máy C1-08',
        tin: [
          ['toi', 'Anh ơi máy C1-08 đang đẩy 8 GB ra 192.0.2.66, rút dây mạng gấp không?'],
          ['ho', 'Khoan rút em! 192.0.2.66 là máy chủ sao lưu mới thuê của tổ hạ tầng.'],
          ['ho', 'Đang chạy lịch sao lưu lúc 14:00, chỉ là họ quên gửi phiếu báo chốt cổng.']
        ]
      },
      ds: [
        {
          chu: 'Tấn công thật, vì tổ hạ tầng chưa gửi phiếu cho chốt cổng',
          sao: ['Quên gửi giấy là lỗi quy trình, đâu phải tin tặc xâm nhập.', 'Sự việc có xảy ra thật nhưng do người của trường chủ động làm. Nó thuộc nhóm nào?']
        },
        {
          chu: 'Được phép, việc gửi 8 GB có thật và đúng lịch sao lưu',
          dung: '<b>Phán chuẩn.</b> Không phải báo nhầm vì 8 GB có truyền thật, cũng không phải tấn công. Nhớ nhắc tổ hạ tầng lần sau gửi phiếu báo chốt trực.'
        },
        {
          chu: 'Báo nhầm, vì thật ra không có 8 GB dữ liệu nào được gửi',
          sao: ['8 GB đang chạy vù vù thật đấy, cảm biến có hoa mắt đâu.', 'Báo nhầm là chuyện không hề xảy ra. Còn ở đây 8 GB có gửi thật nhưng là sao lưu hợp lệ.']
        }
      ]
    },
    {
      kieu: 'thutu',
      ke: 'Chú Bảy về, thú nhận vụ bãi xe là chú vội quá đá trúng cột. Xếp lại quy trình trực nhé.',
      hoi: 'Bấm lần lượt bốn bước khi nhiều cảnh báo kêu dồn dập.',
      ds: [
        'Chọn vụ có nguy cơ mất dữ liệu ngay để xem trước',
        'Xác minh là thật, báo nhầm hay được phép',
        'Xử lý hoặc gọi đúng bộ phận phụ trách vào việc',
        'Ghi kết quả vào sổ trực cho ca sau nắm được'
      ],
      tron: [2, 0, 3, 1],
      sao: ['Chú Bảy chưa kịp ngồi xuống mà cậu đã nhảy cóc rồi.', 'Đừng làm tắt: chưa chọn vụ gấp nhất thì chưa biết kiểm cái nào trước, chưa xác minh thì khoan xử lý.'],
      dung: '<b>Đầu lạnh tuyệt đối!</b> Ưu tiên, xác minh, xử lý, ghi sổ. Chú Bảy cảm kích dúi cho cái bánh quy rồi vỗ vai bảo: "Cảm ơn cháu Hưng nhé!"'
    }
  ],
  ket: [
    { hinh: 'dong', b: 'Xếp ưu tiên rồi xác minh trước khi xử lý', p: 'Khi nhiều cảnh báo kêu dồn dập, xử vụ có nguy cơ chảy dữ liệu trước, xác minh <b>thật, báo nhầm hay được phép</b> rồi ghi sổ.' }
  ]
}
});
Object.assign(window.BAINHE, window.BAITHEM);
