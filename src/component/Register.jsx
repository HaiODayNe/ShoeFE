import { Component } from "react";
import { Link } from "react-router-dom";
const Register = () => {
    return (
        <section>
            <div className="container mb-5 mt-5 ">
                <div className=" text-center mb-2 main_title">TRỞ THÀNH HỘI VIÊN & HƯỞNG ƯU ĐÃI 15%</div>
                <Link to='/register' style={{ textDecoration: 'none', color: '#fff' }}>
                    <div className="d-grid gap-2 col-3 mx-auto">
                        <button className="btn register_button" type="button">
                            ĐĂNG KÝ NGAY</button>
                    </div>
                </Link>
            </div>
        </section>
    )
}
export default Register;