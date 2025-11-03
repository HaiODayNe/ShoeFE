import { Component } from "react";
import { Link } from "react-router-dom";
export default class BestSelling extends Component {
    render() {
        return (
            <section>
                <div className="container mb-5 mt-5 ">
                    <div className="col-12 text-center mb-2 main_title"> SẢN PHẨM BÁN CHẠY</div>
                    <div className="row gy-5">
                        <div className="col-sm-4 col-lg-2 ">
                            <Link to='/bestselling'>
                                     <div className=" mx-auto  hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                    <img className="background" src="/img/flex/flex1.jpg" alt="" />
                                    <div className="card_content">
                                        <div className="profile_image">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                                className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                                <path fill-rule="evenodd"
                                                    d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                                <path fill-rule="evenodd"
                                                    d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                            </svg>
                                        </div>
                                        <h3 className="title">Giày chạy bộ</h3>
                                    </div>
                                    <div className="backdrop"></div>
                                    </div>
                                </Link>
                        </div>
                        <div className=" col-sm-4 col-lg-2 ">
                        <Link to='/bestselling'>
                            <div className=" mx-auto hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                <img className="background" src="/img/flex/flex2.jpg" alt="" />
                                <div className="card_content">
                                    <div className="profile_image">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                            className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd"
                                                d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                            <path fill-rule="evenodd"
                                                d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                        </svg>
                                    </div>
                                    <h3 className="title">Giày đá bóng</h3>
                                </div>
                                <div className="backdrop"></div>
                                </div>
                                </Link>
                        </div>
                        <div className=" col-sm-4 col-lg-2">
                        <Link to='/bestselling'>
                            <div className="mx-auto hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                <img className="background" src="/img/flex/flex3.jpg" alt="" />
                                <div className="card_content">
                                    <div className="profile_image"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                        fill="currentColor" className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd"
                                            d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                        <path fill-rule="evenodd"
                                            d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                    </svg>
                                    </div>
                                    <h3 className="title">Giày leo núi</h3>
                                </div>
                                <div className="backdrop"></div>
                                </div>
                                </Link>
                        </div>
                        <div className="col-sm-4 col-lg-2">
                        <Link to='/bestselling'>
                            <div className=" mx-auto hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                <img className="background" src="/img/flex/flex4.jpg" alt="" />
                                <div className="card_content">
                                    <div className="profile_image">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                            className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd"
                                                d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                            <path fill-rule="evenodd"
                                                d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                        </svg>
                                    </div>
                                    <h3 className="title">Giày sneaker</h3>
                                </div>
                                <div className="backdrop"></div>
                                </div>
                                </Link>
                        </div>
                        <div className="  col-sm-4 col-lg-2 ">
                        <Link to='/bestselling'>
                            <div className=" mx-auto  hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                <img className="background" src="/img/flex/flex5.jpg" alt="" />
                                <div className="card_content">
                                    <div className="profile_image"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                        fill="currentColor" className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd"
                                            d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                        <path fill-rule="evenodd"
                                            d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                    </svg>
                                    </div>
                                    <h3 className="title">Giày thời trang</h3>
                                </div>
                                <div className="backdrop"></div>
                                </div>
                                </Link>
                        </div>
                        <div className="col-sm-4 col-lg-2 ">
                        <Link to='/bestselling'>
                            <div className="  mx-auto  hot_card wow animate__fadeInUp" data-wow-duration="1.6s">
                                <img className="background" src="/img/flex/flex6.jpg" alt="" />
                                <div className="card_content">
                                    <div className="profile_image"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                        fill="currentColor" className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd"
                                            d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708" />
                                        <path fill-rule="evenodd"
                                            d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708" />
                                    </svg>
                                    </div>
                                    <h3 className="title">Giày da</h3>
                                </div>
                                <div className="backdrop"></div>
                                </div>
                                </Link>
                        </div>
                    </div>
                </div>
            </section>
        );
    }
}