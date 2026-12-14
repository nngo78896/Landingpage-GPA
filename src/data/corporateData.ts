/**
 * @file src/corporate/data/corporateData.ts
 * @description Dữ liệu độc lập 100% cho Corporate Landing Page (Công Ty TNHH Gia Phúc Ân — GPA Tools). Không phụ thuộc, không gọi API hay liên kết sang website bán hàng hoặc trang Admin.
 */

export interface CorporateHeroMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
}

export interface TrustPillarItem {
  id: string;
  metric: string;
  title: string;
  detail: string;
}

export interface CoreProductGroupCard {
  id: string;
  index: string;
  title: string;
  summary: string;
  specsHighlight: string;
  brandsText: string;
  imageUrl: string;
  typicalModels: {
    name: string;
    sku: string;
    spec: string;
    referencePrice: string;
  }[];
}

export interface CorporateTradeSolution {
  id: string;
  title: string;
  audience: string;
  summary: string;
  recommendedSkus: string[];
  deliverables: string[];
}

export interface WhyChoosePillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  commitment: string;
}

export interface CapabilityProcessStep {
  id: string;
  step: string;
  title: string;
  summary: string;
  slaLabel: string;
}

export interface SectorEquipmentProfile {
  id: string;
  sectorName: string;
  title: string;
  scopeSummary: string;
  solutionId: string;
  imageUrl: string;
  featuredConfigs: {
    name: string;
    sku: string;
    referencePrice: string;
  }[];
}

export interface CorporateFieldReview {
  id: string;
  title: string;
  reviewer: string;
  duration: string;
  viewsLabel: string;
  testedProductName: string;
  highlights: string[];
}

export const CORPORATE_ENTITY = {
  brandName: 'GPA TOOLS',
  legalName: 'Công Ty TNHH Gia Phúc Ân',
  shortTagline: 'Đối tác cung ứng công cụ kỹ thuật & thiết bị công nghiệp chính hãng',
  address: '352 Độc Lập (QL 51), Phường Phú Mỹ, TX Phú Mỹ',
  cityLabel: 'TX Phú Mỹ, Bà Rịa - Vũng Tàu',
  hotlineDisplay: '1800-6868',
  phoneDisplay: '0977446556',
  email: 'sale.giaphucan@gmail.com',
  zaloUrl: 'https://zalo.me/0977446556',
  hoursPurchase: 'Mua hàng: 8h - 22h',
  hoursWarranty: 'Bảo hành: 8h - 17h',
  logoSrc: '/assets/aistudio/Thi_t_k__ch_a_c__t_n_08ed3828.png',
  heroWorkshopImage: '/assets/images/hero_power_tools_workshop_1796048679878.jpg',
} as const;

export const CORPORATE_HERO_METRICS: CorporateHeroMetric[] = [
  {
    id: 'years',
    value: '9 Năm',
    label: 'Hoạt động liên tục',
    sublabel: 'Phục vụ xưởng cơ khí, thợ chuyên nghiệp & nhà thầu',
  },
  {
    id: 'capacity',
    value: '30.000',
    label: 'Công suất bộ sản phẩm / 24h',
    sublabel: 'Sẵn kho điều phối liên tỉnh toàn quốc',
  },
  {
    id: 'delivered',
    value: '21.254.572+',
    label: 'Bộ sản phẩm đã cung ứng',
    sublabel: 'Kiểm định tải & tem bảo hành chính hãng',
  },
];

