import React from 'react'

const ProductCart = (props) => {
  const { cart, handleDeleteCartItem, handleChangeQuantity } = props

  const totalMoney = cart.reduce((total, item) => {
    return total + item.price * item.cartQuantity
  }, 0)

  return (
    <div id="product-cart-modal" className="modal">
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-slate-900 text-white">
            <h5 className="modal-title">Giỏ hàng của bạn</h5>

            <button
              type="button"
              className="btn-close bg-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>

          <div className="modal-body">
            {cart.length === 0 ? (
              <p className="text-center text-xl text-slate-500 py-5">
                Giỏ hàng đang trống
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table align-middle text-center min-w-[800px]">
                  <thead>
                    <tr>
                      <th>STT</th>
                      <th>Tên sản phẩm</th>
                      <th>Hình ảnh</th>
                      <th>Giá</th>
                      <th>Số lượng</th>
                      <th>Thành tiền</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    {cart.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>

                        <td>{item.name}</td>

                        <td>
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 md:w-20 mx-auto"
                          />
                        </td>

                        <td>{item.price}$</td>

                        <td>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => {
                              handleChangeQuantity(item.id, -1)
                            }}
                          >
                            -
                          </button>

                          <span className="mx-3 fw-bold">
                            {item.cartQuantity}
                          </span>

                          <button
                            className="btn btn-outline-primary"
                            onClick={() => {
                              handleChangeQuantity(item.id, 1)
                            }}
                          >
                            +
                          </button>
                        </td>

                        <td>{item.cartQuantity * item.price}$</td>

                        <td>
                          <button
                            className="btn btn-danger"
                            onClick={() => {
                              handleDeleteCartItem(item.id)
                            }}
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="modal-footer flex flex-col sm:flex-row gap-3 sm:justify-between">
            <h4 className="text-xl font-bold">
              Tổng tiền:{' '}
              <span className="text-red-500">{totalMoney}$</span>
            </h4>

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
  )
}

export default ProductCart