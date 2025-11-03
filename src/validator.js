function Validator(options) {
  const validate = (inputElement, rule) => {
    var errorMessage = rule.test(inputElement.value);
    var errorElement = inputElement.parentElement.querySelector(
      options.errorSelector
    );
    if (errorMessage) {
      errorElement.innerText = errorMessage;
      inputElement.parentElement.classList.add("invalid");
    } else {
      errorElement.innerText = "";
      inputElement.parentElement.classList.remove("invalid");
    }
  };
  var formElement = document.querySelector(options.form);
  if (formElement) {
    options.rules.forEach((rule) => {
      var inputElement = formElement.querySelector(rule.selector);

      if (inputElement) {
        inputElement.onblur = () => {
          validate(inputElement, rule);
        };
        inputElement.oninput = () => {
          var errorElement =
            inputElement.parentElement.querySelector(".form-message");
          errorElement.innerText = "";
          inputElement.parentElement.classList.remove("invalid");
        };
      }
    });
  }
}
Validator.isRequired = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      return value.trim() ? undefined : "Vui lòng nhập trường này";
    },
  };
};
Validator.isEmail = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      return regex.test(value) ? undefined : "Trường này phải là Email!";
    },
  };
};
Validator.isPhoneNumber = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var RegExp = /^\d+$/.test(value);
      return RegExp && value.trim().length === 10
        ? undefined
        : "Số điện thoại chưa đúng";
    },
  };
};
Validator.isMonth = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var month = /^\d+$/.test(value);
      return value.trim().length === 2 && month <= 12 && month > 0
        ? undefined
        : "Hãy nhập lại tháng";
    },
  };
};
Validator.isCardNumbers = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var CardNumbers = /^\d+$/.test(value);
      return value.trim().length === 12 && CardNumbers
        ? undefined
        : "Số thẻ chưa đúng";
    },
  };
};
Validator.isYear = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var year = /^\d+$/.test(value);
      return value.trim().length === 2 && year ? undefined : "Hãy nhập lại năm";
    },
  };
};
Validator.isCVV = function (selector) {
  return {
    selector: selector,
    test: function (value) {
      var CVV = /^\d+$/.test(value);
      return value.trim().length === 3 && CVV ? undefined : "Hãy nhập lại CVV";
    },
  };
};
export default Validator;
