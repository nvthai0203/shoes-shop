import { Component } from 'react';

export default class Modal extends Component {
  render() {
    const { name, image, price, quantity, description, shortDescription } =
      this.props.content;

    return (
      <div
        className="modal fade"
        id="productModal"
        tabIndex="-1"
        aria-labelledby="productModalTitle"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title h5" id="productModalTitle">
                {name}
              </h2>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Đóng"
              />
            </div>

            <div className="modal-body">
              <div className="row align-items-center">
                <div className="col-md-5">
                  <img src={image} className="img-fluid" alt={name} />
                </div>
                <div className="col-md-7">
                  <table className="table mb-0">
                    <tbody>
                      <tr>
                        <th scope="row">Giá</th>
                        <td>{price} $</td>
                      </tr>
                      <tr>
                        <th scope="row">Số lượng</th>
                        <td>{quantity}</td>
                      </tr>
                      <tr>
                        <th scope="row">Mô tả</th>
                        <td>{description}</td>
                      </tr>
                      <tr>
                        <th scope="row">Mô tả ngắn</th>
                        <td>{shortDescription}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
