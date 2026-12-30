# shoes-shop

Bài tập ReactJS props: danh sách giày và modal xem chi tiết sản phẩm.

## Chạy dự án

```bash
npm install
npm run dev
```

## Cấu trúc component

```
ShoesStore            state.productDetail, setStateModal
├── ProductList       props: productsData, setStateModal
│   └── ProductItem   props: item, setStateModal
└── Modal             props: content
```

Dữ liệu sản phẩm lấy từ `data.json`, ảnh nằm trong `public/images`.
