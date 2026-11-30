(function () {
  'use strict';

  angular.module('MenuApp')
    .controller('CategoriesViewController', CategoriesViewController);

  CategoriesViewController.$inject = ['allCategories'];

  function CategoriesViewController(allCategories) {
    var vm = this;

    vm.allCategories = allCategories;
  }
})();
