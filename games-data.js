/* =====================================================
   GamePortal - games-data.js
   Nguồn dữ liệu DUY NHẤT cho 24 tựa game, 6 thể loại,
   mã giảm giá, tin tức cộng đồng và câu hỏi thường gặp.
   Viết hoàn toàn bằng JavaScript thuần (basic JS).
   ===================================================== */

window.GP_CATEGORIES = [
    {
        key: 'rpg',
        label: 'Nhập Vai & Phiêu Lưu',
        shortLabel: 'Nhập Vai',
        icon: '⚔️',
        color: '#a855f7',
        description: 'Những tựa game giàu cốt truyện, thế giới mở rộng lớn và hệ thống nâng cấp nhân vật sâu sắc.',
        tags: ['Hành Động RPG', 'Fantasy', 'Souls-like']
    },
    {
        key: 'shooter',
        label: 'Hành Động & Bắn Súng',
        shortLabel: 'Bắn Súng',
        icon: '🎯',
        color: '#f43f5e',
        description: 'Đấu súng chiến thuật nhịp độ cao, phối hợp đồng đội 5v5 và những pha giao tranh mãn nhãn.',
        tags: ['Tactical FPS', 'Bắn Súng', 'MOBA']
    },
    {
        key: 'strategy',
        label: 'Chiến Thuật & Mô Phỏng',
        shortLabel: 'Chiến Thuật',
        icon: '🛡️',
        color: '#38bdf8',
        description: 'Thử thách tư duy chiến lược, xây dựng đế chế, quản lý tài nguyên và chỉ huy hạm đội.',
        tags: ['Chiến Thuật', 'Sci-Fi', 'Mô Phỏng']
    },
    {
        key: 'racing',
        label: 'Đua Xe & Thể Thao',
        shortLabel: 'Thể Thao',
        icon: '🏎️',
        color: '#10b981',
        description: 'Bứt tốc trên đường đua đêm rực ánh đèn và tranh tài ở các giải đấu thể thao đỉnh cao.',
        tags: ['Đua Xe', 'Thể Thao']
    },
    {
        key: 'horror',
        label: 'Kinh Dị & Sinh Tồn',
        shortLabel: 'Sinh Tồn',
        icon: '🕯️',
        color: '#fb923c',
        description: 'Đối mặt với bóng tối, thời tiết khắc nghiệt và giải mã những bí ẩn rùng rợn để sống sót.',
        tags: ['Kinh Dị', 'Sinh Tồn']
    },
    {
        key: 'indie',
        label: 'Indie & Giải Đố',
        shortLabel: 'Indie',
        icon: '✨',
        color: '#facc15',
        description: 'Sáng tạo độc đáo, nghệ thuật pixel đầy hoài niệm và những câu đố hack não thú vị.',
        tags: ['Indie', 'Giải Đố']
    }
];

window.GP_COUPONS = {
    GAMEPORTAL10: { code: 'GAMEPORTAL10', rate: 0.10, title: 'Giảm 10% mọi đơn hàng', desc: 'Áp dụng cho tất cả tựa game trả phí trên GamePortal.' },
    WELCOME20:    { code: 'WELCOME20',    rate: 0.20, title: 'Giảm 20% thành viên mới', desc: 'Ưu đãi chào mừng dành cho đơn hàng đầu tiên của bạn.' },
    WEEKEND15:    { code: 'WEEKEND15',    rate: 0.15, title: 'Giảm 15% cuối tuần', desc: 'Săn deal cuối tuần cực hời cho mọi giỏ hàng.' },
    CYBER25:      { code: 'CYBER25',      rate: 0.25, title: 'Siêu Sale Cyber -25%', desc: 'Mã giảm sâu nhất mùa giải Cyber 2026.' }
};

