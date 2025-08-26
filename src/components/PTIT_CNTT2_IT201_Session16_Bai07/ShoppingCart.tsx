import { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface State {
  products: Product[];
  cart: CartItem[];
}

export default class ShoppingCart extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: "Điện thoại Samsung Galaxy", price: 20000000, image: "https://cdn.hoanghamobile.vn/i/productlist/ts/Uploads/2021/01/15/a2.png" }, 
        { id: 2, name: "Điện thoại iPhone14 Promax", price: 20500000, image: "https://masta.vn/wp-content/uploads/2024/07/220908112350-iphone-14-pro-128gb-100x100.jpg" }, 
        { id: 3, name: "Điện thoại Samsung Galaxy", price: 21000000, image: "https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1f6ro04ilw86e" }, 
        { id: 4, name: "Điện thoại iPhone11 Promax", price: 21500000, image: "https://m.media-amazon.com/images/I/61-VBMgTFtL._UF894,1000_QL80_.jpg" }, 
        { id: 5, name: "Điện thoại Samsung Galaxy", price: 22000000, image: "https://mobileworld.com.vn/uploads/product/04_2022/thumbs/galaxy-s21-5g-256gb-like-new-99-han-quoc-3.webp" }, 
        { id: 6, name: "Điện thoại Samsung Galaxy", price: 22500000, image: "https://down-vn.img.susercontent.com/file/cn-11134207-7r98o-lslp684b3jz1df" }, 
        { id: 7, name: "Điện thoại Samsung Galaxy", price: 23000000, image: "https://cellmobile.vhmt.vn/wp-content/uploads/2019/12/637031273088898415_oppo-a9-xanh-1-1-247x247.png" }, 
        { id: 8, name: "Điện thoại Samsung Galaxy", price: 23500000, image: "https://cdn.tgdd.vn/Files/2016/10/22/903534/dsc07349-1.jpg" },
      ],
      cart: []
    };
  }

  addToCart = (product: Product) => {
    const { cart } = this.state;
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      this.setState({
        cart: cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      });
    } else {
      this.setState({ cart: [...cart, { ...product, quantity: 1 }] });
    }
  };

  increaseQty = (id: number) => {
    this.setState({
      cart: this.state.cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    });
  };

  decreaseQty = (id: number) => {
    this.setState({
      cart: this.state.cart.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    });
  };

  removeItem = (id: number) => {
    this.setState({
      cart: this.state.cart.filter(item => item.id !== id)
    });
  };

  render() {
    const { products, cart } = this.state;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
      <div>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: "#f36f20" }}>
          <div className="container">
            <a className="navbar-brand" href="#">Trang chủ</a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <a className="nav-link active" href="#">Danh sách sản phẩm</a>
                </li>
              </ul>

              <button className="btn btn-outline-light position-relative" data-bs-toggle="modal" data-bs-target="#cartModal">
                <i className="bi bi-cart"></i>
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cart.length}
                </span>
              </button>
            </div>
          </div>
        </nav>

        {/* Product list */}
        <div className="container my-4">
          <div className="row g-4">
            {products.map((product) => (
              <div className="col-md-3" key={product.id}>
                <div className="card h-100">
                  <img style={{ height: "300px", objectFit: "contain" }} src={product.image} className="card-img-top" alt={product.name} />
                  <div className="card-body text-center">
                    <h6 className="card-title">{product.name}</h6>
                    <p className="fw-bold text-muted">{product.price.toLocaleString("vi-VN")} đ</p>
                    <button className="btn btn-primary w-100" onClick={() => this.addToCart(product)}>
                      <i className="bi bi-cart-plus"></i> Thêm vào giỏ hàng
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Modal */}
        <div className="modal fade" id="cartModal" tabIndex={-1}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content bg-dark text-light">
              <div className="modal-header">
                <h5 className="modal-title">Cart</h5>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                {cart.length === 0 ? (
                  <p>Giỏ hàng trống</p>
                ) : (
                  <>
                    {cart.map(item => (
                      <div key={item.id} className="d-flex align-items-center mb-3 border-bottom pb-2">
                        <img src={item.image} alt={item.name} width="50" height="50" className="me-3 rounded-circle" />
                        <div className="flex-grow-1">
                          <h6 className="mb-0">{item.name}</h6>
                          <small className="text-muted">{item.price.toLocaleString("vi-VN")} đ</small>
                        </div>
                        <div className="d-flex align-items-center">
                          <button className="btn btn-sm btn-light" onClick={() => this.increaseQty(item.id)}>+</button>
                          <span className="mx-2">{item.quantity}</span>
                          <button className="btn btn-sm btn-light" onClick={() => this.decreaseQty(item.id)}>-</button>
                        </div>
                        <button className="btn btn-sm btn-danger ms-3" onClick={() => this.removeItem(item.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    ))}
                    <div className="text-end fw-bold">
                      Tổng tiền: {total.toLocaleString("vi-VN")} đ
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
