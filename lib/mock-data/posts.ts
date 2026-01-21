import { Post } from '@/lib/types';

export const mockPosts: Post[] = [
    {
        id: '1',
        title: 'Khám phá vẻ đẹp Cần Thơ - Thành phố Tây Đô',
        content: 'Cần Thơ là thành phố trực thuộc trung ương lớn nhất miền Tây Nam Bộ, nơi mang đậm bản sắc văn hóa sông nước. Với hệ thống kênh rạch chằng chịt, vườn trái cây sum suê và con người hiền hòa, Cần Thơ luôn là điểm đến hấp dẫn cho du khách trong và ngoài nước.',
        excerpt: 'Khám phá những điểm đến hấp dẫn tại thành phố Cần Thơ',
        author: 'Nguyễn Văn An',
        authorImage: 'https://ui-avatars.com/api/?name=Nguyen+Van+An&background=4CAF50&color=fff',
        image: 'https://placehold.co/800x450/4CAF50/white?text=Can+Tho+City',
        category: 'Du lịch',
        tags: ['Cần Thơ', 'Du lịch', 'Miền Tây'],
        publishedAt: '2024-01-15T08:00:00Z',
        featured: true
    },
    {
        id: '2',
        title: 'Chợ nổi Cái Răng - Nét văn hóa độc đáo',
        content: 'Chợ nổi Cái Răng là một trong những chợ nổi lớn nhất và sôi động nhất khu vực đồng bằng sông Cửu Long. Nơi đây quy tụ hàng trăm ghe thuyền bán đủ loại nông sản, trái cây tươi ngon từ các vườn miệt vườn. Văn hóa "bao lơn" - treo sản phẩm trên cây sào cao để quảng cáo hàng hóa là nét đặc trưng không thể nhầm lẫn.',
        excerpt: 'Tìm hiểu về văn hóa chợ nổi đặc trưng của miền Tây',
        author: 'Trần Thị Bích',
        authorImage: 'https://ui-avatars.com/api/?name=Tran+Thi+Bich&background=2196F3&color=fff',
        image: 'https://placehold.co/800x450/2196F3/white?text=Cho+Noi+Cai+Rang',
        category: 'Văn hóa',
        tags: ['Chợ nổi', 'Văn hóa', 'Cần Thơ'],
        publishedAt: '2024-01-14T07:00:00Z',
        featured: true
    },
    {
        id: '3',
        title: 'Ẩm thực Cần Thơ - Hương vị miền Tây',
        content: 'Ẩm thực Cần Thơ mang đậm hương vị miền Tây với những món ăn độc đáo từ sông nước. Từ bánh xèo, bún mắm, lẩu mắm đến các món chế biến từ cá tra, cá lóc... tất cả đều mang hương vị đậm đà khó quên.',
        excerpt: 'Khám phá các món ăn đặc sản của Cần Thơ',
        author: 'Lê Minh Tuấn',
        authorImage: 'https://ui-avatars.com/api/?name=Le+Minh+Tuan&background=FF9800&color=fff',
        image: 'https://placehold.co/800x450/FF9800/white?text=Am+Thuc+Can+Tho',
        category: 'Ẩm thực',
        tags: ['Ẩm thực', 'Món ăn', 'Cần Thơ'],
        publishedAt: '2024-01-13T09:00:00Z',
        featured: false
    },
    {
        id: '4',
        title: 'Phát triển nông nghiệp công nghệ cao tại Cần Thơ',
        content: 'Cần Thơ đang đẩy mạnh phát triển nông nghiệp công nghệ cao với nhiều mô hình hiện đại. Các vườn ươm cây giống công nghệ cao, hệ thống tưới tiêu tự động, ứng dụng IoT trong nông nghiệp đang dần thay đổi bộ mặt nông nghiệp truyền thống.',
        excerpt: 'Tìm hiểu về nông nghiệp công nghệ cao',
        author: 'Phạm Văn Hùng',
        authorImage: 'https://ui-avatars.com/api/?name=Pham+Van+Hung&background=8BC34A&color=fff',
        image: 'https://placehold.co/800x450/8BC34A/white?text=Nong+Nghiep+Cong+Nghe+Cao',
        category: 'Nông nghiệp',
        tags: ['Nông nghiệp', 'Công nghệ', 'Phát triển'],
        publishedAt: '2024-01-12T10:00:00Z',
        featured: false
    },
    {
        id: '5',
        title: 'Cầu Cần Thơ - Biểu tượng của thành phố',
        content: 'Cầu Cần Thơ (nay là cầu Cần Thơ - Vĩnh Long) là cây cầu dây văng dài nhất Đông Nam Á, kết nối hai bờ sông Hậu. Công trình này không chỉ có ý nghĩa về giao thông mà còn là niềm tự hào, biểu tượng của sự phát triển của thành phố Cần Thơ.',
        excerpt: 'Tìm hiểu về biểu tượng kiến trúc nổi bật của Cần Thơ',
        author: 'Võ Thị Mai',
        authorImage: 'https://ui-avatars.com/api/?name=Vo+Thi+Mai&background=9C27B0&color=fff',
        image: 'https://placehold.co/800x450/9C27B0/white?text=Cau+Can+Tho',
        category: 'Kiến trúc',
        tags: ['Cầu', 'Kiến trúc', 'Cần Thơ'],
        publishedAt: '2024-01-11T14:00:00Z',
        featured: false
    },
    {
        id: '6',
        title: 'Vườn cò Bằng Lăng - Thiên đường chim trời',
        content: 'Vườn cò Bằng Lăng tại huyện Thới Lai là nơi sinh sống của hàng ngàn con cò các loại. Vào mỗi chiều tà, cảnh hàng ngàn con cò bay về làm tổ trên những tán cây xanh mát tạo nên một bức tranh thiên nhiên tuyệt đẹp.',
        excerpt: 'Khám phá thiên đường sinh thái tại Cần Thơ',
        author: 'Đặng Hoàng Long',
        authorImage: 'https://ui-avatars.com/api/?name=Dang+Hoang+Long&background=00BCD4&color=fff',
        image: 'https://placehold.co/800x450/00BCD4/white?text=Vuon+Co+Bang+Lang',
        category: 'Du lịch',
        tags: ['Sinh thái', 'Du lịch', 'Thiên nhiên'],
        publishedAt: '2024-01-10T10:30:00Z',
        featured: true
    }
];

export const getPostById = (id: string): Post | undefined => {
    return mockPosts.find(post => post.id === id);
};

export const getPostsByCategory = (category: string): Post[] => {
    return mockPosts.filter(post => post.category === category);
};

export const getFeaturedPosts = (): Post[] => {
    return mockPosts.filter(post => post.featured);
};
