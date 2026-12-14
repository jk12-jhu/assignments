(function () {
  'use strict';

  angular.module('public')
    .controller('SignupController', SignupController);

  SignupController.$inject = ['MenuService', 'SignupService'];

  function SignupController(MenuService, SignupService) {
    var $ctrl = this;

    $ctrl.userInfo = SignupService.getUserInfo() || {};
    $ctrl.noSuchMenuItem = false;
    $ctrl.saved = !!SignupService.getUserInfo();
    $ctrl.submit = submit;

    function submit(form) {
      form.$setSubmitted();
      $ctrl.noSuchMenuItem = false;
      $ctrl.saved = false;

      if (form.$invalid) {
        return;
      }

      MenuService.getMenuItem($ctrl.userInfo.favoriteDish)
        .then(function (menuItem) {
          if (!menuItem) {
            $ctrl.noSuchMenuItem = true;
            return;
          }

          SignupService.saveUserInfo($ctrl.userInfo, menuItem);
          $ctrl.saved = true;
        }, function () {
          $ctrl.noSuchMenuItem = true;
        });
    }
  }

})();
