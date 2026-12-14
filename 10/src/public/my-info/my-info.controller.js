(function () {
  'use strict';

  angular.module('public')
    .controller('MyInfoController', MyInfoController);

  MyInfoController.$inject = ['SignupService'];

  function MyInfoController(SignupService) {
    var $ctrl = this;

    $ctrl.userInfo = SignupService.getUserInfo();
    $ctrl.favoriteMenuItem = $ctrl.userInfo && $ctrl.userInfo.favoriteMenuItem;

    if ($ctrl.userInfo) {
      $ctrl.category = $ctrl.userInfo.favoriteDish.replace(/[0-9]+$/, '');
    }
  }

})();
