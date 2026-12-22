import { Component } from 'react';

export default class ProductItem extends Component {
  render() {
    const { item, setStateModal } = this.props;

    // Click bất kỳ đâu trên thẻ (kể cả nút) đều mở modal chi tiết sản phẩm.
    return (
      <div
        className="product-item card h-100 rounded-0"
        data-bs-toggle="modal"
        data-bs-target="#productModal"
        onClick={() => setStateModal(item)}
      >
        <img src={item.image} className="card-img-top" alt={item.name} />
        <div className="card-body d-flex flex-column align-items-start">
          <h2 className="card-title h6">{item.name}</h2>
          <p className="card-text mb-2">{item.price} $</p>
          <button type="button" className="btn btn-dark btn-sm rounded-0 mt-auto">
            add to carts <i className="bi bi-cart-fill" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }
}