window.GP_GAMES = [
    {
        id: 'neon-cyberpunk-2088',
        name: 'Neon Cyberpunk 2088',
        tagline: 'Đô thị tương lai. Công nghệ tối tân. Hiểm nguy rình rập mọi ngóc ngách.',
        description: 'Neon Cyberpunk 2088 là tựa game nhập vai thế giới mở lấy bối cảnh một siêu đô thị tương lai nơi công nghệ cấy ghép và thế giới ngầm đan xen. Bạn vào vai một lính đánh thuê tự do, len lỏi giữa các băng đảng và tập đoàn khổng lồ để khám phá âm mưu kiểm soát ký ức nhân loại.',
        features: [
            'Thế giới mở đa tầng rực rỡ ánh neon với chu kỳ ngày đêm chân thực',
            'Hệ thống cấy ghép Cyberware tùy biến lối chơi theo phong cách riêng',
            'Cốt truyện phân nhánh sâu sắc với 5 kết thúc khác nhau',
            'Kết hợp linh hoạt súng công nghệ, cận chiến katana và kỹ năng hack',
            'Hỗ trợ nhiệm vụ Co-op trực tuyến tối đa 4 người'
        ],
        price: 472000,
        originalPrice: 590000,
        discount: 20,
        badge: 'Hot',
        rating: 4.9,
        reviewCount: 1240,
        tag: 'Hành Động RPG',
        platforms: ['PC', 'PS5', 'Xbox'],
        developer: 'Nightflow Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '15/03/2026',
        size: '68 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400 / Ryzen 5 3600', ram: '16 GB RAM', gpu: 'GTX 1660 Super 6GB', storage: '68 GB SSD' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-12700 / Ryzen 7 5800X', ram: '32 GB RAM', gpu: 'RTX 3070 / RX 6800 XT', storage: '68 GB NVMe SSD' },
        reviews: [
            { user: 'MinhKhang', rating: 5, date: '10/12/2026', text: 'Đồ họa thành phố đêm quá mãn nhãn, nhiệm vụ phụ có chiều sâu thực sự.' },
            { user: 'ThaoVy99', rating: 5, date: '04/12/2026', text: 'Cơ chế hack kết hợp bắn súng rất đã tay, chạy mượt ở thiết lập Cao.' }
        ]
    },
    {
        id: 'realm-of-legends',
        name: 'Realm of Legends',
        tagline: 'Chinh phục quái vật huyền thoại và giành lại vương quốc cổ đại.',
        description: 'Bước vào vùng đất Aethelgard rộng lớn, nơi những con rồng cổ xưa thức giấc và các pháo đài bị bóng tối bao phủ. Realm of Legends mang đến hành trình nhập vai sử thi với hệ thống phép thuật nguyên tố, cưỡi thú bay và bang hội liên server.',
        features: [
            'Bản đồ 7 vùng khí hậu liền mạch không màn hình chờ',
            'Hơn 120 kỹ năng phép thuật và vũ khí huyền thoại có thể rèn',
            'Săn Boss thế giới cùng tối đa 16 người chơi',
            'Hệ thống xây dựng lâu đài và thuần hóa linh thú đồng hành'
        ],
        price: 360000,
        originalPrice: 450000,
        discount: 20,
        badge: 'Giảm Giá',
        rating: 4.8,
        reviewCount: 890,
        tag: 'Fantasy',
        platforms: ['PC', 'PS5'],
        developer: 'Mythic Forge',
        publisher: 'GamePortal Publishing',
        releaseDate: '02/02/2026',
        size: '54 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9400F', ram: '12 GB RAM', gpu: 'GTX 1650 4GB', storage: '54 GB SSD' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-11700', ram: '16 GB RAM', gpu: 'RTX 3060 12GB', storage: '54 GB SSD' },
        reviews: [
            { user: 'HoangAnh', rating: 5, date: '08/12/2026', text: 'Cảm giác phiêu lưu rất đã, nhạc nền giao hưởng nghe nổi da gà.' }
        ]
    },
    {
        id: 'starlight-vanguard',
        name: 'Starlight Vanguard',
        tagline: 'Chỉ huy hạm đội liên hành tinh giữa những trận không chiến vũ trụ.',
        description: 'Là đô đốc trẻ của liên minh Sao Bắc Đẩu, bạn nắm quyền điều khiển chiến hạm mẹ và hàng chục phi đội tiêm kích. Cân bằng năng lượng lá chắn, triển khai tàu khu trục và chiếm lĩnh các trạm nhảy siêu không gian.',
        features: [
            'Chiến đấu không gian 3D toàn phần với vật lý quỹ đạo sống động',
            'Tùy biến module vũ khí, động cơ và giáp cho từng chiến hạm',
            'Chiến dịch cốt truyện 25 màn chơi kịch tính',
            'Chế độ Skirmish và xếp hạng PvP 2v2'
        ],
        price: 520000,
        originalPrice: 520000,
        discount: 0,
        badge: 'Mới',
        rating: 4.7,
        reviewCount: 412,
        tag: 'Sci-Fi',
        platforms: ['PC', 'Xbox'],
        developer: 'Orbital Dynamics',
        publisher: 'GamePortal Publishing',
        releaseDate: '20/05/2026',
        size: '42 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400', ram: '8 GB RAM', gpu: 'GTX 1060 6GB', storage: '42 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Ryzen 5 5600X', ram: '16 GB RAM', gpu: 'RTX 3060 Ti', storage: '42 GB SSD' },
        reviews: [
            { user: 'TuanKiet', rating: 5, date: '11/12/2026', text: 'Hiệu ứng laser và cháy nổ ngoài vũ trụ làm cực kỳ công phu.' }
        ]
    },
    {
        id: 'apex-overdrive',
        name: 'Apex Overdrive',
        tagline: 'Đua xe đường phố tốc độ cao với siêu xe tùy chỉnh và thời tiết thực.',
        description: 'Cháy hết mình qua những cung đường ven biển, đèo núi sương mù và cao tốc đô thị rực đèn. Apex Overdrive kết hợp cảm giác lái arcade phấn khích cùng hệ thống độ máy, sơn xe và điều chỉnh khí động học chi tiết.',
        features: [
            'Hơn 65 siêu xe bản quyền tùy chỉnh ngoại hình và động cơ',
            'Thời tiết thay đổi theo thời gian thực ảnh hưởng độ bám đường',
            'Đấu trường trực tuyến 24 tay đua cùng bảng xếp hạng mùa giải',
            'Hỗ trợ vô lăng lực phản hồi và góc nhìn buồng lái chi tiết'
        ],
        price: 266000,
        originalPrice: 380000,
        discount: 30,
        badge: 'Giảm Giá',
        rating: 4.8,
        reviewCount: 965,
        tag: 'Đua Xe',
        platforms: ['PC', 'PS5', 'Xbox'],
        developer: 'TurboLine Works',
        publisher: 'GamePortal Publishing',
        releaseDate: '10/01/2026',
        size: '46 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9600K', ram: '8 GB RAM', gpu: 'GTX 1650', storage: '46 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400F', ram: '16 GB RAM', gpu: 'RTX 3060', storage: '46 GB SSD' },
        reviews: [
            { user: 'QuocBao', rating: 5, date: '14/12/2026', text: 'Đua dưới trời mưa phản chiếu ánh đèn siêu đẹp, drift cực mượt!' }
        ]
    },
    {
        id: 'shadows-of-eldoria',
        name: 'Shadows of Eldoria',
        tagline: 'Hành động dark-fantasy đầy thử thách với lối cận chiến nghẹt thở.',
        description: 'Khám phá tàn tích bị nguyền rủa của vương quốc Eldoria. Mỗi kẻ địch đều có nhịp tấn công riêng biệt, đòi hỏi khả năng đọc chiêu, phản đòn chuẩn xác và quản lý thể lực khôn ngoan.',
        features: [
            'Hơn 30 trùm cuối độc đáo với hai giai đoạn biến hình',
            'Kho vũ khí đa dạng: đại kiếm, song đao, lưỡi hái và phép bóng tối',
            'Bản đồ liên thông nhiều tầng đầy bí mật ẩn giấu',
            'Hỗ trợ triệu hồi bạn đồng hành vượt ải khó'
        ],
        price: 480000,
        originalPrice: 480000,
        discount: 0,
        badge: 'Hot',
        rating: 4.9,
        reviewCount: 1580,
        tag: 'Souls-like',
        platforms: ['PC', 'PS5', 'Xbox'],
        developer: 'Obsidian Crow',
        publisher: 'GamePortal Publishing',
        releaseDate: '28/04/2026',
        size: '52 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400', ram: '16 GB RAM', gpu: 'GTX 1070 8GB', storage: '52 GB SSD' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Ryzen 7 5700X', ram: '16 GB RAM', gpu: 'RTX 3070', storage: '52 GB SSD' },
        reviews: [
            { user: 'DucThanh', rating: 5, date: '12/12/2026', text: 'Đánh boss khó nhưng công bằng, cảm giác hạ gục được boss vỡ òa luôn.' }
        ]
    },
    {
        id: 'velocity-strike',
        name: 'Velocity Strike',
        tagline: 'Bắn súng chiến thuật 5v5 miễn phí với độ chính xác tuyệt đối.',
        description: 'Tham gia đấu trường Velocity Strike hoàn toàn miễn phí. Tựa game FPS cạnh tranh tốc độ cao với hệ thống server 128-tick, dàn đặc vụ sở hữu kỹ năng chiến thuật riêng và bản đồ thiết kế chuẩn thi đấu Esports.',
        features: [
            'Chơi miễn phí công bằng — không bán sức mạnh',
            '14 đặc vụ chiến thuật với bộ kỹ năng phối hợp đội hình đa dạng',
            'Hệ thống chống gian lận chủ động và server ping thấp khu vực Đông Nam Á',
            'Giải đấu cuối tuần tích điểm đổi vật phẩm trang trí'
        ],
        price: 0,
        originalPrice: 0,
        discount: 0,
        badge: 'Miễn Phí',
        rating: 4.7,
        reviewCount: 3420,
        tag: 'Tactical FPS',
        platforms: ['PC'],
        developer: 'Vanguard Interactive',
        publisher: 'GamePortal Publishing',
        releaseDate: '05/01/2026',
        size: '28 GB',
        ext: 'jpg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-10100', ram: '8 GB RAM', gpu: 'GTX 1050 Ti', storage: '28 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400', ram: '16 GB RAM', gpu: 'RTX 2060', storage: '28 GB SSD' },
        reviews: [
            { user: 'HuyFPS', rating: 5, date: '15/12/2026', text: 'Server mượt 12ms, bắn cực dính tay, rủ bạn chơi 5v5 cuối tuần hết bài.' }
        ]
    },
    {
        id: 'iron-dominion',
        name: 'Iron Dominion',
        tagline: 'Xây đế chế công nghiệp và chỉ huy quân đoàn cơ khí chiến lược.',
        description: 'Iron Dominion là game chiến thuật thời gian thực, nơi bạn gây dựng một đế chế thép từ mỏ quặng đầu tiên đến hạm đội thiết giáp khổng lồ. Địa hình, tầm bắn và đường tiếp tế quyết định thắng bại.',
        features: [
            'Bản đồ rộng lớn với địa hình đồi núi ảnh hưởng trực tiếp tầm bắn',
            '3 phe phái riêng biệt cùng cây công nghệ chuyên sâu',
            'Chiến dịch chinh phục và đấu xếp hạng 1v1, 2v2',
            'Chế độ Co-op thủ thành trước làn sóng cơ giáp'
        ],
        price: 336000,
        originalPrice: 420000,
        discount: 20,
        badge: 'Giảm Giá',
        rating: 4.6,
        reviewCount: 530,
        tag: 'Chiến Thuật',
        platforms: ['PC'],
        developer: 'Northforge Studios',
        publisher: 'GamePortal Publishing',
        releaseDate: '12/03/2026',
        size: '38 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-8400', ram: '8 GB RAM', gpu: 'GTX 1050 Ti', storage: '38 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-11400', ram: '16 GB RAM', gpu: 'RTX 2060', storage: '38 GB SSD' },
        reviews: [
            { user: 'NamStrategist', rating: 5, date: '03/12/2026', text: 'Giống tinh thần RTS cổ điển nhưng nhịp độ hiện đại và cực kỳ cân bằng.' }
        ]
    },
    {
        id: 'drift-circuit',
        name: 'Drift Circuit',
        tagline: 'Giải đua đêm trên phố hẹp, nơi từng góc cua quyết định thứ hạng.',
        description: 'Thống trị các cung đường đèo Nhật Bản và phố cảng neon. Tích lũy điểm drift liên hoàn, tinh chỉnh góc đặt bánh xe và so tài với bóng ma (ghost) của các tay đua hàng đầu thế giới.',
        features: [
            'Cơ chế vật lý drift chuẩn xác nhưng dễ làm quen',
            '24 đường đua đêm với đèn neon phản chiếu sống động',
            'Tùy biến bodykit, mâm xe và âm thanh ống xả',
            'Chế độ Time Attack và Drift Tandem 2 người'
        ],
        price: 245000,
        originalPrice: 350000,
        discount: 30,
        badge: 'Giảm Giá',
        rating: 4.7,
        reviewCount: 640,
        tag: 'Đua Xe',
        platforms: ['PC', 'Switch'],
        developer: 'ApexVector Lab',
        publisher: 'GamePortal Publishing',
        releaseDate: '19/02/2026',
        size: '22 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-10100', ram: '8 GB RAM', gpu: 'GTX 1050', storage: '22 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-11400', ram: '16 GB RAM', gpu: 'GTX 1660 Ti', storage: '22 GB SSD' },
        reviews: [
            { user: 'DriftKingVN', rating: 5, date: '09/12/2026', text: 'Cảm giác kéo phanh tay vào cua cực kỳ mượt, nhạc synthwave bắt tai.' }
        ]
    },
    {
        id: 'nightfall-protocol',
        name: 'Nightfall Protocol',
        tagline: 'Đột kích căn cứ ban đêm với ít đạn và nhiều hướng tiếp cận chiến thuật.',
        description: 'Hóa thân thành đặc nhiệm bóng đêm trong các phi vụ giải cứu và phá hủy mục tiêu. Bạn có thể tắt hệ thống điện để hành động lén lút hoặc phối hợp hỏa lực chớp nhoáng.',
        features: [
            'Môi trường có thể tương tác: phá đèn, hack camera, mở khóa cửa từ xa',
            '16 nhiệm vụ chiến dịch hỗ trợ chơi đơn hoặc Co-op 2 người',
            'Kho thiết bị trinh sát hiện đại: kính nhìn đêm, drone mini',
            'AI kẻ địch thông minh phản ứng theo tiếng động và ánh sáng'
        ],
        price: 310000,
        originalPrice: 310000,
        discount: 0,
        badge: '',
        rating: 4.5,
        reviewCount: 388,
        tag: 'Bắn Súng',
        platforms: ['PC', 'PS5'],
        developer: 'ShadowGrid Team',
        publisher: 'GamePortal Publishing',
        releaseDate: '08/04/2026',
        size: '34 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9400', ram: '8 GB RAM', gpu: 'GTX 1060', storage: '34 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400', ram: '16 GB RAM', gpu: 'RTX 3060', storage: '34 GB SSD' },
        reviews: [
            { user: 'LinhSpecOps', rating: 4, date: '29/11/2026', text: 'Chơi co-op 2 người phối hợp tắt đèn đột kích căng thẳng cực kỳ.' }
        ]
    },
    {
        id: 'echoes-of-aether',
        name: 'Echoes of Aether',
        tagline: 'Phiêu lưu phép thuật ở vương quốc đang tan vỡ giữa những hòn đảo bay.',
        description: 'Sử dụng cổ ngữ Aether để kết hợp các nguyên tố gió, lửa và tinh thể thành những phép thuật hoàn toàn mới. Mọi lựa chọn đối thoại của bạn sẽ cứu rỗi hoặc làm sụp đổ từng quần đảo.',
        features: [
            'Hệ thống ghép chú ngữ tự do hơn 80 tổ hợp độc nhất',
            'Di chuyển bằng tàu lượn gió qua các quần đảo lơ lửng',
            'Nghệ thuật vẽ tay kết hợp ánh sáng huyền ảo',
            'Cốt truyện giàu cảm xúc với lồng tiếng đầy đủ'
        ],
        price: 328000,
        originalPrice: 410000,
        discount: 20,
        badge: 'Giảm Giá',
        rating: 4.8,
        reviewCount: 472,
        tag: 'Fantasy',
        platforms: ['PC', 'Switch'],
        developer: 'Celestial Quill',
        publisher: 'GamePortal Publishing',
        releaseDate: '22/05/2026',
        size: '26 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-10100', ram: '8 GB RAM', gpu: 'GTX 1050', storage: '26 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-11400', ram: '16 GB RAM', gpu: 'RTX 2060', storage: '26 GB SSD' },
        reviews: [
            { user: 'PhuongMai', rating: 5, date: '07/12/2026', text: 'Thế giới đảo bay đẹp như tranh, hệ thống ghép phép rất sáng tạo!' }
        ]
    },
    {
        id: 'pitch-masters',
        name: 'Pitch Masters',
        tagline: 'Bóng đá đường phố 5v5 kỹ thuật cao và những giải đấu khu phố sôi động.',
        description: 'Rời khỏi sân vận động truyền thống để đến với mặt sân bê tông đầy sắc màu nghệ thuật đường phố. Phối hợp một chạm, biểu diễn kỹ thuật qua người và đưa đội bóng của bạn lên ngôi vô địch.',
        features: [
            'Chế độ 3v3 và 5v5 nhịp độ nhanh, mỗi trận chỉ 5 phút',
            'Hơn 50 tuyệt kỹ tâng bóng, xỏ háng và sút xoáy đẹp mắt',
            'Xây dựng câu lạc bộ đường phố cùng bạn bè trực tuyến',
            'Âm nhạc hip-hop & electronic bùng nổ theo diễn biến trận đấu'
        ],
        price: 217500,
        originalPrice: 290000,
        discount: 25,
        badge: 'Giảm Giá',
        rating: 4.6,
        reviewCount: 615,
        tag: 'Thể Thao',
        platforms: ['PC', 'PS5', 'Switch'],
        developer: 'StreetGoal Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '18/06/2026',
        size: '18 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-9100', ram: '8 GB RAM', gpu: 'GTX 960', storage: '18 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-10400', ram: '16 GB RAM', gpu: 'GTX 1660', storage: '18 GB SSD' },
        reviews: [
            { user: 'ThanhSon10', rating: 5, date: '01/12/2026', text: 'Đá vui thực sự, trận nhanh nên tranh thủ giải trí giữa giờ rất hợp.' }
        ]
    },
    {
        id: 'hollow-crown',
        name: 'Hollow Crown',
        tagline: 'Hành động cận chiến khắc nghiệt trong vương quốc đổ nát.',
        description: 'Mỗi nhát chém, mỗi bước né trong Hollow Crown đều mang tính sinh tử. Thu thập mảnh vương miện thất lạc để mở khóa bí mật về lời nguyền bất tử đang nhấn chìm thánh địa.',
        features: [
            'Cơ chế phản đòn (parry) nhạy bén với phản hồi âm thanh đanh thép',
            'Thiết kế màn chơi mê cung Gothic liền mạch đầy lối tắt',
            'Chế độ Boss Rush sau khi hoàn thành chiến dịch',
            'Hỗ trợ 120 FPS ổn định trên PC'
        ],
        price: 470000,
        originalPrice: 470000,
        discount: 0,
        badge: '',
        rating: 4.8,
        reviewCount: 730,
        tag: 'Souls-like',
        platforms: ['PC', 'PS5'],
        developer: 'Crimson Bastion',
        publisher: 'GamePortal Publishing',
        releaseDate: '04/07/2026',
        size: '35 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9400', ram: '8 GB RAM', gpu: 'GTX 1060', storage: '35 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400', ram: '16 GB RAM', gpu: 'RTX 3060', storage: '35 GB SSD' },
        reviews: [
            { user: 'GiaHuy', rating: 5, date: '06/12/2026', text: 'Parry chuẩn tiếng keng nghe cực kỳ đã tai!' }
        ]
    },

    /* ---------- 12 TỰA GAME MỚI MỞ RỘNG KHO GAME ---------- */
    {
        id: 'crimson-horizon',
        name: 'Crimson Horizon',
        tagline: 'Sống sót qua đêm đỏ trên hành tinh hoang tàn đầy sinh vật biến dị.',
        description: 'Con tàu thám hiểm gặp nạn đẩy bạn xuống vùng đất đỏ rực ánh trăng máu. Thu thập phế liệu, dựng hàng rào năng lượng trước khi màn đêm buông xuống và hợp tác cùng đồng đội để gửi tín hiệu cầu cứu.',
        features: [
            'Chu kỳ ngày thu thập - đêm phòng thủ cực kỳ căng thẳng',
            'Chế tạo hơn 100 công cụ, bẫy điện và vũ khí sinh tồn',
            'Co-op trực tuyến 1–4 người chơi',
            'Hệ thống thời tiết bão bụi làm giảm tầm nhìn và ảnh hưởng radar'
        ],
        price: 292500,
        originalPrice: 390000,
        discount: 25,
        badge: 'Mới',
        rating: 4.7,
        reviewCount: 518,
        tag: 'Sinh Tồn',
        platforms: ['PC', 'PS5', 'Xbox'],
        developer: 'RedDust Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '14/09/2026',
        size: '31 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400', ram: '12 GB RAM', gpu: 'GTX 1660', storage: '31 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Ryzen 5 5600', ram: '16 GB RAM', gpu: 'RTX 3060', storage: '31 GB SSD' },
        reviews: [
            { user: 'MinhTriet', rating: 5, date: '16/12/2026', text: 'Ban đêm quái kéo tới thót tim luôn, chơi cùng bạn bè cực kỳ cuốn.' }
        ]
    },
    {
        id: 'astro-colony-zero',
        name: 'Astro Colony Zero',
        tagline: 'Xây dựng trạm không gian tự động hóa trên quỹ đạo hành tinh xa.',
        description: 'Thiết kế dây chuyền khai thác thiên thạch, kết nối các mô-đun sinh thái không trọng lực và mở rộng thuộc địa ngoài vũ trụ thành một thành phố bay phồn thịnh.',
        features: [
            'Tự do lắp ghép hàng trăm mô-đun trạm vũ trụ theo không gian 3D',
            'Hệ thống băng chuyền, robot vận chuyển và lò phản ứng hạt nhân',
            'Nghiên cứu công nghệ Terraform biến hành tinh chết thành hành tinh xanh',
            'Hỗ trợ Workshop chia sẻ bản thiết kế trạm'
        ],
        price: 340000,
        originalPrice: 340000,
        discount: 0,
        badge: 'Mới',
        rating: 4.8,
        reviewCount: 390,
        tag: 'Mô Phỏng',
        platforms: ['PC'],
        developer: 'Helios Lab',
        publisher: 'GamePortal Publishing',
        releaseDate: '02/10/2026',
        size: '16 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-8400', ram: '8 GB RAM', gpu: 'GTX 1050 Ti', storage: '16 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400', ram: '16 GB RAM', gpu: 'RTX 2060', storage: '16 GB SSD' },
        reviews: [
            { user: 'KhoaNguyen', rating: 5, date: '11/12/2026', text: 'Ngồi tối ưu dây chuyền sản xuất quên cả thời gian, cuốn cực kỳ!' }
        ]
    },
    {
        id: 'pixel-odyssey',
        name: 'Pixel Odyssey',
        tagline: 'Chuyến phiêu lưu pixel 2.5D ấm áp tìm lại những ký ức bị đánh mất.',
        description: 'Mang phong cách đồ họa pixel hiện đại kết hợp ánh sáng 3D lung linh, Pixel Odyssey đưa bạn qua các thị trấn ven biển, khu rừng phát sáng và những hầm ngục đầy câu đố thông minh.',
        features: [
            'Đồ họa HD-2D rực rỡ chạy mượt trên cả laptop văn phòng',
            'Hơn 20 giờ chơi với các câu đố môi trường sáng tạo',
            'Nhạc nền chiptune kết hợp piano đầy cảm xúc',
            'Nhiều kết thúc mở theo cách bạn giúp đỡ cư dân thị trấn'
        ],
        price: 126000,
        originalPrice: 180000,
        discount: 30,
        badge: 'Giảm Giá',
        rating: 4.9,
        reviewCount: 840,
        tag: 'Indie',
        platforms: ['PC', 'Switch'],
        developer: 'TinyStar Collective',
        publisher: 'IndieBridge',
        releaseDate: '11/08/2026',
        size: '4 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-7100', ram: '4 GB RAM', gpu: 'Intel UHD 620 / GT 1030', storage: '4 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-10400', ram: '8 GB RAM', gpu: 'GTX 1050', storage: '4 GB SSD' },
        reviews: [
            { user: 'NgocAnh', rating: 5, date: '17/12/2026', text: 'Game nhẹ mà đẹp xuất sắc, cốt truyện cảm động từ đầu đến cuối.' }
        ]
    },
    {
        id: 'titan-arena-online',
        name: 'Titan Arena Online',
        tagline: 'Đấu trường MOBA 5v5 thế hệ mới với các Titan khổng lồ bùng nổ giao tranh.',
        description: 'Chọn từ hơn 40 vị tướng sở hữu bộ kỹ năng định hướng chuẩn xác, kiểm soát bản đồ 3 đường và triệu hồi Titan bảo hộ để phá vỡ nhà chính đối phương.',
        features: [
            'Hoàn toàn miễn phí, mở khóa tướng nhanh qua nhiệm vụ hàng ngày',
            'Hệ thống ghép trận thông minh theo vị trí và bậc rank',
            'Chế độ Turbo 12 phút cho những trận đấu siêu tốc',
            'Tích hợp xem trực tiếp giải đấu Esports ngay trong game'
        ],
        price: 0,
        originalPrice: 0,
        discount: 0,
        badge: 'Miễn Phí',
        rating: 4.6,
        reviewCount: 2850,
        tag: 'MOBA',
        platforms: ['PC'],
        developer: 'Nexus Arena Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '25/07/2026',
        size: '24 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-9100', ram: '8 GB RAM', gpu: 'GT 1030', storage: '24 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-11400', ram: '16 GB RAM', gpu: 'GTX 1650', storage: '24 GB SSD' },
        reviews: [
            { user: 'BaoLongMOBA', rating: 5, date: '15/12/2026', text: 'Combat tổng cực mượt, thiết kế tướng sáng tạo không đụng hàng.' }
        ]
    },
    {
        id: 'chronos-enigma',
        name: 'Chronos Enigma',
        tagline: 'Bẻ cong dòng thời gian để giải mã những căn phòng cơ khí kỳ bí.',
        description: 'Sở hữu chiếc đồng hồ tua ngược thời gian, bạn có thể tạo ra bản sao quá khứ của chính mình để cùng kích hoạt công tắc, mở cổng dịch chuyển và khám phá bí mật tháp đồng hồ.',
        features: [
            'Hơn 70 màn giải đố cơ chế tua ngược và phân thân thời gian',
            'Không giới hạn thời gian suy nghĩ, thư giãn với âm thanh ambient',
            'Trình tạo màn chơi cho cộng đồng tự thiết kế câu đố',
            'Đạt 98% đánh giá tích cực từ người yêu thích dòng game logic'
        ],
        price: 192000,
        originalPrice: 240000,
        discount: 20,
        badge: 'Giảm Giá',
        rating: 4.9,
        reviewCount: 620,
        tag: 'Giải Đố',
        platforms: ['PC', 'Switch', 'PS5'],
        developer: 'Clockwork Mind',
        publisher: 'IndieBridge',
        releaseDate: '03/09/2026',
        size: '8 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-8100', ram: '4 GB RAM', gpu: 'GTX 750 Ti', storage: '8 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-10400', ram: '8 GB RAM', gpu: 'GTX 1050 Ti', storage: '8 GB SSD' },
        reviews: [
            { user: 'TriDung', rating: 5, date: '10/12/2026', text: 'Câu đố cực kỳ thông minh, giải xong màn nào thấy sướng màn đó!' }
        ]
    },
    {
        id: 'valkyrie-blade',
        name: 'Valkyrie Blade',
        tagline: 'Chặt chém combo tốc độ ánh sáng với hệ thống biến hình chiến giáp.',
        description: 'Hóa thân thành nữ chiến binh Valkyrie bảo vệ thành phố nổi Valhalla. Chuyển đổi mượt mà giữa 4 loại vũ khí thần thánh ngay giữa chuỗi combo trên không.',
        features: [
            'Chiến đấu hành động 60–144 FPS siêu mượt với hiệu ứng mãn nhãn',
            '4 vũ khí chính chuyển đổi tức thì tạo hàng trăm chuỗi combo',
            'Tháp thử thách 100 tầng săn trang bị hiếm',
            'Trang phục và cánh năng lượng có thể mở khóa qua thành tựu'
        ],
        price: 432000,
        originalPrice: 540000,
        discount: 20,
        badge: 'Hot',
        rating: 4.8,
        reviewCount: 795,
        tag: 'Hành Động RPG',
        platforms: ['PC', 'PS5'],
        developer: 'AetherStrike Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '19/10/2026',
        size: '48 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400', ram: '16 GB RAM', gpu: 'GTX 1660', storage: '48 GB SSD' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-12700', ram: '16 GB RAM', gpu: 'RTX 3070', storage: '48 GB SSD' },
        reviews: [
            { user: 'HaiYen', rating: 5, date: '18/12/2026', text: 'Combo trên không đẹp mê ly, tạo hình nhân vật đỉnh cao.' }
        ]
    },
    {
        id: 'frostbite-expedition',
        name: 'Frostbite Expedition',
        tagline: 'Chinh phục vùng cực băng giá, giữ lửa sinh tồn giữa bão tuyết -50°C.',
        description: 'Dẫn dắt đoàn thám hiểm vượt qua dãy núi băng vĩnh cửu. Quản lý nhiệt độ cơ thể, lương thực, tinh thần đồng đội và tìm kiếm trạm nghiên cứu bị vùi lấp dưới lớp tuyết dày.',
        features: [
            'Cơ chế mô phỏng thân nhiệt, sức gió và tuyết lở chân thực',
            'Nâng cấp xe trượt tuyết và lều sưởi di động',
            'Cốt truyện sinh tồn đầy những quyết định đạo đức khó khăn',
            'Chế độ Vô Tận thử thách kỷ lục ngày sống sót'
        ],
        price: 360000,
        originalPrice: 360000,
        discount: 0,
        badge: 'Mới',
        rating: 4.6,
        reviewCount: 310,
        tag: 'Sinh Tồn',
        platforms: ['PC', 'Xbox'],
        developer: 'PolarPeak Games',
        publisher: 'GamePortal Publishing',
        releaseDate: '01/11/2026',
        size: '27 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9400', ram: '8 GB RAM', gpu: 'GTX 1060', storage: '27 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Ryzen 5 5600', ram: '16 GB RAM', gpu: 'RTX 2060 Super', storage: '27 GB SSD' },
        reviews: [
            { user: 'TienDat', rating: 5, date: '05/12/2026', text: 'Ngồi phòng lạnh chơi game này cảm giác nhập vai cực mạnh!' }
        ]
    },
    {
        id: 'cyber-chess-tactics',
        name: 'Cyber Chess Tactics',
        tagline: 'Cờ chiến thuật theo lượt miễn phí với hiệu ứng kỹ năng công nghệ số.',
        description: 'Kết hợp cờ chiến thuật bàn lục giác với bộ bài nâng cấp cyber. Đọc bước đi đối thủ, bố trí đơn vị công-thủ hợp lý và leo hạng Thách Đấu hoàn toàn miễn phí.',
        features: [
            'Miễn phí hoàn toàn với hơn 60 quân cờ có thể sưu tầm',
            'Chế độ Ranked, Đấu Nhanh và Giải Đố Cờ Hàng Ngày',
            'Chơi chéo đa nền tảng nhẹ nhàng, chạy mượt mọi cấu hình',
            'Hệ thống replay phân tích nước đi sai lầm'
        ],
        price: 0,
        originalPrice: 0,
        discount: 0,
        badge: 'Miễn Phí',
        rating: 4.7,
        reviewCount: 1120,
        tag: 'Chiến Thuật',
        platforms: ['PC', 'Switch'],
        developer: 'LogicGrid Labs',
        publisher: 'GamePortal Publishing',
        releaseDate: '21/08/2026',
        size: '6 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-6100', ram: '4 GB RAM', gpu: 'Intel HD 530', storage: '6 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-10400', ram: '8 GB RAM', gpu: 'GTX 1050', storage: '6 GB' },
        reviews: [
            { user: 'MinhQuan', rating: 5, date: '13/12/2026', text: 'Cực kỳ hack não, mỗi ván chỉ 10 phút mà suy nghĩ căng đét.' }
        ]
    },
    {
        id: 'street-hoops-pro',
        name: 'Street Hoops Pro',
        tagline: 'Bóng rổ 3v3 đường phố bùng nổ với những cú úp rổ không trọng lực.',
        description: 'Tạo cầu thủ phong cách hip-hop của riêng bạn, luyện những cú ném 3 điểm chuẩn xác và thống trị các sân rổ ngoài trời tại nhiều thành phố lớn.',
        features: [
            'Chế độ 1v1, 3v3 trực tuyến và giải đấu khu phố cuối tuần',
            'Hàng trăm trang phục, giày sneaker và kiểu ăn mừng độc đáo',
            'Hệ thống căn lực ném mượt mà, dễ chơi cùng tay cầm hoặc bàn phím',
            'Chế độ Career leo từ sân tập lên ngôi sao đường phố'
        ],
        price: 195000,
        originalPrice: 260000,
        discount: 25,
        badge: 'Giảm Giá',
        rating: 4.5,
        reviewCount: 445,
        tag: 'Thể Thao',
        platforms: ['PC', 'PS5', 'Xbox', 'Switch'],
        developer: 'RimShot Interactive',
        publisher: 'GamePortal Publishing',
        releaseDate: '09/09/2026',
        size: '15 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-9100', ram: '8 GB RAM', gpu: 'GTX 960', storage: '15 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-11400', ram: '16 GB RAM', gpu: 'GTX 1660', storage: '15 GB SSD' },
        reviews: [
            { user: 'PhongBasket', rating: 4, date: '02/12/2026', text: 'Chơi 3v3 với nhóm bạn vui nổ trời, hiệu ứng dunk quá cháy.' }
        ]
    },
    {
        id: 'phantom-whisper',
        name: 'Phantom Whisper',
        tagline: 'Giải mã biệt thự bị bỏ hoang chỉ với ánh đèn pin và máy ghi âm.',
        description: 'Một tựa game kinh dị tâm lý góc nhìn thứ nhất không lạm dụng jump-scare rẻ tiền, thay vào đó xây dựng bầu không khí rùng rợn qua âm thanh 3D và những bí mật gia tộc đen tối.',
        features: [
            'Âm thanh vòm 3D định hướng từng tiếng bước chân sau lưng',
            'Sử dụng máy thu sóng EVP để lắng nghe manh mối từ quá khứ',
            '3 kết thúc khác nhau tùy lượng bằng chứng bạn thu thập',
            'Đồ họa ánh sáng ray-tracing chân thực trong bóng tối'
        ],
        price: 320000,
        originalPrice: 320000,
        discount: 0,
        badge: '',
        rating: 4.7,
        reviewCount: 495,
        tag: 'Kinh Dị',
        platforms: ['PC', 'PS5'],
        developer: 'MistVeil Studio',
        publisher: 'GamePortal Publishing',
        releaseDate: '30/10/2026',
        size: '24 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-9400', ram: '8 GB RAM', gpu: 'GTX 1060', storage: '24 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-12400', ram: '16 GB RAM', gpu: 'RTX 3060', storage: '24 GB SSD' },
        reviews: [
            { user: 'AnNhien', rating: 5, date: '14/12/2026', text: 'Đeo tai nghe chơi lúc nửa đêm nổi da gà thật sự, cốt truyện rất cuốn.' }
        ]
    },
    {
        id: 'skyward-artisans',
        name: 'Skyward Artisans',
        tagline: 'Chế tạo khinh khí cầu, giao thương bầu trời và trang trí xưởng bay.',
        description: 'Tựa game indie thư giãn tuyệt đẹp nơi bạn trở thành thợ thủ công trên bầu trời. Thu thập mây tinh thể, nâng cấp con tàu bay và khám phá những vùng đất bình yên.',
        features: [
            'Nhịp độ thư giãn, không áp lực chiến đấu hay giới hạn giờ chơi',
            'Tùy biến nội thất và cánh buồm cho xưởng bay của riêng bạn',
            'Chụp ảnh phong cảnh trên không với chế độ Photo Mode chuyên sâu',
            'Hỗ trợ chơi Co-op nhẹ nhàng cùng 1 người bạn'
        ],
        price: 176000,
        originalPrice: 220000,
        discount: 20,
        badge: 'Giảm Giá',
        rating: 4.8,
        reviewCount: 570,
        tag: 'Indie',
        platforms: ['PC', 'Switch'],
        developer: 'CloudCraft Works',
        publisher: 'IndieBridge',
        releaseDate: '17/08/2026',
        size: '9 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i3-8100', ram: '8 GB RAM', gpu: 'GTX 950', storage: '9 GB' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i5-10400', ram: '8 GB RAM', gpu: 'GTX 1650', storage: '9 GB SSD' },
        reviews: [
            { user: 'LanAnh', rating: 5, date: '12/12/2026', text: 'Sau giờ học làm về mở game này bay giữa mây trời xả stress tuyệt vời.' }
        ]
    },
    {
        id: 'mech-assault-omega',
        name: 'Mech Assault Omega',
        tagline: 'Điều khiển cỗ máy chiến đấu 20 tấn càn quét chiến trường tương lai.',
        description: 'Lắp ráp từng bộ phận khung giáp, tên lửa dẫn đường và pháo plasma cho chiến giáp Omega. Phá hủy công trình đối phương trong chiến dịch hoành tráng hoặc đấu trường Mech 4v4.',
        features: [
            'Tùy biến sâu từng bộ phận tay, chân, lõi năng lượng và vũ khí vai',
            'Môi trường chiến trường có thể phá hủy hoàn toàn',
            'Hỗ trợ chế độ chiến dịch 20 màn + PvP 4v4 xếp hạng',
            'Cảm giác điều khiển nặng đô nhưng bùng nổ nhờ bộ đẩy phản lực'
        ],
        price: 343000,
        originalPrice: 490000,
        discount: 30,
        badge: 'Hot',
        rating: 4.8,
        reviewCount: 685,
        tag: 'Bắn Súng',
        platforms: ['PC', 'PS5', 'Xbox'],
        developer: 'Titanium Core',
        publisher: 'GamePortal Publishing',
        releaseDate: '07/11/2026',
        size: '56 GB',
        ext: 'svg',
        minSpecs: { os: 'Windows 10 64-bit', cpu: 'Intel Core i5-10400', ram: '16 GB RAM', gpu: 'GTX 1660 Super', storage: '56 GB SSD' },
        recSpecs: { os: 'Windows 11 64-bit', cpu: 'Intel Core i7-12700', ram: '16 GB RAM', gpu: 'RTX 3070', storage: '56 GB NVMe SSD' },
        reviews: [
            { user: 'TuanMech', rating: 5, date: '18/12/2026', text: 'Fan robot chiến đấu không thể bỏ qua, bắn tên lửa loạt sướng mắt cực kỳ!' }
        ]
    }
].map(function (g) {
    var ext = g.ext || 'svg';
    g.href = 'game-detail.html?id=' + g.id;
    g.legacyHref = 'chi-tiet-' + g.id + '.html';
    g.image = 'images/' + g.id + '.' + ext;
    g.heroImage = 'images/' + g.id + '-hero.' + ext;
    g.screenshots = [
        'images/' + g.id + '-1.' + ext,
        'images/' + g.id + '-2.' + ext,
        'images/' + g.id + '-3.' + ext
    ];
    return g;
});

