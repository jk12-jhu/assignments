(function () {
  'use strict';

  angular.module('MenuApp')
    .config(config);

  config.$inject = ['$stateProvider', '$urlRouterProvider'];

  function config($stateProvider, $urlRouterProvider) {
    $stateProvider
      .state('home', {
        url: '/',
        template:
          '<h1>Welcome to our Restaurant</h1>' +
          '<a ui-sref="categories">Menu Categories</a>'
      })
      .state('categories', {
        url: '/categories',
        template:
          '<h1>Menu Categories</h1>' +
          '<categories all-categories="vm.allCategories"></categories>',
        controller: 'CategoriesViewController',
        controllerAs: 'vm',
        resolve: {
          allCategories: ['MenuDataService', function (MenuDataService) {
            return MenuDataService.getAllCategories().then(function (response) {
              return response.data;
            });
          }]
        }
      })
      .state('items', {
        url: '/items/:shortName',
        template: '<items category="vm.category" menu-items="vm.menuItems"></items>',
        controller: 'ItemsViewController',
        controllerAs: 'vm',
        resolve: {
          menuData: ['$stateParams', 'MenuDataService', function ($stateParams, MenuDataService) {
            return MenuDataService.getItemsForCategory($stateParams.shortName).then(function (response) {
              return response.data;
            });
          }]
        }
      });

    $urlRouterProvider.otherwise('/');
  }
})();
