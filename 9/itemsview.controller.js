(function () {
  'use strict';

  angular.module('MenuApp')
    .controller('ItemsViewController', ItemsViewController);

  ItemsViewController.$inject = ['menuData'];

  function ItemsViewController(menuData) {
    var vm = this;

    vm.category = menuData.category;
    vm.menuItems = menuData.menu_items;
  }
})();