export const CORPORATE_TRUST_PILLARS: TrustPillarItem[] = [
  {
    id: 'authentic-qr',
    metric: '100%',
    title: 'Chính hãng tem QR',
    detail: 'Đền 200% giá trị nếu phát hiện hàng giả',
  },
  {
    id: 'vat-invoice',
    metric: 'VAT 100%',
    title: 'Hóa đơn điện tử trong ngày',
    detail: 'Đầy đủ chứng từ xuất kho cho doanh nghiệp',
  },
  {
    id: 'exchange-15',
    metric: '15 ngày',
    title: 'Đổi mới tận nơi',
    detail: 'Hỗ trợ 1 đổi 1 nếu phát sinh lỗi kỹ thuật',
  },
  {
    id: 'fast-ship',
    metric: '2 giờ',
    title: 'Giao nhanh & Đồng kiểm',
    detail: 'Chạy thử máy không tải trước khi thanh toán',
  },
  {
    id: 'warranty-63',
    metric: '63 tỉnh',
    title: 'Bảo hành điện tử theo SĐT',
    detail: 'Theo dõi thời hạn 6–36 tháng không cần giữ giấy',
  },
];

export const CORPORATE_WORKSHOP_SLIDES = [
  {
    src: '/assets/images/hero_power_tools_workshop_1796048679878.jpg',
    caption: 'Showroom & Kho thiết bị GPA Tools chính hãng tại TX Phú Mỹ',
  },
  {
    src: '/assets/images/stick_welder_machine_1796877553490.jpg',
    caption: 'Kiểm định hồ quang & dòng hàn thực tế tại khu thử tải',
  },
  {
    src: '/assets/images/product_cordless_drill_1796048679613.jpg',
    caption: 'Đồng bộ hệ sinh thái pin 18V / M21 dòng xả cao',
  },
  {
    src: '/assets/images/product_laser_level_1796048680399.jpg',
    caption: 'Hiệu chuẩn thiết bị cân bằng laser & đo lường công trình',
  },
];