window.GP_NEWS = [
    {
        id: 'cyber-season-2026',
        title: 'Bùng Nổ Mùa Giải Cyber 2026: Mở Khóa Ưu Đãi Lên Tới 30% & Mã CYBER25',
        category: 'Cập Nhật',
        date: '19/12/2026',
        author: 'Ban Biên Tập GamePortal',
        readTime: '3 phút đọc',
        image: 'images/news-1.svg',
        summary: 'Sự kiện lớn nhất cuối năm mang đến hàng loạt tựa game giảm giá sâu, cùng mã giảm giá CYBER25 giảm thêm 25% cho toàn bộ giỏ hàng.',
        content: [
            'Mùa lễ hội cuối năm đã chính thức khởi động trên GamePortal với chủ đề Cyber Aurora 2026. Hơn nửa kho game đang được áp dụng mức giảm trực tiếp từ 20% đến 30%, bao gồm các siêu phẩm như Neon Cyberpunk 2088, Apex Overdrive và Mech Assault Omega.',
            'Đặc biệt, người dùng có thể kết hợp ngay mã giảm giá CYBER25 hoặc WELCOME20 tại ngăn kéo Giỏ Hàng để nhân đôi ưu đãi mô phỏng, nhanh chóng lấp đầy Thư Viện Game cá nhân.',
            'Ngoài cửa hàng, mục Mini-Game Arcade cũng đã cập nhật 4 trò chơi giải trí ngay trên trình duyệt để bạn thử sức phá kỷ lục điểm số.'
        ]
    },
    {
        id: 'titan-championship-open',
        title: 'Giải Đấu Titan Arena Championship Đông Nam Á Chính Thức Mở Đăng Ký',
        category: 'Esports',
        date: '16/12/2026',
        author: 'Phòng Esports GP',
        readTime: '4 phút đọc',
        image: 'images/news-2.svg',
        summary: 'Cộng đồng Titan Arena Online và Velocity Strike chuẩn bị bước vào vòng loại mùa đông với thể thức 5v5 loại trực tiếp đầy kịch tính.',
        content: [
            'Titan Arena Online vừa cán mốc hơn 2.800 lượt đánh giá tích cực chỉ sau vài tháng ra mắt. Để tri ân người chơi, giải đấu Titan Arena Championship chính thức khởi tranh vào cuối tháng này.',
            'Bản cập nhật cân bằng mới nhất cũng điều chỉnh nhẹ sát thương đầu trận của nhóm tướng Xạ Thủ, giúp nhịp độ giao tranh ở đường dưới diễn ra sôi động hơn ngay từ phút thứ 3.',
            'Nếu bạn chưa tải game, Titan Arena Online và Velocity Strike đều đang phát hành miễn phí 100% trên GamePortal.'
        ]
    },
    {
        id: 'top-indie-2026',
        title: 'Top Tựa Game Indie Sáng Tạo Đáng Chơi Nhất Trên GamePortal',
        category: 'Đánh Giá',
        date: '12/12/2026',
        author: 'Minh Anh Review',
        readTime: '5 phút đọc',
        image: 'images/news-3.svg',
        summary: 'Không cần cấu hình khủng, những cái tên như Pixel Odyssey, Chronos Enigma và Skyward Artisans đang chiếm trọn cảm tình của game thủ.',
        content: [
            'Năm 2026 chứng kiến sự lên ngôi mạnh mẽ của các studio độc lập. Chỉ với dung lượng dưới 10 GB và yêu cầu phần cứng thân thiện, các tựa game indie mang lại trải nghiệm nghệ thuật khác biệt.',
            'Pixel Odyssey ghi điểm nhờ phong cách đồ họa HD-2D ấm áp và câu chuyện chạm đến cảm xúc. Trong khi đó, Chronos Enigma thử thách trí tuệ với cơ chế phân thân thời gian độc nhất vô nhị.',
            'Nếu bạn cần một tựa game nhẹ nhàng để thư giãn cuối ngày, Skyward Artisans với chuyến bay trên khinh khí cầu chắc chắn là lựa chọn hoàn hảo.'
        ]
    },
    {
        id: 'optimize-fps-guide',
        title: 'Hướng Dẫn Tối Ưu FPS & Kiểm Tra Cấu Hình Cho PC Tầm Trung',
        category: 'Hướng Dẫn',
        date: '08/12/2026',
        author: 'Kỹ Thuật GP',
        readTime: '4 phút đọc',
        image: 'images/news-4.svg',
        summary: 'Mẹo điều chỉnh đồ họa, bật nâng cấp độ phân giải và kiểm tra tương thích phần cứng trước khi mua game hành động nặng.',
        content: [
            'Trước khi tải các tựa game thế giới mở như Neon Cyberpunk 2088 hay Valkyrie Blade, việc hiểu rõ cấu hình tối thiểu và đề nghị giúp bạn có trải nghiệm mượt mà nhất.',
            'Mẹo nhanh để tăng từ 15–25% FPS mà không làm giảm nhiều chất lượng hình ảnh: giảm Shadow Quality từ Ultra xuống Medium, bật chế độ Texture High (nếu GPU có từ 6GB VRAM trở lên) và tắt Motion Blur.',
            'Bạn có thể sử dụng công cụ Kiểm Tra Cấu Hình Nhanh tại trang Hỗ Trợ của GamePortal để xem ngay danh sách các game phù hợp với máy tính của mình.'
        ]
    },
    {
        id: 'crimson-horizon-patch',
        title: 'Bản Vá 1.4 Crimson Horizon: Bổ Sung Chế Độ Co-op 4 Người & Bản Đồ Hầm Mỏ',
        category: 'Cập Nhật',
        date: '04/12/2026',
        author: 'RedDust Studio',
        readTime: '3 phút đọc',
        image: 'images/crimson-horizon.svg',
        summary: 'Bản cập nhật miễn phí mang đến khu vực lòng đất mới đầy tài nguyên hiếm và bẫy phòng thủ điện từ.',
        content: [
            'Sau phản hồi tích cực từ cộng đồng sinh tồn, Crimson Horizon phiên bản 1.4 mở rộng thêm hệ thống đường hầm bỏ hoang bên dưới bề mặt hành tinh đỏ.',
            'Người chơi cần mang theo pin dự phòng và đèn pha công suất cao khi khám phá khu vực mới, nơi chứa nhiều quặng năng lượng dùng để chế tạo súng trường xung điện.'
        ]
    },
    {
        id: 'valkyrie-combo-tips',
        title: 'Làm Chủ Hệ Thống Chuyển Vũ Khí Trong Valkyrie Blade Cho Người Mới',
        category: 'Hướng Dẫn',
        date: '28/11/2026',
        author: 'Hải Yến Gaming',
        readTime: '4 phút đọc',
        image: 'images/valkyrie-blade.svg',
        summary: 'Bí quyết kết nối 4 loại vũ khí trên không để duy trì hạng S+ và chinh phục Tháp 100 Tầng.',
        content: [
            'Điểm đặc sắc nhất của Valkyrie Blade là cơ chế hủy động tác thừa khi đổi vũ khí. Ngay khi kết thúc đòn hất tung bằng Thương Ánh Sáng, hãy chuyển ngay sang Song Kiếm để giữ mục tiêu trên không.',
            'Đừng quên nâng cấp kỹ năng Né Hoàn Hảo ở nhánh Tinh Anh để làm chậm thời gian trong 2 giây sau mỗi pha né sát nút.'
        ]
    }
];

