(function () {
  'use strict';

  angular.module('common')
    .service('SignupService', SignupService);

  function SignupService() {
    var service = this;
    var userInfo = null;

    service.saveUserInfo = function (info, menuItem) {
      userInfo = angular.copy(info);
      userInfo.favoriteMenuItem = angular.copy(menuItem);
    };

    service.getUserInfo = function () {
      return userInfo;
    };
  }

})();
