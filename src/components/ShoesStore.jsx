import { Component } from 'react';
import dataJson from '../../data.json';
import ProductList from './ProductList.jsx';
import Modal from './Modal.jsx';

// Host ảnh gốc trong data.json (svcy3.myclass.vn) không còn hoạt động,
// nên đổi sang host mới có cùng tên file ảnh.
const products = dataJson.map((product) => ({
  ...product,
  image: product.image.replace(
    'http://svcy3.myclass.vn',
    'https://shop.cyberlearn.vn',
  ),
}));

export default class ShoesStore extends Component {
  state = {
    productDetail: products[0],
  };

  setStateModal = (product) => {
    this.setState({ productDetail: product });
  };

  render() {
    return (
      <>
        <header className="navbar navbar-expand bg-white border-bottom sticky-top">
          <div className="container-xl">
            <a className="navbar-brand fw-semibold" href="#">
              Shoes shop
            </a>
            <nav className="navbar-nav">
              <a className="nav-link active" aria-current="page" href="#">
                Cửa hàng
              </a>
            </nav>
          </div>
        </header>

        <main className="container-xl py-4">
          <h1 className="h3 mb-4">Sản phẩm</h1>
          <ProductList
            productsData={products}
            setStateModal={this.setStateModal}
          />
        </main>

        <Modal content={this.state.productDetail} />
      </>
    );
  }
}