export const CORE_PRODUCT_GROUPS: CoreProductGroupCard[] = [
  {
    id: 'group-welder',
    index: '01',
    title: 'Máy hàn & Cắt công nghiệp',
    summary:
      'Máy hàn Que Inverter, MIG CO2 / không khí, TIG Inox, Plasma và phụ kiện dây hàn đồng bộ cho xưởng.',
    specsHighlight: 'IGBT 200A – 315A · Bảo hành 12–24 tháng',
    brandsText: 'Jasic · Dekton · Total · Hukan',
    imageUrl: '/assets/images/mig_welder_machine_1796877553950.jpg',
    typicalModels: [
      {
        name: 'Máy hàn Inverter Jasic ZX7-200E',
        sku: 'JS-ZX7-200E',
        spec: '200A · Que 2.5–3.2mm liên tục',
        referencePrice: '2.650.000đ',
      },
      {
        name: 'Máy hàn MIG không dùng khí Dekton MIG-250 Mini',
        sku: 'DK-MIG250-MINI',
        spec: '250A · Cuộn dây lõi thuốc 1–5kg',
        referencePrice: '3.490.000đ',
      },
      {
        name: 'Máy cắt Plasma công nghiệp',
        sku: 'GPA-PLASMA-60',
        spec: 'Cắt thép / Inox dày 8mm – 25mm',
        referencePrice: '7.800.000đ',
      },
    ],
  },
  {
    id: 'group-cordless',
    index: '02',
    title: 'Hệ sinh thái Dụng cụ Pin',
    summary:
      'Khoan pin không chổi than, siết bu lông 330–881Nm, mài pin và bộ pin sạc xả cao dùng chung hệ chân pin.',
    specsHighlight: '12V – 21V Brushless · Chân pin M21 / LXT / M18',
    brandsText: 'Milwaukee · DeWalt · Makita · Hukan',
    imageUrl: '/assets/images/product_cordless_drill_1796048679613.jpg',
    typicalModels: [
      {
        name: 'Máy khoan búa pin 18V Milwaukee M18 FPD3',
        sku: 'MK-M18-FPD3',
        spec: '158 Nm · Cảm biến chống vặn cổ tay AutoStop',
        referencePrice: '4.290.000đ',
      },
      {
        name: 'Máy siết bu lông pin Dekton M21-IW550Pro',
        sku: 'DK-IW550PRO',
        spec: '550 Nm · Chân pin phổ thông M21',
        referencePrice: '1.850.000đ',
      },
      {
        name: 'Combo Pin 4.0Ah / 5.0Ah & Sạc nhanh M21',
        sku: 'DK-M21-COMBO',
        spec: 'Cell dòng xả cao có mạch cân bằng nhiệt',
        referencePrice: '1.450.000đ',
      },
    ],
  },
  {
    id: 'group-electric',
    index: '03',
    title: 'Dụng cụ Điện & Gia công',
    summary:
      'Khoan đục bê tông 17–30mm, máy mài góc, máy cắt sắt bàn 355mm và motor công suất cao vận hành liên tục.',
    specsHighlight: '220V / 380V · Chống quá tải công trường',
    brandsText: 'Makita · Bosch · DCK · Total',
    imageUrl: '/assets/images/product_angle_grinder_1796048679713.jpg',
    typicalModels: [
      {
        name: 'Máy cắt sắt bàn 355mm Makita LW1401',
        sku: 'MT-LW1401',
        spec: '2.200W · Đá cắt 355mm kẹp phôi nhanh',
        referencePrice: '3.650.000đ',
      },
      {
        name: 'Máy đục bê tông 17mm DCK KZG06-6',
        sku: 'DCK-KZG06-6',
        spec: '1.350W · Lực đập 16.8J chuyên phá tường',
        referencePrice: '2.390.000đ',
      },
      {
        name: 'Máy mài góc 100mm công tắc trượt',
        sku: 'BS-GWS-900',
        spec: '900W · Có bảo vệ chống khởi động lại',
        referencePrice: '1.190.000đ',
      },
    ],
  },
  {
    id: 'group-laser',
    index: '04',
    title: 'Cân bằng Laser & Đo lường',
    summary:
      'Máy cân mực 12 tia xanh ngoài trời, thước đo khoảng cách laser, ampe kìm True-RMS và thiết bị kiểm tra điện.',
    specsHighlight: 'Sai số ±1.5mm · Chuẩn đo lường CAT III',
    brandsText: 'Akuza · Bosch · Milwaukee · Makita',
    imageUrl: '/assets/images/product_laser_level_1796048680399.jpg',
    typicalModels: [
      {
        name: 'Máy cân mực Laser 12 tia xanh Akuza AK-12D Pro',
        sku: 'AK-12D-PRO',
        spec: 'Tia LED siêu sáng ngoài trời · Kèm chân & pin',
        referencePrice: '1.950.000đ',
      },
      {
        name: 'Thước đo khoảng cách Laser 50m',
        sku: 'BS-GLM-50',
        spec: 'Đo chiều dài, diện tích, thể tích ±1.5mm',
        referencePrice: '2.150.000đ',
      },
      {
        name: 'Ampe kìm True-RMS chuẩn CAT III 600V',
        sku: 'TT-TMT-4600',
        spec: 'Đo dòng AC/DC không cần cắt dây',
        referencePrice: '890.000đ',
      },
    ],
  },
  {
    id: 'group-washer',
    index: '05',
    title: 'Xịt rửa áp lực & Khí nén',
    summary:
      'Máy rửa xe chỉnh áp motor cảm ứng từ lõi đồng, máy nén khí không dầu giảm âm và dây hơi cho gara, bảo trì.',
    specsHighlight: 'Áp lực 150 Bar · Nén khí <65dB',
    brandsText: 'Dekton · Bosch · Total · DCK',
    imageUrl: '/assets/images/product_pressure_washer_1796048680528.jpg',
    typicalModels: [
      {
        name: 'Máy rửa xe chỉnh áp Dekton DK-CWR2800F',
        sku: 'DK-CWR2800F',
        spec: '2.800W · Motor cảm ứng từ · Áp lực 150 Bar',
        referencePrice: '2.590.000đ',
      },
      {
        name: 'Máy nén khí không dầu giảm âm 30L Dekton',
        sku: 'DK-AC3930',
        spec: 'Độ ồn <65dB · Nạp hơi nhanh 2 đầu ra',
        referencePrice: '2.790.000đ',
      },
      {
        name: 'Dây xịt lõi thép & Cuộn dây hơi tự thu 15m',
        sku: 'GPA-HOSE-15',
        spec: 'Khớp nối nhanh đồng chịu áp cao',
        referencePrice: '650.000đ',
      },
    ],
  },
  {
    id: 'group-handtools',
    index: '06',
    title: 'Đồ nghề Cr-V & Bảo hộ',
    summary:
      'Bộ tuýp sửa chữa 108 chi tiết, kìm cách điện VDE 1000V, thang nhôm EN131 và trang bị bảo hộ đạt chuẩn.',
    specsHighlight: 'Thép Cr-V · Cách điện 1000V – 35kV',
    brandsText: 'Stanley · Total · Milwaukee · Nikawa',
    imageUrl: '/assets/images/product_hand_tool_set_1796048681253.jpg',
    typicalModels: [
      {
        name: 'Bộ tuýp đồ nghề 108 chi tiết thép Cr-V Total',
        sku: 'TT-THT141108',
        spec: 'Khay đúc định hình 1/4" & 1/2" chống gỉ',
        referencePrice: '1.680.000đ',
      },
      {
        name: 'Bộ kìm & tua vít cách điện VDE 1000V Stanley',
        sku: 'ST-INS-7PC',
        spec: 'Đạt chuẩn an toàn điện áp cao VDE / IEC',
        referencePrice: '1.250.000đ',
      },
      {
        name: 'Thang nhôm rút đôi chữ A Nikawa EN131',
        sku: 'NK-44AI-PRI',
        spec: 'Hợp kim nhôm dày chịu tải 150kg',
        referencePrice: '3.150.000đ',
      },
    ],
  },
];

