const Slide = () => {
  return (
    <div>
      <div className="container mt-5 mb-5">
        <div className="row justify-content-center ">
          <div className="col-md-10">
            <div className="wgh-slider">
              <input
                className="wgh-slider-target"
                type="radio"
                id="slide-1"
                name="slider"
              />
              <input
                className="wgh-slider-target"
                type="radio"
                id="slide-2"
                name="slider"
              />
              <input
                className="wgh-slider-target"
                type="radio"
                id="slide-3"
                name="slider"
                defaultChecked="checked"
              />
              <input
                className="wgh-slider-target"
                type="radio"
                id="slide-4"
                name="slider"
              />
              <input
                className="wgh-slider-target"
                type="radio"
                id="slide-5"
                name="slider"
              />
              <div className="wgh-slider__viewport">
                <div className="wgh-slider__viewbox">
                  <div className="wgh-slider__container">
                    <div className="wgh-slider-item">
                      <div className="wgh-slider-item__inner">
                        <figure className="wgh-slider-item-figure">
                          <img
                            className="wgh-slider-item-figure__image"
                            src="./img/flashsale/flashsale1.jpg"
                            alt="The 5th Exotic"
                          />
                          <figcaption className="wgh-slider-item-figure__caption">
                            <a href="https://f4.bcbits.com/img/a3905613628_16.jpg">
                              Adidas
                            </a>
                            <span>V1-2025</span>
                          </figcaption>
                        </figure>
                        <label
                          className="wgh-slider-item__trigger"
                          htmlFor="slide-1"
                          title="Show product 1"
                        />
                      </div>
                    </div>
                    <div className="wgh-slider-item">
                      <div className="wgh-slider-item__inner">
                        <figure className="wgh-slider-item-figure">
                          <img
                            className="wgh-slider-item-figure__image"
                            src="./img/flashsale/flashsale2.jpg"
                            alt="The 5th Exotic"
                          />
                          <figcaption className="wgh-slider-item-figure__caption">
                            <a href="https://f4.bcbits.com/img/a3905613628_16.jpg">
                              The 5th Exotic
                            </a>
                            <span>Quantic</span>
                          </figcaption>
                        </figure>
                        <label
                          className="wgh-slider-item__trigger"
                          htmlFor="slide-2"
                          title="Show product 2"
                        />
                      </div>
                    </div>
                    <div className="wgh-slider-item">
                      <div className="wgh-slider-item__inner">
                        <figure className="wgh-slider-item-figure">
                          <img
                            className="wgh-slider-item-figure__image"
                            src="./img/flashsale/flashsale3.jpg"
                            alt="The 5th Exotic"
                          />
                          <figcaption className="wgh-slider-item-figure__caption">
                            <a href="https://f4.bcbits.com/img/a3905613628_16.jpg">
                              The 5th Exotic
                            </a>
                            <span>Quantic</span>
                          </figcaption>
                        </figure>
                        <label
                          className="wgh-slider-item__trigger"
                          htmlFor="slide-3"
                          title="Show product 3"
                        />
                      </div>
                    </div>
                    <div className="wgh-slider-item">
                      <div className="wgh-slider-item__inner">
                        <figure className="wgh-slider-item-figure">
                          <img
                            className="wgh-slider-item-figure__image"
                            src="./img/flashsale/flashsale4.jpg"
                            alt="The 5th Exotic"
                          />
                          <figcaption className="wgh-slider-item-figure__caption">
                            <a href="https://f4.bcbits.com/img/a3905613628_16.jpg">
                              The 5th Exotic
                            </a>
                            <span>Quantic</span>
                          </figcaption>
                        </figure>
                        <label
                          className="wgh-slider-item__trigger"
                          htmlFor="slide-4"
                          title="Show product 4"
                        />
                      </div>
                    </div>
                    <div className="wgh-slider-item">
                      <div className="wgh-slider-item__inner">
                        <figure className="wgh-slider-item-figure">
                          <img
                            className="wgh-slider-item-figure__image"
                            src="./img/flashsale/flashsale1.jpg"
                            alt="RYSY - Traveler LP"
                          />
                          <figcaption className="wgh-slider-item-figure__caption">
                            <a href="https://picsum.photos/id/237/480/480">
                              RYSY - Traveler LP
                            </a>
                            <span>RYSY</span>
                          </figcaption>
                        </figure>
                        <label
                          className="wgh-slider-item__trigger"
                          htmlFor="slide-5"
                          title="Show product 5"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Slide;
