import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-300 mt-16">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-3xl font-bold text-orange-500">
              KineShoes
            </h2>

            <p className="text-slate-600 mt-3">
              Cửa hàng giày thể thao hiện đại, chất lượng với nhiều mẫu mã đẹp
              và giá tốt.
            </p>
          </div>

          <div className="md:flex md:justify-center">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-slate-800">
                Menu
              </h3>

              <ul className="space-y-3 list-none p-0 m-0">
                <li>
                  <a
                    href="#"
                    className="text-slate-600 no-underline hover:text-blue-500 duration-300"
                  >
                    Trang chủ
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-slate-600 no-underline hover:text-blue-500 duration-300"
                  >
                    Sản phẩm
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="text-slate-600 no-underline hover:text-blue-500 duration-300"
                  >
                    Chính sách
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-slate-800">
              Liên hệ
            </h3>

            <div className="text-slate-600 space-y-2">
              <p>Email: kineshoes@gmail.com</p>
              <p>Phone: 0123 456 789</p>
              <p>Địa chỉ: TP. Hồ Chí Minh</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-300 mt-8 pt-5 text-center text-slate-500">
          © 2026 KineShoes.
        </div>
      </div>
    </footer>
  )
}

export default Footer