export const CORPORATE_TRADE_SOLUTIONS: CorporateTradeSolution[] = [
  {
    id: 'sol-co-khi',
    title: 'Trọn bộ Thợ Cơ khí & Hàn sắt',
    audience: 'Xưởng cơ khí · Kết cấu thép',
    summary:
      'Máy hàn Inverter / MIG không khí, máy cắt sắt bàn 355mm, mài góc 100mm và mặt nạ hàn tự tối.',
    recommendedSkus: ['JS-ZX7-200E', 'DK-MIG250-MINI', 'MT-LW1401'],
    deliverables: ['Kiểm tra dòng hàn thực tế 2.5–3.2mm', 'Đầy đủ kìm hàn, kẹp mass & phụ kiện tiêu hao'],
  },
  {
    id: 'sol-dien-nuoc',
    title: 'Giải pháp Thợ Điện nước & Điều hòa',
    audience: 'Nhà thầu M&E · Lắp đặt HVAC',
    summary:
      'Khoan pin 18V không chổi than, laser 12 tia xanh, kìm cách điện 1000V và máy hút bụi đồng bộ.',
    recommendedSkus: ['MK-M18-FPD3', 'ST-INS-7PC', 'AK-12D-PRO'],
    deliverables: ['Đồng bộ chân pin M21/18V cho cả đội thợ', 'Tối ưu trọng lượng thao tác trên cao'],
  },
  {
    id: 'sol-gara',
    title: 'Thiết bị Tiệm Sửa xe & Gara Ô tô',
    audience: 'Sửa xe máy · Bảo dưỡng ô tô',
    summary:
      'Súng siết bu lông pin 550–881Nm, bộ tuýp 108 chi tiết Cr-V và máy nén khí giảm âm 30L.',
    recommendedSkus: ['DK-IW550PRO', 'TT-THT141108', 'DK-AC3930'],
    deliverables: ['Lực mở ốc bánh xe tải nhẹ ổn định', 'Khí nén sạch không dầu, vận hành êm'],
  },
  {
    id: 'sol-xay-dung',
    title: 'Bộ máy Thợ Xây dựng & Ốp lát',
    audience: 'Hoàn thiện nội thất · Cải tạo',
    summary:
      'Máy cân mực 12 tia xanh ngoài trời, máy đục bê tông 17mm và thang nhôm rút chữ A EN131.',
    recommendedSkus: ['AK-12D-PRO', 'DCK-KZG06-6', 'NK-44AI-PRI'],
    deliverables: ['Lấy cốt nhanh rõ tia dưới nắng', 'Thang chịu tải chuẩn an toàn EN131'],
  },
  {
    id: 'sol-nha-xuong',
    title: 'Bộ Bảo trì & Vệ sinh Nhà xưởng',
    audience: 'Tổ bảo trì nhà máy · Khu công nghiệp',
    summary:
      'Máy rửa xe chỉnh áp 2800W, máy hút bụi công nghiệp thùng Inox và bộ dụng cụ bảo dưỡng tổng hợp.',
    recommendedSkus: ['DK-CWR2800F', 'VC-ST-23L', 'TT-THT141108'],
    deliverables: ['Xịt rửa máy móc chỉnh áp an toàn', 'Chứng từ VAT & phiếu nghiệm thu đầy đủ'],
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'why-origin',
    index: '01',
    title: 'Đại lý ủy quyền minh bạch nguồn gốc',
    summary:
      'Mỗi máy xuất kho đều có tem chống giả QR và phiếu nghiệm thu từ các hãng Jasic, Dekton, Makita, Milwaukee, Bosch, DeWalt.',
    commitment: 'Đền 200% nếu phát hiện hàng giả hoặc hàng kém chất lượng',
  },
  {
    id: 'why-sync',
    index: '02',
    title: 'Tư vấn đồng bộ chân pin & phụ kiện tiêu hao',
    summary:
      'Đội ngũ kỹ thuật tối ưu cấu hình theo cùng chuẩn pin (M21 / 18V), giảm chi phí đầu tư pin sạc dự phòng cho tổ đội nhiều người.',
    commitment: 'Kỹ thuật viên hỗ trợ chọn đúng công suất trước khi chốt đơn',
  },
  {
    id: 'why-b2b-policy',
    index: '03',
    title: 'Báo giá doanh nghiệp & Xuất VAT trong ngày',
    summary:
      'Áp dụng mức chiết khấu theo số lượng từ 5 thiết bị trở lên, kèm hợp đồng, biên bản giao nhận và hóa đơn VAT điện tử.',
    commitment: 'Phản hồi bảng báo giá chi tiết trong giờ làm việc',
  },
  {
    id: 'why-warranty',
    index: '04',
    title: 'Bảo hành điện tử 1 chạm & Hỗ trợ bảo dưỡng',
    summary:
      'Kích hoạt bảo hành theo số điện thoại mua hàng, kiểm tra nội trở cell pin miễn phí và sẵn kho phụ kiện thay thế tại cửa hàng.',
    commitment: 'Đổi mới trong 15 ngày và bảo hành 6–36 tháng toàn quốc',
  },
];

