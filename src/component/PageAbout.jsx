import Header from "./Header";
import Footer from "./Footer";
import Register from "./Register";
import { useEffect } from "react";
const About = () => {
  useEffect(() => {
    document.title = "Giới Thiệu";
  }, []);
  return (
    <div>
      <Header />

      <>
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide container mb-5 p-0"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active " data-bs-interval={3000}>
              <div className="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner1.png"
                  className="d-block w-100  "
                  alt="..."
                />
                <img
                  src="/img/banner/banner2.png"
                  className="d-block w-100 "
                  alt="..."
                />
              </div>
            </div>
            <div className="carousel-item " data-bs-interval={3000}>
              <div className="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner3.png"
                  className="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner4.png"
                  className="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <div className="carousel-item  " data-bs-interval={3000}>
              <div className="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner5.png"
                  className="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner6.png"
                  className="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <div className="carousel-item " data-bs-interval={3000}>
              <div className="col-6 d-grid gap-3 d-flex">
                <img
                  src="/img/banner/banner7.png"
                  className="d-block w-100"
                  alt="..."
                />
                <img
                  src="/img/banner/banner8.png"
                  className="d-block w-100"
                  alt="..."
                />
              </div>
            </div>
            <button
              className="carousel-control-prev "
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>

        <section>
          <div className="container text-center mb-5 mt-5">
            <div className="row service justify-content-center gap-5">
              <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
                MIỄN PHÍ <br />
                GIAO HÀNG
              </div>
              <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
                BẢO HÀNH
                <br />1 ĐỔI 1
              </div>
              <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
                PHỤC VỤ
                <br />
                24/7
              </div>
              <div className="col-md-6 d-flex flex-column justify-content-center align-items-center">
                TRẢ GÓP
                <br />
                LINH HOẠT
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="container text-center mb-5 mt-5">
            <div className="col-12 text-center mb-2 main_title">
              ĐỐI TÁC CỦA CHÚNG TÔI
            </div>
            <div className="row gap-3 justify-content-center align-items-center gy-5 mt-3 mb-5">
              <div className="col-2 partnerLogo">
                <img src="./img/logo/Untitled-1-01.png" alt="" />
              </div>
              <div className="col-2 partnerLogo">
                <img src="./img/logo/Untitled-1-02.png" alt="" />
              </div>
              <div className="col-2 partnerLogo">
                <img src="./img/logo/Untitled-1-03.png" alt="" />
              </div>
              <div className="col-2 partnerLogo">
                <img src="./img/logo/Untitled-1-04.png" alt="" />
              </div>
              <div className="col-2 partnerLogo">
                <img src="./img/logo/Untitled-1-05.png" alt="" />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="container mb-5 mt-5">
            <div className="col-12 text-center mb-2 main_title">
              GIỚI THIỆU VỀ BRAND
              <h4>Hành trình nâng tầm chất lượng cuộc sống người Việt</h4>
            </div>
            <div className="row gy-5 mt-4">
              <div className="col-md-6">
                <div className="card border-success mb-3">
                  <div className="card-header main_title text-center">
                    <h5>1. Lịch sử hình thành và phát triển</h5>
                  </div>
                  <div className="card-body text-success">
                    <p className="card-text px-3">
                      Công ty TNHH Một Thành Viên Thương Mại Thời Trang Tổng Hợp
                      (GTF Co., ltd)&nbsp; – Nhà bán lẻ &amp; phân phối thương
                      hiệu các mặt hàng về thể thao hàng đầu tại Thái Lan và
                      Vietnam. Được thành lập tại Thái Lan vào năm 1997 với tên
                      gọi ban đầu BRAND. BRAND Vietnam là một hệ thống thuộc tập
                      đoàn Central Retail hoạt động theo hai hình thức bán lẻ
                      chính,&nbsp; Cửa hàng chuyên biệt thương hiệu như Crocs,
                      Under Armour, New Balance, Fila và Skechers. Sở hữu các
                      địa điểm phân phối chính hãng với hơn 30 thương hiệu thể
                      thao khác nhau trên khắp thế giới như Crocs, New Balance,
                      Fila, Adidas, Nike,... BRAND mang đến rất nhiều lựa chọn
                      về giày dép và quần áo, máy tập thể dục và phụ kiện thể
                      thao. Chúng tôi cam kết mang đến các sản phẩm chính hãng,
                      chất lượng tốt nhất cho các tín đồ đam mê thể thao tại
                      Việt Nam.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card border-success mb-3">
                  <div className="card-header main_title text-center">
                    <h5>2. Các cam kết của Supersports</h5>
                  </div>
                  <div className="card-body text-success">
                    <p className="card-text px-3">
                      Cam kết với người mua hàng Đến với BRAND, bạn sẽ nhận được
                      những cam kết sau của chúng tôi: Cam kết sản phẩm chính
                      hãng với giá tốt nhất. Cung cấp trải nghiệm mua sắm tốt
                      nhất. Chính sách bảo hành, đổi trả và hoàn tiền rõ ràng
                      Luôn lắng nghe khách hàng nhằm hỗ trợ kịp thời và cải
                      thiện chất lượng dịch vụ. Cam kết với cộng đồng
                      Supersports Vietnam nói riêng và tập đoàn Central Retail
                      nói chung luôn nỗ lực đóng góp vào sự thịnh vượng của đất
                      nước và nâng cao chất lượng cuộc sống của người Việt.
                      Chúng tôi luôn cố gắng mở rộng mối liên kết giữa những
                      người đam mê thể thao tại Vietnam và tạo ra một thế giới
                      bền vững. Ngoài ra, chúng tôi luôn quan tâm cải thiện chất
                      lượng môi trường và hướng tới xây dựng cuộc sống hạnh phúc
                      thông qua việc cải thiện và nâng cao sức khỏe ở các thế hệ
                      người Việt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="row gy-5 mt-2">
              <div className="col-12">
                <div className="card border-success mb-3">
                  <div className="card-header main_title text-center">
                    <h5>3. Các dòng sản phẩm tại BRAND Vietnam</h5>
                  </div>
                  <div className="row">
                    <div className="card-body text-success col-4">
                      <h5 className="card-text px-4">Giày dép</h5>
                      <p className="card-text px-4">
                        Hiện tại, BRAND Vietnam cung cấp các dòng sản phẩm
                        chính: Giày thể thao: Bao gồm các môn bóng đá, bóng rổ,
                        chạy bộ, thể thao ngoài trời - trong nhà,... Giày thời
                        trang: Các mẫu giày thời trang đến từ thương hiệu New
                        Balance, Adidas, Converse,... Xăng đan và dép:
                        Supersport cung cấp đa dạng các mẫu xăng đan đến từ
                        Teva, Hoka, Puma,...
                      </p>
                    </div>
                    <div className="card-body text-success col-4">
                      <h5 className="card-text px-4">Trang phục</h5>
                      <p className="card-text px-4">
                        BRAND Vietnam mang đến cho bạn những mẫu trang phục thể
                        thao và thời trang cao cấp nhất, cụ thể:&nbsp; Các mẫu
                        quần đến từ các thương hiệu Under Armour, Converse,
                        LFC,... Các mẫu áo từ New Balance, Nike, Venum,...&nbsp;
                      </p>
                    </div>
                    <div className="card-body text-success col-4">
                      <h5 className="card-text px-4">Dụng cụ</h5>
                      <p className="card-text px-4">
                        Chúng tôi cung cấp đa dạng các loại dụng cụ phù hợp cho
                        các môn thể thao: Bóng đá: Bóng, vớ, túi đeo, găng tay,
                        mũ,... Bóng rổ: Bóng, vớ, nón,... Yoga: Bóng yoga, dây
                        và thảm tập Đồ bảo hộ: Các dụng cụ bảo vệ tay, chân,...
                        khi luyện tập thể thao Dụng cụ hỗ trợ tập luyện thể
                        thao: Con lăn, bánh xe, bóng mát xa,... Golf: Áo, các
                        loại quần, dù,...
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
      <Register />
      <Footer />
    </div>
  );
};
export default About;
