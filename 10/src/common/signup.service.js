(function () {
  'use strict';

  angular.module('common')
    .service('SignupService', SignupService);

  function SignupService() {
    var service = this;
    var userInfo = null;

    service.saveUserInfo = function (info) {
      userInfo = angular.copy(info);
    };

    service.getUserInfo = function () {
      return userInfo;
    };
  }

})();