window.GP_FAQS = [
    {
        q: 'GamePortal hoạt động như thế nào? Thanh toán có mất tiền thật không?',
        a: 'GamePortal là cổng phân phối và khám phá game chạy hoàn toàn trên trình duyệt bằng JavaScript thuần. Mọi thao tác đăng ký, giỏ hàng, áp dụng mã giảm giá và thanh toán đều ở chế độ mô phỏng để trải nghiệm — hoàn toàn không trừ tiền thật.'
    },
    {
        q: 'Làm thế nào để sử dụng mã giảm giá khi mua game?',
        a: 'Sau khi thêm game vào Giỏ Hàng, bạn bấm nút Giỏ Hàng ở thanh menu trên cùng, nhập mã như GAMEPORTAL10 (-10%), WELCOME20 (-20%), WEEKEND15 (-15%) hoặc CYBER25 (-25%) rồi bấm Áp dụng trước khi Thanh Toán.'
    },
    {
        q: 'Tôi có thể xem lại các game đã mua và lịch sử đơn hàng ở đâu?',
        a: 'Sau khi đăng nhập, bạn bấm vào mục Thư Viện hoặc tên tài khoản trên thanh menu để mở trang Thư Viện & Hồ Sơ. Tại đây có đầy đủ các tab: Thư Viện Game, Yêu Thích (Wishlist), Lịch Sử Đơn Hàng và Hồ Sơ.'
    },
    {
        q: 'Dữ liệu tài khoản, đánh giá và điểm cao Mini-Game được lưu ở đâu?',
        a: 'Toàn bộ dữ liệu (tài khoản demo, thư viện game, giỏ hàng, wishlist, bình luận đánh giá, lịch sử đơn hàng và kỷ lục Mini-Game) được lưu cục bộ trong localStorage của trình duyệt hiện tại.'
    },
    {
        q: 'Có tài khoản dùng thử nhanh mà không cần đăng ký không?',
        a: 'Có! Tại trang Đăng Nhập, bạn có thể bấm nút "Đăng Nhập Nhanh (Tài Khoản Demo)" để vào ngay với tài khoản mẫu đã có sẵn dữ liệu trải nghiệm.'
    },
    {
        q: 'Làm sao để thay đổi tông màu giao diện của website?',
        a: 'Ở góc phải thanh điều hướng (hoặc trong menu di động), bạn có thể bấm nút chọn Giao diện (Aurora, Sunset, Emerald hoặc Sáng) để đổi bảng màu yêu thích theo thời gian thực.'
    }
];
