(function () {
  'use strict';

  describe('SignupController favorite dish validation', function () {
    var $controller;
    var $httpBackend;
    var signupController;
    var favoriteDishField;

    beforeEach(module('public'));

    beforeEach(inject(function (_$controller_, _$httpBackend_) {
      $controller = _$controller_;
      $httpBackend = _$httpBackend_;
      signupController = $controller('SignupController');
      signupController.userInfo.favoriteDish = 'L0';
      favoriteDishField = {
        $invalid: false,
        $setValidity: jasmine.createSpy('$setValidity')
      };
    }));

    it('recognizes an existing favorite menu item', function () {
      var menuItem = {
        short_name: 'L0',
        name: 'beef noodles'
      };

      $httpBackend.expectGET(
        'https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/L/menu_items/0.json'
      ).respond(200, menuItem);

      signupController.validateFavoriteDish(favoriteDishField);
      $httpBackend.flush();

      expect(favoriteDishField.$setValidity).toHaveBeenCalledWith('menuItemExists', true);
      expect(signupController.noSuchMenuItem).toBe(false);
    });

    it('rejects a favorite menu item that does not exist', function () {
      $httpBackend.expectGET(
        'https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/L/menu_items/0.json'
      ).respond(200, null);

      signupController.validateFavoriteDish(favoriteDishField);
      $httpBackend.flush();

      expect(favoriteDishField.$setValidity).toHaveBeenCalledWith('menuItemExists', false);
      expect(signupController.noSuchMenuItem).toBe(true);
    });
  });

})();
