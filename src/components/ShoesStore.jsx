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
      <div className="container-fluid">
        <div className="row">
          <aside className="sidebar col-md-3 col-lg-2 d-flex flex-column justify-content-center border-end py-3">
            <nav className="nav nav-pills flex-md-column">
              <a className="nav-link active" aria-current="page" href="#">
                Home
              </a>
              <a className="nav-link" href="#shop">
                Shop
              </a>
            </nav>
          </aside>

          <main className="col-md-9 col-lg-10 py-4 px-md-5" id="shop">
            <h1 className="h3 fw-light text-center mb-4">Shoes shop</h1>
            <ProductList
              productsData={products}
              setStateModal={this.setStateModal}
            />
          </main>
        </div>

        <Modal content={this.state.productDetail} />
      </div>
    );
  }
}
