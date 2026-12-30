import { Component } from 'react';

export default class ProductItem extends Component {
  render() {
    const { item, setStateModal } = this.props;

    // Nút mở modal nằm trên <button> để Bootstrap trả focus về đúng nút khi đóng;
    // stretched-link giúp click bất kỳ đâu trên thẻ cũng kích hoạt nút này.
    return (
      <div className="product-item card h-100">
        <img
          src={item.image}
          className="product-image card-img-top"
          alt={item.name}
        />
        <div className="card-body d-flex flex-column align-items-start">
          <h2 className="card-title h6">{item.name}</h2>
          <p className="card-text mb-2">{item.price} $</p>
          <button
            type="button"
            className="btn btn-dark btn-sm mt-auto stretched-link"
            data-bs-toggle="modal"
            data-bs-target="#productModal"
            aria-label={`Xem chi tiết ${item.name}`}
            onClick={() => setStateModal(item)}
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    );
  }
}