export const CAPABILITY_PROCESS_STEPS: CapabilityProcessStep[] = [
  {
    id: 'step-intake',
    step: 'Bước 01',
    title: 'Tiếp nhận danh mục vật tư',
    summary:
      'Doanh nghiệp gửi danh sách thiết bị hoặc mô tả hạng mục thi công qua Form, Hotline hoặc Zalo.',
    slaLabel: 'Tiếp nhận 8h – 22h',
  },
  {
    id: 'step-quote',
    step: 'Bước 02',
    title: 'Tư vấn cấu hình & Báo giá VAT',
    summary:
      'Kỹ thuật đối chiếu tải làm việc thực tế, đề xuất model đồng bộ chân pin và gửi báo giá chi tiết.',
    slaLabel: 'Chiết khấu từ 5 máy',
  },
  {
    id: 'step-delivery',
    step: 'Bước 03',
    title: 'Giao hàng & Kiểm tải trực tiếp',
    summary:
      'Giao hỏa tốc nội thành hoặc chành xe toàn quốc; hỗ trợ kiểm tra tem QR và chạy thử không tải 100%.',
    slaLabel: 'Đồng kiểm trước thanh toán',
  },
  {
    id: 'step-aftersales',
    step: 'Bước 04',
    title: 'Kích hoạt bảo hành & Hậu mãi',
    summary:
      'Xuất hóa đơn VAT điện tử trong ngày, lưu lịch sử bảo hành theo số điện thoại và sẵn kho linh kiện thay thế.',
    slaLabel: 'Bảo hành 63 tỉnh thành',
  },
];

