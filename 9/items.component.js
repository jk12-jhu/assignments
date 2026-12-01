(function () {
  'use strict';

  angular.module('MenuApp')
    .component('items', {
      bindings: {
        category: '<',
        menuItems: '<'
      },
      template:
        '<div>' +
        '  <h2>{{$ctrl.category.name}}</h2>' +
        '  <ul>' +
        '    <li ng-repeat="item in $ctrl.menuItems">{{item.name}}</li>' +
        '  </ul>' +
        '  <a ui-sref="categories">Back to categories</a>' +
        '</div>'
    });
})();
