import { Component } from 'react';
import ProductItem from './ProductItem.jsx';

export default class ProductList extends Component {
  render() {
    const { productsData, setStateModal } = this.props;

    return (
      <div className="row g-2 g-sm-4">
        {productsData.map((product) => (
          <div className="col-6 col-md-4 col-xl-3" key={product.id}>
            <ProductItem item={product} setStateModal={setStateModal} />
          </div>
        ))}
      </div>
    );
  }
}