export const SECTOR_EQUIPMENT_PROFILES: SectorEquipmentProfile[] = [
  {
    id: 'sector-fabrication',
    sectorName: 'Xưởng cơ khí & Kết cấu thép',
    title: 'Trạm hàn cắt & gia công kim loại liên tục',
    scopeSummary:
      'Trang bị máy hàn Inverter/MIG, máy cắt sắt bàn 355mm, máy mài góc 100mm và mặt nạ hàn tự tối cho xưởng gia công cửa sắt, nhà tiền chế.',
    solutionId: 'sol-co-khi',
    imageUrl: '/assets/images/mig_welder_machine_1796877553950.jpg',
    featuredConfigs: [
      { name: 'Máy hàn Inverter Jasic ZX7-200E', sku: 'JS-ZX7-200E', referencePrice: '2.650.000đ' },
      { name: 'Máy cắt sắt bàn Makita LW1401', sku: 'MT-LW1401', referencePrice: '3.650.000đ' },
    ],
  },
  {
    id: 'sector-me',
    sectorName: 'Nhà thầu Cơ điện M&E & Điều hòa',
    title: 'Bộ thi công treo lắp & đo kiểm an toàn',
    scopeSummary:
      'Đồng bộ máy khoan pin không chổi than 18V, cân mực laser 12 tia xanh, kìm cách điện 1000V và hút bụi công trường.',
    solutionId: 'sol-dien-nuoc',
    imageUrl: '/assets/images/product_cordless_drill_1796048679613.jpg',
    featuredConfigs: [
      { name: 'Khoan búa pin Milwaukee M18 FPD3', sku: 'MK-M18-FPD3', referencePrice: '4.290.000đ' },
      { name: 'Bộ cách điện VDE 1000V Stanley', sku: 'ST-INS-7PC', referencePrice: '1.250.000đ' },
    ],
  },
  {
    id: 'sector-garage',
    sectorName: 'Trung tâm bảo dưỡng & Gara Ô tô',
    title: 'Tổ hợp mở ốc lực cao & khí nén không dầu',
    scopeSummary:
      'Triển khai súng siết bu lông pin 550–881Nm, bộ tuýp thép Cr-V 108 chi tiết và máy nén khí giảm âm 30L–50L cho trạm dịch vụ xe.',
    solutionId: 'sol-gara',
    imageUrl: '/assets/images/product_hand_tool_set_1796048681253.jpg',
    featuredConfigs: [
      { name: 'Siết bu lông Dekton M21-IW550Pro', sku: 'DK-IW550PRO', referencePrice: '1.850.000đ' },
      { name: 'Bộ tuýp 108 chi tiết Total Cr-V', sku: 'TT-THT141108', referencePrice: '1.680.000đ' },
    ],
  },
  {
    id: 'sector-construction',
    sectorName: 'Đội thi công Xây dựng & Hoàn thiện',
    title: 'Thiết bị đục phá, lấy cốt & thao tác trên cao',
    scopeSummary:
      'Phục vụ hạng mục ốp lát, trần thạch cao và cải tạo với máy đục bê tông 17mm, laser ngoài trời và thang nhôm chuẩn EN131.',
    solutionId: 'sol-xay-dung',
    imageUrl: '/assets/images/product_laser_level_1796048680399.jpg',
    featuredConfigs: [
      { name: 'Máy Laser 12 tia xanh Akuza AK-12D Pro', sku: 'AK-12D-PRO', referencePrice: '1.950.000đ' },
      { name: 'Máy đục bê tông DCK KZG06-6', sku: 'DCK-KZG06-6', referencePrice: '2.390.000đ' },
    ],
  },
];

