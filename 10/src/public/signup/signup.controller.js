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
    $ctrl.validateFavoriteDish = validateFavoriteDish;
    $ctrl.submit = submit;

    function validateFavoriteDish(field) {
      var shortName = $ctrl.userInfo.favoriteDish;
      $ctrl.noSuchMenuItem = false;
      $ctrl.favoriteMenuItem = null;
      field.$setValidity('menuItemExists', null);

      if (field.$invalid || !shortName) {
        return null;
      }

      field.$setValidity('menuItemExists', undefined);

      return MenuService.getMenuItem(shortName).then(function (menuItem) {
        // Ignore a response for a value the user has since changed.
        if ($ctrl.userInfo.favoriteDish !== shortName) {
          return null;
        }

        if (!menuItem) {
          field.$setValidity('menuItemExists', false);
          $ctrl.noSuchMenuItem = true;
          return null;
        }

        field.$setValidity('menuItemExists', true);
        $ctrl.favoriteMenuItem = menuItem;
        return menuItem;
      }, function () {
        field.$setValidity('menuItemExists', false);
        $ctrl.noSuchMenuItem = true;
        return null;
      });
    }

    function submit(form) {
      form.$setSubmitted();
      $ctrl.noSuchMenuItem = false;
      $ctrl.saved = false;

      if (form.$invalid) {
        return;
      }

      validateFavoriteDish(form.favoriteDish).then(function (menuItem) {
        if (menuItem) {
          SignupService.saveUserInfo($ctrl.userInfo, menuItem);
          $ctrl.saved = true;
        }
      });
    }
  }

})();
