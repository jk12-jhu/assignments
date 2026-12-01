(function () {
  'use strict';

  angular.module('MenuApp')
    .component('categories', {
      bindings: {
        allCategories: '<'
      },
      template:
        '<ul>' +
        '  <li ng-repeat="category in $ctrl.allCategories">' +
        '    <a ui-sref="items({category: category.short_name})">{{category.name}}</a>' +
        '  </li>' +
        '</ul>'
    });
})();