export const CORPORATE_PARTNER_BRANDS = [
  { name: 'Makita', origin: 'Nhật Bản', specialty: 'Khoan pin & máy cắt công nghiệp' },
  { name: 'Milwaukee', origin: 'Mỹ', specialty: 'Hệ sinh thái M18 / M12 hạng nặng' },
  { name: 'DeWalt', origin: 'Mỹ', specialty: 'Máy công trình chịu va đập cao' },
  { name: 'Bosch', origin: 'Đức', specialty: 'Đo lường laser & khoan đục bê tông' },
  { name: 'Jasic', origin: 'Chính hãng', specialty: 'Máy hàn Inverter & cắt Plasma' },
  { name: 'Dekton', origin: 'Robert Metabo', specialty: 'Pin M21, rửa xe & nén khí giảm âm' },
  { name: 'Total', origin: 'Toàn cầu', specialty: 'Đồ nghề Cr-V & dụng cụ đa dụng' },
  { name: 'DCK', origin: 'Công trình', specialty: 'Máy mài, đục bê tông chuyên dụng' },
] as const;

export const CORPORATE_FIELD_REVIEWS: CorporateFieldReview[] = [
  {
    id: 'tt-01',
    title: 'Test thực tế Dekton MIG-250 không dùng khí trên sắt hộp 1 ly siêu mỏng',
    reviewer: '@gpatools.review',
    duration: '01:18',
    viewsLabel: '128.4K lượt xem',
    testedProductName: 'Máy hàn MIG Dekton MIG-250 Mini',
    highlights: [
      'Hàn kéo liên tục trên tôn hộp 0.9mm không bị lủng',
      'Mối hàn sạch ít bắn tia, gõ nhẹ là bong lớp thuốc',
      'Thử thực tế cùng thợ mới làm quen trong 3 phút',
    ],
  },
  {
    id: 'tt-02',
    title: 'Thử độ bền chống vặn cổ tay Milwaukee M18 FPD3 khi kẹt mũi khoan sắt dày',
    reviewer: '@kythuat.gpa',
    duration: '00:54',
    viewsLabel: '94.1K lượt xem',
    testedProductName: 'Máy khoan búa pin 18V Milwaukee M18 FPD3',
    highlights: [
      'Cảm biến AutoStop tự ngắt trong tích tắc khi mũi khoan bị kẹt',
      'Khoan rút lõi phi 65mm qua tường gạch nhanh gấp đôi máy thường',
      'So sánh trực tiếp với dòng không có cảm biến chống giật',
    ],
  },
  {
    id: 'tt-03',
    title: 'Đo lực mở ốc bánh xe tải nhẹ bằng Dekton M21-IW550Pro & Hukan Gen 3',
    reviewer: '@gara.gpatools',
    duration: '01:32',
    viewsLabel: '165.0K lượt xem',
    testedProductName: 'Máy siết bu lông pin Dekton M21-IW550Pro',
    highlights: [
      'Tháo gọn bulong 22mm rỉ sét chỉ trong 2 giây bóp cò',
      'Chế độ tự dừng thông minh giúp ốc không rơi mất khi mở trên cao',
      'Pin 4.0Ah mở liên tục hơn 80 con bulong bánh xe',
    ],
  },
  {
    id: 'tt-04',
    title: 'So sánh hút bụi khoan tường Stanley 23L vs Dekton pin M21 cực gọn',
    reviewer: '@congtrinh.gpa',
    duration: '01:05',
    viewsLabel: '72.6K lượt xem',
    testedProductName: 'Máy hút bụi công trình Stanley 23L',
    highlights: [
      'Hút sạch vụn bê tông và nước đọng chỉ sau 1 lượt đi đầu hút',
      'Màng lọc HEPA rửa nước sạch lại như mới sau công trình',
      'Gợi ý chọn máy pin cầm tay hay máy thùng điện 23L cho từng nhà',
    ],
  },
];
